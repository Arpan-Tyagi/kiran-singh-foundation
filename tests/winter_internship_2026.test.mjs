import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

test("2nd Winter Internship Announcement & Audited Sanctioned Expense Report", async (t) => {
  const dataPath = path.resolve("src/lib/data/foundation-data.ts");
  const dataContent = fs.readFileSync(dataPath, "utf8");

  await t.test("Must export WINTER_INTERNSHIP_2026_27_SANCTIONED_EXPENSES with exact budget figures", () => {
    assert.ok(
      dataContent.includes("export const WINTER_INTERNSHIP_2026_27_SANCTIONED_EXPENSES"),
      "Must export WINTER_INTERNSHIP_2026_27_SANCTIONED_EXPENSES"
    );
    assert.ok(dataContent.includes("totalSanctionedAmount: 111600"), "Total amount must be exactly 111600");
    assert.ok(dataContent.includes("page1Subtotal: 91900"), "Page 1 subtotal must be exactly 91900");
    assert.ok(dataContent.includes("page2Subtotal: 19700"), "Page 2 subtotal must be exactly 19700");
    assert.ok(dataContent.includes("totalStudentStrength: 30"), "Cohort strength must be 30 students");
    assert.ok(dataContent.includes("Shri Anuj Kumar Singh"), "Signatory must be Shri Anuj Kumar Singh");
    assert.ok(dataContent.includes("Jai Hind"), "Announcement must conclude with Jai Hind");
  });

  await t.test("Must verify all individual itemized expenses match handwritten order forms", () => {
    assert.ok(dataContent.includes("amount: 450"), "Certificate Printing must be ₹450");
    assert.ok(dataContent.includes("amount: 64000"), "Hotel Cost must be ₹64,000");
    assert.ok(dataContent.includes("amount: 9000"), "Trophy Cost must be ₹9,000");
    assert.ok(dataContent.includes("amount: 6000"), "Honour Memento must be ₹6,000");
    assert.ok(dataContent.includes("amount: 5000"), "Banner and Misc must be ₹5,000");
    assert.ok(dataContent.includes("amount: 7000"), "Musical system must be ₹7,000");
    assert.ok(dataContent.includes("amount: 1200"), "Registrar stipend must be ₹1,200");
    assert.ok(dataContent.includes("amount: 1000"), "Dy. Registrar stipend must be ₹1,000");
    assert.ok(dataContent.includes("amount: 4800"), "4 HSM stipends must be ₹4,800");
    assert.ok(dataContent.includes("amount: 5200"), "26 Intern stipends must be ₹5,200");
    assert.ok(dataContent.includes("amount: 1500"), "Bouquet cost must be ₹1,500");
  });

  await t.test("Scanned signed order form photographic assets must exist on disk", () => {
    const page1Path = path.resolve("public/images/events/winter-2026-27/sanctioned-order-form-page-1.jpg");
    const page2Path = path.resolve("public/images/events/winter-2026-27/sanctioned-order-form-page-2.jpg");
    assert.ok(fs.existsSync(page1Path), "Page 1 scan must exist at public/images/events/winter-2026-27/sanctioned-order-form-page-1.jpg");
    assert.ok(fs.existsSync(page2Path), "Page 2 scan must exist at public/images/events/winter-2026-27/sanctioned-order-form-page-2.jpg");
    assert.ok(fs.statSync(page1Path).size > 50000, "Page 1 scan must be > 50KB");
    assert.ok(fs.statSync(page2Path).size > 50000, "Page 2 scan must be > 50KB");
  });

  await t.test("Event detail page and components must integrate announcement and expense report", () => {
    const detailContent = fs.readFileSync(path.resolve("src/app/events/[slug]/page.tsx"), "utf8");
    assert.ok(detailContent.includes("EventExpenseReport"), "Event detail must import EventExpenseReport");
    assert.ok(detailContent.includes("2nd Winter Internship Program for 30 students"), "Event detail must include official announcement text");
    assert.ok(detailContent.includes("Jai Hind"), "Event detail must include Jai Hind valediction");
    assert.ok(detailContent.includes("16th of November 2026 till 30th of December 2026"), "Event detail must include exact tenure dates");
    assert.ok(detailContent.includes("3rd of January 2027"), "Event detail must include closing ceremony date");

    const expenseReportContent = fs.readFileSync(path.resolve("src/components/events/EventExpenseReport.tsx"), "utf8");
    assert.ok(expenseReportContent.includes("WINTER_INTERNSHIP_2026_27_SANCTIONED_EXPENSES"), "Expense report component must use dataset");
    assert.ok(expenseReportContent.includes("₹1,11,600"), "Expense report must display Grand Total ₹1,11,600");

    const eventsListContent = fs.readFileSync(path.resolve("src/components/events/EventsListClient.tsx"), "utf8");
    assert.ok(eventsListContent.includes("EventExpenseReport"), "EventsListClient must import and render EventExpenseReport");
    assert.ok(eventsListContent.includes("2nd Winter Internship Program for 30 students"), "EventsListClient must feature announcement");
    assert.ok(eventsListContent.includes("Jai Hind"), "EventsListClient must include Jai Hind");
    assert.ok(eventsListContent.includes("winter-internship-announcement"), "EventsListClient must have announcement section id");
  });

  await t.test("Cloudflare Wrangler configuration must be present to prevent deployment drift", () => {
    const wranglerJsoncPath = path.resolve("wrangler.jsonc");
    assert.ok(fs.existsSync(wranglerJsoncPath), "wrangler.jsonc must exist");
    const wranglerJsonc = fs.readFileSync(wranglerJsoncPath, "utf8");
    assert.ok(wranglerJsonc.includes("gemini-flash-latest"), "wrangler.jsonc must contain GEMINI_MODEL: gemini-flash-latest");

    const wranglerTomlPath = path.resolve("wrangler.toml");
    assert.ok(fs.existsSync(wranglerTomlPath), "wrangler.toml must exist");
    const wranglerToml = fs.readFileSync(wranglerTomlPath, "utf8");
    assert.ok(wranglerToml.includes("gemini-flash-latest"), "wrangler.toml must contain GEMINI_MODEL = gemini-flash-latest");
  });

  await t.test("Authentic Handwritten Decree & 5-Page Official Setup Declaration (UP/2026/0987361)", () => {
    // 1. Handwritten decree asset
    const decreePath = path.resolve("public/images/events/winter-2026-27/final-list-upcoming-internship-decree.jpg");
    assert.ok(fs.existsSync(decreePath), "Decree image must exist");
    assert.ok(fs.statSync(decreePath).size > 80000, "Decree image must be > 80KB authentic scan");

    // 2. Official 5-page declaration PDF
    const pdfPath = path.resolve("public/docs/KSF-Winter-Internship-Program-2026-27-Official-Setup-Declaration.pdf");
    assert.ok(fs.existsSync(pdfPath), "Setup Declaration PDF must exist");
    assert.ok(fs.statSync(pdfPath).size > 300000, "Setup Declaration PDF must be > 300KB");

    // 3. Rendered images for all 5 pages
    for (let i = 1; i <= 5; i++) {
      const pagePath = path.resolve(`public/images/events/winter-2026-27/official-setup-declaration-page-${i}.jpg`);
      assert.ok(fs.existsSync(pagePath), `Declaration Page ${i} image must exist`);
      assert.ok(fs.statSync(pagePath).size > 50000, `Declaration Page ${i} image must be > 50KB`);
    }

    // 4. Dataset export verification
    assert.ok(dataContent.includes("export const WINTER_INTERNSHIP_2026_27_SETUP_DECLARATION"), "Must export WINTER_INTERNSHIP_2026_27_SETUP_DECLARATION");
    assert.ok(dataContent.includes("UP/2026/0987361"), "Must include Unique Id UP/2026/0987361");
    assert.ok(dataContent.includes("Colonel Prasoon Singh (Sena Medal)"), "Must include Colonel Prasoon Singh (Sena Medal)");
    assert.ok(dataContent.includes("Ms. Shiksha Jaiswal"), "Must include Registrar Ms. Shiksha Jaiswal");
    assert.ok(dataContent.includes("Ms. Navyanshi Dwivedi"), "Must include Dy. Registrar Ms. Navyanshi Dwivedi");
    assert.ok(dataContent.includes("KSF-Winter-Internship-Program-2026-27-Official-Setup-Declaration.pdf"), "Dataset must specify PDF path");

    // 5. Component integration verification
    const eventDetailContent = fs.readFileSync(path.resolve("src/app/events/[slug]/page.tsx"), "utf8");
    assert.ok(eventDetailContent.includes("WINTER_INTERNSHIP_2026_27_SETUP_DECLARATION"), "Event detail must import WINTER_INTERNSHIP_2026_27_SETUP_DECLARATION");
    assert.ok(eventDetailContent.includes("WINTER_INTERNSHIP_2026_27_SETUP_DECLARATION.pdfUrl"), "Event detail must link to PDF dossier");

    const rosterContent = fs.readFileSync(path.resolve("src/components/wings/StudentsRosterClient.tsx"), "utf8");
    assert.ok(rosterContent.includes("WINTER_INTERNSHIP_2026_27_SETUP_DECLARATION"), "Students roster must import WINTER_INTERNSHIP_2026_27_SETUP_DECLARATION");
    assert.ok(rosterContent.includes("WINTER_INTERNSHIP_2026_27_SETUP_DECLARATION.pdfUrl"), "Students roster must provide download link to PDF dossier");
  });

  await t.test("Final Certificate List from 5 Rajput Regiment, Indian Army (28/11/2026)", () => {
    const certPdfPath = path.resolve("public/docs/KSF-5-Rajput-Regiment-Final-Certificate-List-2026-27.pdf");
    assert.ok(fs.existsSync(certPdfPath), "5 Rajput Regiment Final Certificate List PDF must exist");
    assert.ok(fs.statSync(certPdfPath).size > 200000, "Certificate List PDF must be > 200KB");

    for (let i = 1; i <= 3; i++) {
      const pageImgPath = path.resolve(`public/images/events/winter-2026-27/rajput-regiment-certificate-list-page-${i}.jpg`);
      assert.ok(fs.existsSync(pageImgPath), `Certificate List Page ${i} JPG must exist`);
      assert.ok(fs.statSync(pageImgPath).size > 40000, `Certificate List Page ${i} JPG must be > 40KB`);
    }

    assert.ok(dataContent.includes("export const RAJPUT_REGIMENT_FINAL_CERTIFICATE_LIST_2026_27"), "Must export RAJPUT_REGIMENT_FINAL_CERTIFICATE_LIST_2026_27");
    assert.ok(dataContent.includes('issuingAuthority: "5 Rajput Regiment, Indian Army"'), "Must specify 5 Rajput Regiment, Indian Army");
    assert.ok(dataContent.includes("Falling is necessary too, for it reveals one’s true worth"), "Must include exact Internship Theme");
    assert.ok(dataContent.includes("authorizedStudentStrength: 30"), "Must assert authorized Student Welfare Wing strength of 30");
    assert.ok(dataContent.includes("totalCertificateCount: 32"), "Must assert 32 total certificate recipients");

    const expectedNames = [
      "Ms. Akansha Singh",
      "KIRAN SINGH FOUNDATION",
      "Ms. Shiksha Jaiswal",
      "Ms. Vaishnavi",
      "Ms. Prateeksha Pandey",
      "Ms. Navyanshi Dwivedi",
      "Mr. Vedant Agarwal",
      "Ms. Shubhangi Singh",
      "Ms. Stuti Dwivedi",
      "Ms. Luvleen Kaur Puri",
      "Ms. Navleen Kaur Puri",
      "Ms. Bhavya Singh",
      "Ms. Swarnima Singh",
      "Ms. Anwesha Sinha",
      "Ms. Yashi Singh",
      "Ms. Shubhi Singh",
      "Ms. Vanya Singh",
      "Ms. Varnika Mishra",
      "Ms. Aarya Srivastava",
      "Ms. Stuti Singh",
      "Ms. Parinita Bhushan",
      "Ms. Mansi Raj Purwar",
      "Ms. Annanya Arora",
      "Ms. Aleen Chaurasia",
      "Mr. Saksham Agrawal",
      "Mr. Heramb Mishra",
      "Mr. Karan Pal",
      "Mr. Vasav Mishra",
      "Mr. Anadi Ratan Srivastava",
      "Mr. Yashaswa Singh",
      "Mr. Shaurya Pratap Singh",
      "Ms. Aasheersha Tiwari",
    ];
    assert.equal(expectedNames.length, 32, "Must list all 32 certificate recipients");
    for (const recipientName of expectedNames) {
      assert.ok(dataContent.includes(recipientName), `foundation-data.ts must include certificate recipient ${recipientName}`);
    }

    const sectionComponentContent = fs.readFileSync(path.resolve("src/components/events/RajputRegimentCertificateListSection.tsx"), "utf8");
    assert.ok(sectionComponentContent.includes("RAJPUT_REGIMENT_FINAL_CERTIFICATE_LIST_2026_27"), "Component must render dataset");

    const eventDetailContent = fs.readFileSync(path.resolve("src/app/events/[slug]/page.tsx"), "utf8");
    assert.ok(eventDetailContent.includes("RajputRegimentCertificateListSection"), "Event detail page must mount RajputRegimentCertificateListSection");

    const rosterContent = fs.readFileSync(path.resolve("src/components/wings/StudentsRosterClient.tsx"), "utf8");
    assert.ok(rosterContent.includes("RajputRegimentCertificateListSection"), "Students roster must mount RajputRegimentCertificateListSection");

    const eventsListContent = fs.readFileSync(path.resolve("src/components/events/EventsListClient.tsx"), "utf8");
    assert.ok(eventsListContent.includes("RajputRegimentCertificateListSection"), "Events list page must mount RajputRegimentCertificateListSection");

    const blogsDataContent = fs.readFileSync(path.resolve("src/lib/data/research-blogs-data.ts"), "utf8");
    assert.ok(blogsDataContent.includes("final-certificate-list-5-rajput-regiment-winter-internship-2026-27"), "Dispatches/Blogs must publish 5 Rajput Regiment Final Certificate List");
  });
});
