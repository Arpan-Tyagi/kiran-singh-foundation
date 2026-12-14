import test from "node:test";
import assert from "node:assert/strict";

import { createSignedAdminToken, verifySignedAdminToken } from "../src/lib/admin-auth.ts";
import { submitIntakeAction } from "../src/actions/intake.ts";
import { submitDonation80GAction } from "../src/actions/donate.ts";
import { generateEditorialDraft } from "../src/lib/gemini.ts";
import {
  createAnnouncementOrAdRecord,
  createBlogPostRecord,
  deleteAnnouncementOrAdRecord,
  fetchAnnouncementsAndAds,
  fetchBlogPostBySlug,
  fetchBlogPosts,
  fetchDogs,
  fetchDonationInvoicesAdmin,
  fetchStudents,
  fetchStudentsAdmin,
  fetchSupportApplications,
  mergeBlogsBySlug,
  removeDogRosterRecord,
  removeStudentRosterRecord,
  toggleAnnouncementOrAdRecord,
  updateApplicationStatus,
  updateDonationInvoiceStatusRecord,
  upsertDogRosterRecord,
  upsertStudentRosterRecord,
} from "../src/lib/supabase.ts";

test("Runtime E2E Verification of Every Dashboard Function", async (t) => {
  await t.test("1. HMAC Admin Session: create, verify, reject forged, tampered, and expired tokens", async () => {
    const secret = "test-secret-key-2026";
    const now = Date.now();
    const token = await createSignedAdminToken("super_admin", secret, now);
    const verified = await verifySignedAdminToken(token, secret, now + 1000);
    assert.equal(verified?.role, "super_admin");

    // Forged raw cookie
    assert.equal(await verifySignedAdminToken("super_admin", secret, now), null);
    // Tampered signature
    const [p, s] = token.split(".");
    assert.equal(await verifySignedAdminToken(`${p}.tampered${s.slice(8)}`, secret, now), null);
    // Wrong secret
    assert.equal(await verifySignedAdminToken(token, "wrong-secret", now), null);
    // Expired (>24h)
    assert.equal(await verifySignedAdminToken(token, secret, now + 25 * 60 * 60 * 1000), null);
  });

  await t.test("2. Intake Actions: Student Internship & Dog Emergency validation + triage status", async () => {
    const badPhone = await submitIntakeAction({
      applicantName: "Test User",
      contactPhone: "12345",
      category: "student_application",
      messageDetails: "Want internship",
    });
    assert.equal(badPhone.success, false);

    const stuRes = await submitIntakeAction({
      applicantName: "Aarav Sharma",
      contactPhone: "9876543210",
      category: "student_application",
      subject: "Winter Research Internship",
      messageDetails: "Law student applying for Team 1",
    });
    assert.equal(stuRes.success, true);
    assert.ok(stuRes.referenceId);

    const dogRes = await submitIntakeAction({
      applicantName: "Priya Verma",
      contactPhone: "+91 9876543211",
      category: "emergency_distress",
      priority: "critical_emergency",
      locationData: "Allahpur, Prayagraj",
      messageDetails: "Injured puppy near crossing",
      isInjuredCanine: true,
    });
    assert.equal(dogRes.success, true);
    assert.ok(dogRes.whatsappUrl?.startsWith("https://wa.me/919670970750"));

    const apps = await fetchSupportApplications();
    const foundStu = apps.find((a) => a.id === stuRes.referenceId);
    const foundDog = apps.find((a) => a.id === dogRes.referenceId);
    assert.equal(foundStu?.category, "student_application");
    assert.equal(foundDog?.category, "emergency_distress");

    const updated = await updateApplicationStatus(stuRes.referenceId!, "triaged");
    assert.equal(updated, true);
    const appsAfter = await fetchSupportApplications();
    assert.equal(appsAfter.find((a) => a.id === stuRes.referenceId)?.status, "triaged");
  });

  await t.test("3. 80G Donation Invoices: validate PAN/amount, generate receipt, verify & flag", async () => {
    const badPan = await submitDonation80GAction({
      donorName: "Test Donor",
      donorPan: "INVALID",
      donorEmail: "donor@example.com",
      donorPhone: "9876543210",
      donorAddress: "Prayagraj 211006",
      amount: 1000,
      transactionId: "UTR123456",
      wingPreference: "Dog Welfare",
    });
    assert.equal(badPan.success, false);

    const ok = await submitDonation80GAction({
      donorName: "Rohan Mehta",
      donorPan: "ABCDE1234F",
      donorEmail: "rohan@example.com",
      donorPhone: "9876543210",
      donorAddress: "Civil Lines, Prayagraj 211001",
      amount: 2500,
      transactionId: "HDFCUTR998877",
      wingPreference: "Student Welfare",
    });
    assert.equal(ok.success, true);
    assert.ok(ok.receipt?.receiptNumber.startsWith("KSF/80G/"));

    const invoices = await fetchDonationInvoicesAdmin();
    const inv = invoices.find((i) => i.receipt_number === ok.receipt!.receiptNumber);
    assert.ok(inv);
    assert.equal(inv!.verification_status, "pending_verification");

    await updateDonationInvoiceStatusRecord(inv!.id, "verified", "super_admin", "UTR matched");
    const afterVerify = await fetchDonationInvoicesAdmin();
    assert.equal(afterVerify.find((i) => i.id === inv!.id)?.verification_status, "verified");

    await updateDonationInvoiceStatusRecord(inv!.id, "flagged", "super_admin", "Check UTR");
    const afterFlag = await fetchDonationInvoicesAdmin();
    assert.equal(afterFlag.find((i) => i.id === inv!.id)?.verification_status, "flagged");
  });

  await t.test("4. Student Team CRUD: add member/intern with photo, edit team/role, and remove", async () => {
    const newStu = await upsertStudentRosterRecord({
      id: "stu-test-999",
      scholarId: "KSF-STU-999",
      fullName: "Test Intern KSF",
      teamNumber: 2,
      teamName: "Team 2",
      teamRole: "Member",
      teamRank: 12,
      photoUrl: "data:image/jpeg;base64,/9j/4AAQSkZJRg==",
      academicDiscipline: "LL.B.",
      institution: "UPES Dehradun",
      cohortYear: 2026,
      softSkillsTrack: ["Executive Communication"],
      internshipStatus: "winter_intern",
      internshipTerm: "2nd Winter Internship (2026-27)",
      internshipPlacement: "KSF Legal Cell",
      expensesAndStipendCovered: true,
      attendanceRate: 100,
      emergencyContactPhone: "+91 96709 70750",
      notes: "Test entry",
    });
    assert.equal(newStu.scholarId, "KSF-STU-999");

    const publicList = await fetchStudents();
    const adminList = await fetchStudentsAdmin();
    assert.ok(publicList.some((s) => s.scholarId === "KSF-STU-999" && s.photoUrl?.startsWith("data:")));
    assert.equal(publicList.find((s) => s.scholarId === "KSF-STU-999")?.emergencyContactPhone, "");
    assert.equal(publicList.find((s) => s.scholarId === "KSF-STU-999")?.notes, "");
    assert.ok(adminList.some((s) => s.scholarId === "KSF-STU-999"));
    assert.equal(adminList.find((s) => s.scholarId === "KSF-STU-999")?.emergencyContactPhone, "+91 96709 70750");

    await upsertStudentRosterRecord({ ...newStu, teamNumber: 3, teamName: "Team 3", teamRole: "Team Leader" });
    const updatedList = await fetchStudentsAdmin();
    assert.equal(updatedList.find((s) => s.scholarId === "KSF-STU-999")?.teamRole, "Team Leader");

    await removeStudentRosterRecord("KSF-STU-999");
    const afterRemove = await fetchStudentsAdmin();
    assert.equal(afterRemove.some((s) => s.scholarId === "KSF-STU-999"), false);
  });

  await t.test("5. Dogs Sanctuary CRUD: add dog with photo, edit zone, and remove", async () => {
    const newDog = await upsertDogRosterRecord({
      id: "dog-test-999",
      tagNumber: "KSF-CAN-999",
      name: "Sheru Test",
      breedMix: "Indian Pariah Dog (Desi)",
      estimatedAge: "3 Years",
      gender: "Male",
      rescueLocation: "Allahpur",
      rescueDate: "2026-12-10",
      zoneIdentifier: "Zone Alpha - Critical Care & Quarantine",
      isVaccinatedRabies: true,
      rabiesVaccinationDate: "2026-12-11",
      boosterDueDate: "2027-12-11",
      isSterilized: true,
      dietaryNeeds: "Soft rice & chicken",
      medicalNotes: "Recovering well",
      photoUrl: "data:image/jpeg;base64,/9j/4AAQSkZJRg==",
    });
    assert.equal(newDog.tagNumber, "KSF-CAN-999");

    const dogs = await fetchDogs();
    assert.ok(dogs.some((d) => d.tagNumber === "KSF-CAN-999" && d.photoUrl.startsWith("data:")));

    await upsertDogRosterRecord({ ...newDog, zoneIdentifier: "Zone Beta - Main Pack Sanctuary" });
    const dogsUpdated = await fetchDogs();
    assert.equal(dogsUpdated.find((d) => d.tagNumber === "KSF-CAN-999")?.zoneIdentifier, "Zone Beta - Main Pack Sanctuary");

    await removeDogRosterRecord("KSF-CAN-999");
    const dogsAfterRemove = await fetchDogs();
    assert.equal(dogsAfterRemove.some((d) => d.tagNumber === "KSF-CAN-999"), false);
  });

  await t.test("6. Announcements & Ads Studio: create, publish, unpublish, and remove", async () => {
    const ann = await createAnnouncementOrAdRecord({
      kind: "announcement",
      title: "Winter Convocation Notice",
      body: "Closing ceremony on 3rd January 2027 in Prayagraj.",
      image_url: null,
      cta_label: "View Dossier",
      cta_href: "/events",
      is_published: true,
    });
    const ad = await createAnnouncementOrAdRecord({
      kind: "ad",
      title: "Sponsor a Rescued Dog",
      body: "80G tax-exempt monthly sponsorship.",
      image_url: "/images/dogs-wing.jpg",
      cta_label: "Donate Now",
      cta_href: "/donate",
      is_published: true,
    });

    const liveBefore = await fetchAnnouncementsAndAds(true);
    assert.ok(liveBefore.some((i) => i.id === ann.id));
    assert.ok(liveBefore.some((i) => i.id === ad.id));

    await toggleAnnouncementOrAdRecord(ad.id, false);
    const liveAfterToggle = await fetchAnnouncementsAndAds(true);
    assert.equal(liveAfterToggle.some((i) => i.id === ad.id), false);

    await deleteAnnouncementOrAdRecord(ann.id);
    await deleteAnnouncementOrAdRecord(ad.id);
    const allAfterDelete = await fetchAnnouncementsAndAds(false);
    assert.equal(allAfterDelete.some((i) => i.id === ann.id || i.id === ad.id), false);
  });

  await t.test("7. Gemini Auto-Fill & Live Blog Publishing: full schema + merge without shadowing", async () => {
    const draft = await generateEditorialDraft({
      type: "blog_post",
      rawNotes: "Conducted rabies vaccination drive for 34 rescued dogs in Prayagraj sanctuary.",
      targetTone: "institutional",
    });
    assert.ok(draft.title.length > 0);
    assert.ok(draft.summary.length > 0);
    assert.ok(draft.contentMarkdown.length > 0);
    assert.ok(draft.seoTitle.length <= 60);
    assert.ok(draft.seoDescription.length >= 100 && draft.seoDescription.length <= 160);
    assert.equal(draft.category, "canine_welfare");
    assert.ok(draft.coverImageUrl.startsWith("/images/"));

    const created = await createBlogPostRecord({
      slug: "runtime-test-live-blog-2026",
      title: draft.title,
      summary: draft.summary,
      contentMarkdown: draft.contentMarkdown,
      authorName: "Foundation Directorate",
      coverImageUrl: draft.coverImageUrl,
      isAiDrafted: true,
      publishedAt: new Date().toISOString(),
      isPublished: true,
      category: draft.category,
      badge: draft.badge,
      readTime: draft.readTime,
      seoTitle: draft.seoTitle,
      seoDescription: draft.seoDescription,
    });

    const merged = mergeBlogsBySlug([created], await fetchBlogPosts());
    assert.ok(merged.some((b) => b.slug === "runtime-test-live-blog-2026"));
    assert.ok(merged.some((b) => b.slug === "eyes-only-see-what-mind-is-prepared-to-comprehend"));

    const fetched = await fetchBlogPostBySlug("runtime-test-live-blog-2026");
    assert.equal(fetched?.title, draft.title);
  });
});
