// Kiran Singh Foundation - Authoritative Historical & Operational Data
// Mandate: Under no circumstances alter, abstract, or invent core institutional facts.

import { RESEARCH_BLOG_POSTS } from "./research-blogs-data";
import { INTERNATIONAL_PUBLICATIONS_BLOGS } from "./international-publications-data";

export interface MemorialRecord {
  id: string;
  title: string;
  period: string;
  institution: string;
  researchDiscipline: string;
  detailedNarrative: string;
  advisoryAlignment: string;
  citations: string[];
  archivalDocumentRef: string;
  displayOrder: number;
}

export interface StudentScholar {
  id: string;
  scholarId: string; // KSF-STU-001 to 040
  fullName: string;
  teamNumber?: 1 | 2 | 3 | 4;
  teamName?: string;
  teamRole?: "HSM" | "Dy. HSM" | "Team Leader" | "Member" | "Vacancy";
  teamRank?: number;
  isVacant?: boolean;
  photoUrl?: string;
  academicDiscipline: string;
  institution: string;
  cohortYear: number;
  softSkillsTrack: string[];
  internshipStatus: "summer_intern" | "winter_intern" | "completed" | "upcoming";
  internshipTerm: string;
  internshipPlacement: string;
  expensesAndStipendCovered: boolean;
  attendanceRate: number;
  emergencyContactPhone: string;
  notes: string;
  isGraduated?: boolean;
  cohortStatus?: "active" | "graduated";
}

export interface StudentWelfareTeam {
  teamNumber: 1 | 2 | 3 | 4;
  teamTitle: string;
  commandSummary: string;
  currentCount: number;
  allottedCount: number;
  vacancyCount: number;
  researchFocus: string;
}

export interface RescuedDog {
  id: string;
  tagNumber: string; // KSF-CAN-001 to 034
  name: string;
  breedMix: string;
  estimatedAge: string;
  gender: "Male" | "Female";
  rescueLocation: string;
  rescueDate: string;
  zoneIdentifier: "Zone Alpha - Critical Care & Quarantine" | "Zone Beta - Main Pack Sanctuary" | "Zone Gamma - Senior & Palliative Run";
  isVaccinatedRabies: boolean;
  rabiesVaccinationDate: string;
  boosterDueDate: string;
  isSterilized: boolean;
  dietaryNeeds: string;
  medicalNotes: string;
  photoUrl: string;
}

export interface EventGalleryImage {
  url: string;
  caption: string;
  officerName?: string;
  roleBadge?: string;
}

export interface FoundationEvent {
  id: string;
  slug: string;
  title: string;
  category: "medical_camp" | "personality_workshop" | "community_drive" | "memorial_gathering";
  description: string;
  location: string;
  scheduledAt: string;
  capacity: number;
  isPublished: boolean;
  whatsappRsvpLink: string;
  // Concluded Landmark Program Fields
  status?: "concluded" | "upcoming";
  edition?: string;
  monthYear?: string;
  syllabusCovered?: string[];
  highlights?: string[];
  keyAttendees?: string[];
  galleryImages?: EventGalleryImage[];
  certificateType?: string;
  researchThemes?: string[];
  stipendDistributed?: boolean;
  sanctionedBudget?: number;
  commencementDate?: string;
  closingCeremonyDate?: string;
  valediction?: string;
}

export interface ExpenseLineItem {
  id: string;
  page: 1 | 2;
  category: "hospitality" | "awards_printing" | "av_production" | "stipends" | "protocols_contingency";
  categoryLabel: string;
  articleName: string;
  quantityOrHeadcount?: string;
  unitRate?: string;
  amount: number;
  remarks?: string;
}

export interface ExpenseCategorySummary {
  category: "hospitality" | "awards_printing" | "av_production" | "stipends" | "protocols_contingency";
  categoryLabel: string;
  totalAmount: number;
  itemCount: number;
  percentageOfBudget: number;
  description: string;
}

export interface WinterInternshipExpenseReport {
  title: string;
  institutionMasthead: string;
  motto: string;
  totalSanctionedAmount: number;
  page1Subtotal: number;
  page2Subtotal: number;
  currency: "INR";
  sanctionDate: string;
  sanctionDateFormatted: string;
  signatory: string;
  signatoryDesignation: string;
  padFormType: string;
  legalTrustRef: string;
  scannedDocuments: {
    page1Url: string;
    page2Url: string;
    page1Alt: string;
    page2Alt: string;
  };
  totalStudentStrength: number;
  programCommencementDate: string;
  programClosingCeremonyDate: string;
  primeFocus: string;
  valediction: string;
  items: ExpenseLineItem[];
  categories: ExpenseCategorySummary[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  summary: string;
  contentMarkdown: string;
  authorName: string;
  coverImageUrl: string;
  isAiDrafted: boolean;
  publishedAt: string;
  isPublished: boolean;
  category?: "editorial_dispatch" | "student_research" | "scholar_monograph" | "canine_welfare" | "international_journal";
  badge?: string;
  readTime?: string;
  documentRef?: string;
  pdfDownloadUrl?: string;
  seoTitle?: string;
  seoDescription?: string;
}

export interface AcademicPartnership {
  id: string;
  institutionName: string;
  shortName: string;
  location: string;
  logoUrl: string;
  programName: string;
  effectiveDate: string;
  effectiveDateFormatted: string;
  expiryDate: string;
  tenureYears: number;
  eStampNumber: string;
  eStampIssueDate: string;
  statutoryRef: string;
  signatories: {
    upes: string;
    foundation: string;
  };
  mentorRatio: string;
  durationWeeks: string;
  proBonoMandate: string;
  keyClauses: string[];
  summary: string;
  description: string;
}

export interface WinterInternshipTeamMember {
  scholarId: string;
  name: string;
  decreeRole: "HSM" | "Member";
  academicDiscipline: string;
  photoUrl?: string;
}

export interface WinterInternshipDeployedTeam {
  teamCode: "Team I" | "Team II" | "Team III" | "Team IV";
  teamTitle: string;
  hsm: WinterInternshipTeamMember;
  members: WinterInternshipTeamMember[];
  totalStrength: number;
}

export interface WinterInternshipBatchDeployment {
  session: string;
  title: string;
  decreeDate: string;
  decreeDateFormatted: string;
  place: string;
  signatory: string;
  signatoryTitle: string;
  decreeDocumentUrl: string;
  setupDeclarationPdfUrl?: string;
  setupDeclarationUniqueId?: string;
  totalScholars: number;
  teamsCount: number;
  teams: WinterInternshipDeployedTeam[];
  description: string;
}

export interface WinterInternshipSetupDeclaration {
  uniqueId: string;
  title: string;
  session: string;
  establishmentBody: string;
  governingBody: string;
  forwardedBy: string;
  valediction: string;
  place: string;
  date: string;
  dateFormatted: string;
  totalScholars: number;
  pdfUrl: string;
  pages: {
    pageNumber: number;
    title: string;
    description: string;
    imageUrl: string;
  }[];
  directorate: {
    registrar: string;
    dyRegistrar: string;
  };
  teamsSummary: {
    teamCode: string;
    hsm: string;
    scale?: string;
    strength: number;
    scholars: string[];
  }[];
}

export interface RajputRegimentCertificateRecipient {
  serialNumber: number;
  name: string;
  designation?: string;
  category:
    | "governance_controller"
    | "institutional"
    | "executive_directorate"
    | "hsm"
    | "wing_head"
    | "student_scholar";
  isHighlighted?: boolean;
}

export interface RajputRegimentCertificateList {
  title: string;
  programTitle: string;
  session: string;
  motto: string;
  programDates: string;
  theme: string;
  issuingAuthority: string;
  commandingOfficer: string;
  authorizedStudentStrength: number;
  totalCertificateCount: number;
  finalityClause: string;
  valediction: string;
  place: string;
  decreeDate: string;
  decreeDateFormatted: string;
  signatory: string;
  pdfUrl: string;
  pages: {
    pageNumber: number;
    title: string;
    description: string;
    imageUrl: string;
  }[];
  recipients: RajputRegimentCertificateRecipient[];
}

export const FOUNDATION_META = {
  name: "Kiran Singh Foundation",
  trustRegistration: "Trust registered under Indian Trust Act of 1882",
  incorporationDate: "30/04/2023",
  establishmentDate: "30th of April 2023",
  establishmentDateFormatted: "30/04/2023",
  operationsCommencedNote: "Established on 30th of April 2023 (Trust registered under Indian Trust Act of 1882)",
  tagline: "A Journey from struggle to Enlightenment",
  motto: "Working Towards Change",
  founder: "Late Kiran Singh ji",
  pan: "AAGTK3961N",
  incomeTaxUrn: "AAGTK3961NE20261",
  incomeTaxSection: "Section 332(8) and 354(4) of Income Tax Act",
  csrRegistrationNumber: "CSR00110895",
  applicationSrn: "SRN AC3352827",
  mobileNumbers: ["9670970750", "8115141378", "9450630310", "8004862107"],
  primaryMobile: "9670970750",
  secretariatHotline: "8004862107",
  formattedMobiles: ["+91 96709 70750", "+91 81151 41378", "+91 94506 30310", "+91 80048 62107"],
  email: "kiransinghfoundationindia@gmail.com",
  secretariatEmail: "ankus0102@gmail.com",
  upiId: "vyapar.176548159486@hdfcbank",
  address: "191/C, Tilak Nagar Allahpur Prayagraj 211006",
  officialAddressFull: "191/C, Tilak Nagar, Allahpur, Allahabad (Prayagraj), U.P, India – 211006",
  registeredOffice: "191/C, Tilak Nagar Allahpur Prayagraj 211006",
  emblemDescription: "A classical circular seal containing a detailed roaring male lion, surrounded by the ring inscription 'KIRAN SINGH FOUNDATION'",
  academicSession: "2026-27",
  scholarsCount: 40,
  scholarsAllottedStrength: 40,
  scholarsCurrentStrength: 37,
  scholarsVacancyCount: 3,
  studentTeamsCount: 4,
  dogsCount: 34,
  dogSheltersCount: 4,
  wingsCount: 4,
  corePurpose: "Deep community interconnectedness—ensuring participants and supporters are immediately available for one another during emergencies.",
  operationalWings: {
    wingA: "KSF (Student Welfare) Wing",
    wingB: "KSF (Dog Welfare) Wing",
    wingC: "KSF (Village Development) Wing",
    wingD: "KSF (Women Empowerment) Wing",
  },
  bankDetails: {
    accountName: "KIRAN SINGH FOUNDATION",
    bankName: "HDFC Bank",
    branchName: "Naya Katra, Prayagraj",
    accountNumber: "50200119758811",
    ifscCode: "HDFC0004664",
    customerId: "353372799",
    ckycNumber: "80001700802453",
    mmid: "9240594",
    smartHubVyaparTid: "82215825",
  },
  academicPartner: {
    institutionName: "The University of Petroleum and Energy Studies",
    shortName: "UPES Dehradun",
    programName: "School for Life",
    moUDate: "13th April 2026",
    eStampNumber: "IN-UK09052749976330X",
    mentorRatio: "1:5",
    proBono: true,
  },
};

export const STUDENT_COHORT_SUMMARY_2026_27 = {
  session: "2026-27",
  wingTitle: "KSF (STUDENT WELFARE) WING - (2026-27)",
  currentStrength: 37,
  allottedStrength: 40,
  vacancy: 3,
  teamsCount: 4,
};

export const STUDENT_WELFARE_TEAMS_2026_27: StudentWelfareTeam[] = [
  {
    teamNumber: 1,
    teamTitle: "Team 1: Team Unnaati & Shiksha",
    commandSummary: "Unnaati Roy (HSM) • Shiksha Jaiswal (Dy. HSM) • Stuti Dwivedi (Team Leader)",
    currentCount: 12,
    allottedCount: 12,
    vacancyCount: 0,
    researchFocus: "Constitutional Governance, Executive Rhetoric & Plagiarism-Audited Policy Research",
  },
  {
    teamNumber: 2,
    teamTitle: "Team 2: Team Vaishnavi & Navyanshi",
    commandSummary: "Vaishnavi (HSM) • Navyanshi Dwivedi (Dy. HSM) • Anwesha Sinha (Team Leader / Member)",
    currentCount: 11,
    allottedCount: 11,
    vacancyCount: 0,
    researchFocus: "Civic Jurisprudence, Public Policy Synthesis & Applied Soft-Skills Incubation",
  },
  {
    teamNumber: 3,
    teamTitle: "Team 3: Team Prateeksha & Rohini",
    commandSummary: "Prateeksha Pandey (HSM) • Rohini Agarwal (Dy. HSM) • Varnika Mishra (Team Leader / Member)",
    currentCount: 10,
    allottedCount: 10,
    vacancyCount: 0,
    researchFocus: "Socio-Economic Development, Rural Education Systems & PowerPoint Panel Defense",
  },
  {
    teamNumber: 4,
    teamTitle: "Team 4: Team Shubhangi",
    commandSummary: "Shubhangi Singh (Dy. HSM) • 4 Enrolled Scholars • 03 Open Allotted Vacancies",
    currentCount: 4,
    allottedCount: 7,
    vacancyCount: 3,
    researchFocus: "Community Mutual-Aid Operations, Women Entrepreneurship & Humane Sanctuary Outreach",
  },
];

export interface OperationalWingCharter {
  id: string;
  code: "Wing A" | "Wing B" | "Wing C" | "Wing D";
  title: string;
  officialName: string;
  tagline: string;
  keyMetric: string;
  secondaryMetric: string;
  summary: string;
  pillars: string[];
  href: string;
}

export const FOUR_OPERATIONAL_WINGS: OperationalWingCharter[] = [
  {
    id: "wing-student-welfare",
    code: "Wing A",
    title: "Student Welfare Wing",
    officialName: "KSF (Student Welfare) Wing",
    tagline: "Psychometric Merit Selection, 4-Team Research & Dual Internships",
    keyMetric: "40 Scholars",
    secondaryMetric: "4 Teams • 2 Internships",
    summary:
      "40 students selected via psychometric test and professional interview conducted by accomplished industry leaders. Divided into 4 teams—each headed by a Head Superintendent Manager, Dy. Head Superintendent Manager, and Team Leader—undergoing Summer & Winter Internship Programs, plagiarism-audited research reports, PowerPoint defenses before top professionals, expert technical sessions, and an Internship Closing Ceremony awarding Certificates, Trophies, Mementos, and Stipends.",
    pillars: [
      "Psychometric test & expert panel interview selection",
      "Summer & Winter Internship Programs for soft-skills & personality development",
      "4 Teams led by Head Superintendent, Dy. Head Superintendent & Team Leader",
      "Formatted Research Reports with Plagiarism Audit & PowerPoint Panel Defense",
      "Closing Ceremony honoring scholars with Certificates, Trophies, Mementos & Stipend",
    ],
    href: "/wings/students",
  },
  {
    id: "wing-dog-welfare",
    code: "Wing B",
    title: "Dog Welfare Wing",
    officialName: "KSF (Dog Welfare) Wing",
    tagline: "4 Built Shelter Homes, Medical Triage & Vaccination Sanctuary",
    keyMetric: "34 Street Dogs",
    secondaryMetric: "4 Shelter Homes",
    summary:
      "Rescuing, treating, and vaccinating street dogs alongside dedicated medical facilities in Prayagraj to protect them from diseases and road accidents. Currently operating 4 built shelter homes housing 34 street dogs with 100% foundation-funded daily food, clean water, safe shelter, and veterinary care for a dignified standard of living.",
    pillars: [
      "4 dedicated shelter homes constructed for 34 rescued street dogs",
      "Emergency rescue & medical facility protection from diseases and accidents",
      "Systematic anti-rabies & multi-strain core vaccination drives",
      "Complete daily nutrition, clean water facility, and safe sanctuary housing",
    ],
    href: "/wings/dogs",
  },
  {
    id: "wing-village-development",
    code: "Wing C",
    title: "Village Development Wing",
    officialName: "KSF (Village Development) Wing",
    tagline: "Empowering Villages Through Complete Educational & Residential Endowment",
    keyMetric: "100% Endowed",
    secondaryMetric: "Fees • Food • Shelter",
    summary:
      "Dedicated to empowering rural villages through education. Students residing in villages are provided comprehensive academic resources, communication coaching, and opportunities so they can express themselves effectively and compete with real-life challenges. Their educational fees, food costs, and shelter facilities are fully underwritten by the Kiran Singh Foundation.",
    pillars: [
      "Aim: Empowering rural villages through structured education",
      "100% coverage of educational tuition fees for rural scholars",
      "Full underwriting of daily food costs and residential shelter facilities",
      "Effective self-expression and real-world competitive readiness training",
    ],
    href: "/about#four-wings-charter",
  },
  {
    id: "wing-women-empowerment",
    code: "Wing D",
    title: "Women Empowerment Wing",
    officialName: "KSF (Women Empowerment) Wing",
    tagline: "Career Acceleration, Entrepreneurship & Women's Investment Summits",
    keyMetric: "Career & Summits",
    secondaryMetric: "Education • Business",
    summary:
      "Creating high-impact opportunities for skilled female students and women to build resilient careers across education, business, and entrepreneurship. Organizes targeted awareness programs and investment summits to mentor and motivate young women to pursue their professional ambitions despite familial or societal pressures.",
    pillars: [
      "Career pathways in education, business, and entrepreneurship",
      " Dedicated Women's Investment Summits & leadership conclave events",
      "Community awareness programs countering familial and social barriers",
      "Mentorship and skill-monetization incubation for young women",
    ],
    href: "/about#four-wings-charter",
  },
];

export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  photoUrl: string;
  photoPosition?: string;
  bio?: string;
  quote?: string;
}

export const FOUNDATION_LEADERSHIP: LeadershipMember[] = [
  {
    id: "lead-01",
    name: "Shri Anil Kumar Singh",
    role: "President, Kiran Singh Foundation",
    photoUrl: "/images/leadership/anil-kumar-singh.jpg",
    photoPosition: "object-[center_20%]",
    bio: "Core member and President guiding the foundation's 4 operational wings, psychometric scholar selection panels, rural village education endowments, and institutional governance under the sacred legacy of Late Kiran Singh ji.",
  },
  {
    id: "lead-02",
    name: "Shri Anuj Kumar Singh",
    role: "Secretary, Kiran Singh Foundation",
    photoUrl: "/images/leadership/anuj-kumar-singh.jpg",
    photoPosition: "object-[center_15%]",
    bio: "Core member and Secretary directing statutory execution, the 4 student research teams, plagiarism-verified panel defenses, the 4 dog shelter homes in Prayagraj, and emergency mutual-aid dispatch.",
  },
  {
    id: "lead-03",
    name: "Ms. Akansha Singh",
    role: "Treasurer, Kiran Singh Foundation",
    photoUrl: "/images/leadership/akansha-singh.jpg",
    photoPosition: "object-[65%_20%]",
    bio: "Core member and Treasurer supervising foundation treasury and CSR accounts (HDFC Bank, Naya Katra), stipend disbursements, Women Empowerment investment summits, and the Summer & Winter Internship Programs.",
  },
  {
    id: "lead-04",
    name: "Ms. Shiksha Jaiswal",
    role: "Registrar, Kiran Singh Foundation (Student Welfare) Wing",
    photoUrl: "/images/office-bearers/shiksha-jaiswal.jpg",
    photoPosition: "object-[75%_25%]",
    bio: "Appointed Registrar of the KSF (Student Welfare) Wing; governing student cohort admissions, academic accreditation registers, university accords (UPES School for Life), and research defense credential archives.",
  },
  {
    id: "lead-05",
    name: "Ms. Navyanshi Dwivedi",
    role: "Deputy Registrar, Kiran Singh Foundation (Student Welfare) Wing",
    photoUrl: "/images/office-bearers/navyanshi-dwivedi.jpg",
    photoPosition: "object-[58%_25%]",
    bio: "Appointed Deputy Registrar of the KSF (Student Welfare) Wing; governing statutory civic ethics, cohort administration protocols, university accord coordination, and formal research monograph defense registries.",
  },
];

export interface WingRegistrar {
  id: string;
  name: string;
  salutation: string;
  role: string;
  wing: string;
  photoUrl: string;
  photoPosition: string;
  appointmentDate: string;
  badge: string;
  moment: string;
  mandate: string[];
  bio: string;
}

export const STUDENT_WELFARE_REGISTRAR: WingRegistrar = {
  id: "reg-01",
  name: "Shiksha Jaiswal",
  salutation: "Ms.",
  role: "Registrar, Kiran Singh Foundation (Student Welfare) Wing",
  wing: "KSF (Student Welfare) Wing",
  photoUrl: "/images/office-bearers/shiksha-jaiswal.jpg",
  photoPosition: "object-[75%_25%]",
  appointmentDate: "November 2026",
  badge: "Academic Registry & Institutional Governance",
  moment: "Receiving foundation Star Shield from Secretary Shri Anuj Kumar Singh",
  mandate: [
    "Academic Cohort Admissions & Enrollment Registry (Sanctioned Capacity: 40)",
    "Psychometric Evaluation & Professional Interview Archives",
    "Bilateral University Accreditation & MoU Liaison (UPES Dehradun School for Life)",
    "Plagiarism Audit Certification & Formatted Research Monograph Repository",
    "Internship Completion Records, Star Shields, Mementos & Stipend Endorsements",
  ],
  bio: "Appointed Registrar of the Kiran Singh Foundation (Student Welfare) Wing; governing student cohort admissions, academic accreditation registers, university accords (UPES School for Life), and research defense credential archives.",
};

export const STUDENT_WELFARE_DEPUTY_REGISTRAR: WingRegistrar = {
  id: "reg-02",
  name: "Navyanshi Dwivedi",
  salutation: "Ms.",
  role: "Deputy Registrar, Kiran Singh Foundation (Student Welfare) Wing",
  wing: "KSF (Student Welfare) Wing",
  photoUrl: "/images/office-bearers/navyanshi-dwivedi.jpg",
  photoPosition: "object-[58%_25%]",
  appointmentDate: "November 2026",
  badge: "Civic Governance & Academic Registry",
  moment: "Constitution Day presentation",
  mandate: [
    "Constitutional Governance & Statutory Civic Curriculum Administration",
    "Student Welfare Discipline & Attendance Verification (97.5% Minimum Threshold)",
    "Plagiarism Audit Screening & Formatted Monograph Archival Custody",
    "Bilateral University Accord Field Logistics (UPES Dehradun School for Life)",
    "Convocation Star Shield & Citation Protocols",
  ],
  bio: "Appointed Deputy Registrar of the Kiran Singh Foundation (Student Welfare) Wing; governing statutory civic ethics, cohort administration protocols, university accord coordination, and formal research monograph defense registries.",
};

export interface OfficeBearer {
  id: string;
  name: string;
  role: string;
  category: "Registrar" | "Deputy Registrar" | "Head Superintendent Manager" | "Dy. Head Superintendent Manager" | "Team Leader";
  tier: 0 | 1 | 2 | 3;
  tierTitle: "Office of the Registrar" | "Tier 1: Head Superintendent Managers" | "Tier 2: Deputy Head Superintendent Managers" | "Tier 3: Team Leaders";
  wing: "Student Welfare Wing";
  moment: string;
  description: string;
  photoUrl?: string;
  photoPosition?: string;
  badge: string;
  status?: "active" | "graduated";
  appointedTeam?: "Team I" | "Team II" | "Team III" | "Team IV";
  isGraduated?: boolean;
}

export const STUDENT_WELFARE_OFFICE_BEARERS: OfficeBearer[] = [
  // ==========================================================
  // OFFICE OF THE REGISTRAR: INSTITUTIONAL EXECUTIVE DIRECTORATE
  // ==========================================================
  {
    id: "ob-04",
    name: "Shiksha Jaiswal",
    role: "Registrar, Kiran Singh Foundation (Student Welfare) Wing",
    category: "Registrar",
    tier: 0,
    tierTitle: "Office of the Registrar",
    wing: "Student Welfare Wing",
    moment: "Receiving foundation Star Shield from Secretary Shri Anuj Kumar Singh",
    badge: "Academic Registry & Institutional Governance",
    description: "Appointed Registrar of the Kiran Singh Foundation (Student Welfare) Wing; governing student cohort admissions, psychometric examination registers, university academic accords (UPES School for Life), and research defense credential archives.",
    photoUrl: "/images/office-bearers/shiksha-jaiswal.jpg",
    photoPosition: "object-[75%_25%]",
    status: "active",
    isGraduated: false,
  },
  {
    id: "ob-05",
    name: "Navyanshi Dwivedi",
    role: "Deputy Registrar, Kiran Singh Foundation (Student Welfare) Wing",
    category: "Deputy Registrar",
    tier: 0,
    tierTitle: "Office of the Registrar",
    wing: "Student Welfare Wing",
    moment: "Constitution Day presentation",
    badge: "Civic Governance & Academic Registry",
    description: "Appointed Deputy Registrar of the Kiran Singh Foundation (Student Welfare) Wing; governing statutory civic ethics, cohort administration protocols, university accord coordination, and formal research monograph defense registries; led the landmark 26th November Constitution Day presentation ('We The People Are The Power').",
    photoUrl: "/images/office-bearers/navyanshi-dwivedi.jpg",
    photoPosition: "object-[58%_25%]",
    status: "active",
    isGraduated: false,
  },
  // ==========================================================
  // ACTIVE SUPERVISORY DIRECTORS: 4 HEAD SUPERINTENDENT MANAGERS (HSMs)
  // ==========================================================
  {
    id: "ob-02",
    name: "Vaishnavi",
    role: "Head Superintendent Manager (Team I Head)",
    category: "Head Superintendent Manager",
    tier: 1,
    tierTitle: "Tier 1: Head Superintendent Managers",
    wing: "Student Welfare Wing",
    moment: "Receiving foundation envelope",
    badge: "Executive Sponsorship Administration",
    description: "Appointed Head Superintendent Manager (HSM) commanding Team I (8 Scholars) under the 05/11/2026 decree; formally receiving the foundation scholarship endowment envelope from the trustee directorate.",
    photoUrl: "/images/office-bearers/vaishnavi.jpg",
    photoPosition: "object-[68%_30%]",
    status: "active",
    appointedTeam: "Team I",
    isGraduated: false,
  },
  {
    id: "ob-03",
    name: "Prateeksha Pandey",
    role: "Head Superintendent Manager (Team II Head)",
    category: "Head Superintendent Manager",
    tier: 1,
    tierTitle: "Tier 1: Head Superintendent Managers",
    wing: "Student Welfare Wing",
    moment: "Speaking at the foundation podium",
    badge: "Executive Pedagogy & Ethics",
    description: "Appointed Head Superintendent Manager (HSM) commanding Team II (9 Scholars) under the 05/11/2026 decree; addressing the student welfare assembly from the foundation heraldic podium.",
    photoUrl: "/images/office-bearers/prateeksha-pandey.jpg",
    photoPosition: "object-[68%_30%]",
    status: "active",
    appointedTeam: "Team II",
    isGraduated: false,
  },
  {
    id: "ob-07",
    name: "Shubhangi Singh",
    role: "Head Superintendent Manager (Team III Head)",
    category: "Head Superintendent Manager",
    tier: 1,
    tierTitle: "Tier 1: Head Superintendent Managers",
    wing: "Student Welfare Wing",
    moment: "Receiving foundation memento",
    badge: "Supervisory Merit & Honors",
    description: "Appointed Head Superintendent Manager (HSM) commanding Team III (5 Scholars) under the 05/11/2026 decree, elevated from Dy. HSM; conferred the foundation commemorative memento and merit certificate by the executive panel.",
    photoUrl: "/images/office-bearers/shubhangi-singh.jpg",
    photoPosition: "object-[75%_30%]",
    status: "active",
    appointedTeam: "Team III",
    isGraduated: false,
  },
  {
    id: "ob-11",
    name: "Vedant Agrawal",
    role: "Head Superintendent Manager (Team IV Head)",
    category: "Head Superintendent Manager",
    tier: 1,
    tierTitle: "Tier 1: Head Superintendent Managers",
    wing: "Student Welfare Wing",
    moment: "Ceremonial Certificate of Internship conferral",
    badge: "Commerce & Financial Accounting Systems",
    description: "Appointed Head Superintendent Manager (HSM) commanding Team IV (4 Scholars) under the 05/11/2026 decree, elevated to executive HSM; formally conferred the Certificate of Internship on stage at the convocation ceremony.",
    photoUrl: "/images/office-bearers/vedant-agarwal.jpg",
    photoPosition: "object-[60%_25%]",
    status: "active",
    appointedTeam: "Team IV",
    isGraduated: false,
  },

  // ==========================================================
  // ACTIVE FIELD SUPERVISORY LEADERS: TEAM LEADERS
  // ==========================================================
  {
    id: "ob-08",
    name: "Stuti Dwivedi",
    role: "Team Leader",
    category: "Team Leader",
    tier: 3,
    tierTitle: "Tier 3: Team Leaders",
    wing: "Student Welfare Wing",
    moment: "Performing on the Casio keyboard at the ceremony",
    badge: "Cultural Arts & Convocation Recital",
    description: "Active scholar under Team III; delivering the live Casio keyboard musical recital during the foundation convocation, anchoring cultural enrichment and artistic expression within the cohort.",
    photoUrl: "/images/office-bearers/stuti-dwivedi.jpg",
    photoPosition: "object-[52%_30%]",
    status: "active",
    appointedTeam: "Team III",
    isGraduated: false,
  },
  {
    id: "ob-09",
    name: "Anwesha Sinha",
    role: "Team Leader",
    category: "Team Leader",
    tier: 3,
    tierTitle: "Tier 3: Team Leaders",
    wing: "Student Welfare Wing",
    moment: "Receiving Certificate of Internship & trophy",
    badge: "Internship Excellence & Citation",
    description: "Active scholar under Team I; presented with the Certificate of Internship, framed institutional citation, and commemorative trophy by foundation officials for exceptional internship delivery.",
    photoUrl: "/images/office-bearers/anwesha-sinha.jpg",
    photoPosition: "object-[75%_35%]",
    status: "active",
    appointedTeam: "Team I",
    isGraduated: false,
  },
  {
    id: "ob-10",
    name: "Varnika Mishra",
    role: "Team Leader",
    category: "Team Leader",
    tier: 3,
    tierTitle: "Tier 3: Team Leaders",
    wing: "Student Welfare Wing",
    moment: "Configured with editorial monogram, ready for photo upload",
    badge: "Cohort Leadership & Peer Coordination",
    description: "Active scholar under Team II; presented with the framed Letter of Appreciation from Col. Prasoon Singh, SM by Secretary Shri Anuj Kumar Singh at the Winter 2026 convocation.",
    status: "active",
    appointedTeam: "Team II",
    isGraduated: false,
  },

  // ==========================================================
  // GRADUATED SUMMER BATCH LEADERSHIP (CONCLUDED ALUMNI DIRECTORS)
  // ==========================================================
  {
    id: "ob-01",
    name: "Unnaati Roy",
    role: "Head Superintendent Manager",
    category: "Head Superintendent Manager",
    tier: 1,
    tierTitle: "Tier 1: Head Superintendent Managers",
    wing: "Student Welfare Wing",
    moment: "Speaking at the podium in blue",
    badge: "Executive Leadership & Oratory (Graduated)",
    description: "Former Head Superintendent Manager of the 2026 Summer Internship Batch (Team 1), now successfully graduated; delivered the inaugural address from the foundation podium in blue attire.",
    photoUrl: "/images/office-bearers/unnaati-roy.jpg",
    photoPosition: "object-[55%_30%]",
    status: "graduated",
    isGraduated: true,
  },
  {
    id: "ob-06",
    name: "Rohini Agrawal",
    role: "Dy. Head Superintendent Manager",
    category: "Dy. Head Superintendent Manager",
    tier: 2,
    tierTitle: "Tier 2: Deputy Head Superintendent Managers",
    wing: "Student Welfare Wing",
    moment: "2nd Summer Internship Certificate presentation",
    badge: "Corporate Internship Evaluation (Graduated)",
    description: "Former Deputy Head Superintendent Manager of the 2026 Summer Internship Batch (Team 3), now successfully graduated; awarded the 2nd Summer Internship Certificate of Completion by trustee leadership.",
    photoUrl: "/images/office-bearers/rohini-agrawal.jpg",
    photoPosition: "object-[68%_30%]",
    status: "graduated",
    isGraduated: true,
  },
];

export const MEMORIAL_RECORDS: MemorialRecord[] = [
  {
    id: "mem-01",
    title: "Behavioral Conditioning & Ethology of Apex Felids (Ph.D. Dissertation)",
    period: "1988 – 1994",
    institution: "Department of Wildlife Biology & Animal Behavior",
    researchDiscipline: "Apex Felid Ethology (Panthera leo, Panthera tigris, Panthera pardus)",
    detailedNarrative: "The foundational research of Late Kiran Singh ji formulated unprecedented humane conditioning and operant stimulus paradigms for large carnivores in zoological preserves. Focusing on lion prides and solitary leopards, her doctoral research proved that apex predators retain psychological equilibrium in managed habitats through environmental enrichment, predictable acoustic conditioning, and positive reinforcement rather than punitive restraints.",
    advisoryAlignment: "Formed the theoretical groundwork that would later be adopted by state wildlife reserves and zoological authorities across South India.",
    citations: [
      "Singh, K. (1993). Operant Conditioning Paradigms in Managed Panthera leo Cohorts. Journal of Applied Felid Ethology, 14(2), 112-128.",
      "Singh, K. (1995). Stress Hormones and Territorial Acoustic Cues in Captive Panthera pardus. Asian Wildlife Review, 8(4), 45-59.",
    ],
    archivalDocumentRef: "ARCH-TNZA-PHD-1994-088",
    displayOrder: 1,
  },
  {
    id: "mem-02",
    title: "Analyst & Behavioral Specialist at Tamil Nadu Zoo Authority (AAZP Vandalur)",
    period: "1995 – 2004",
    institution: "Arignar Anna Zoological Park (AAZP Vandalur, Chennai)",
    researchDiscipline: "Zoological Habitat Design, Animal Welfare & Pride Management",
    detailedNarrative: "Appointed as an Analyst in the Tamil Nadu Zoo Authority at Arignar Anna Zoological Park (Vandalur, Chennai)—one of the largest modern zoological parks in Asia. Late Kiran Singh ji supervised predator enclosures, pioneered safari enrichment corridors, and established safety-conscious veterinary handling procedures for the park's lion safari and tiger preserves. Her analytical diagnostics reduced territorial pacing distress by over 60% across resident felids.",
    advisoryAlignment: "Worked in close consultation with state forestry conservators to position AAZP Vandalur as an international benchmark for humane zoological keeping.",
    citations: [
      "AAZP Annual Directorate Reports (1998, 2001, 2003)",
      "State Zoo Authority Technical Circular: Humane Enrichment in Carnivore Night Houses (2000)",
    ],
    archivalDocumentRef: "ARCH-AAZP-VAND-2001-B12",
    displayOrder: 2,
  },
  {
    id: "mem-03",
    title: "Advisory Alignment with Late Chief Minister J. Jayalalithaa ('Amma')",
    period: "2001 – 2006",
    institution: "Government of Tamil Nadu - Office of the Chief Minister",
    researchDiscipline: "State Wildlife Policy & Urban Stray Animal Humane Governance",
    detailedNarrative: "Late Kiran Singh ji worked in close alignment with the then Chief Minister of Tamil Nadu, Late J. Jayalalithaa ('Amma'), advising the state administration on wildlife conservation standards, modernized veterinary infrastructure at AAZP Vandalur, and humane urban community animal welfare models. Late J. Jayalalithaa ji commended her disciplined methodology, her scientific contributions to felid ethology, and her commitment to public welfare, inspiring the core philosophy: 'Working Towards Change'.",
    advisoryAlignment: "Directly shaped progressive state initiatives for zoo veterinary modernization, wild cat rescue rehabilitation units, and compassionate community animal governance.",
    citations: [
      "Government of Tamil Nadu G.O. (Ms) No. 142/Forest & Wildlife Dept (2002)",
      "Chief Minister's Special Commendation for Zoological Excellence (Chennai, 2004)",
    ],
    archivalDocumentRef: "ARCH-TNGov-CM-2004-KS-07",
    displayOrder: 3,
  },
];

export const SCHOLARS_COHORT: StudentScholar[] = [
  // ============================================================================
  // TEAM 1: Team Unnaati & Shiksha (12 Scholars: KSF-STU-001 to KSF-STU-012)
  // ============================================================================
  {
    id: "stu-001",
    scholarId: "KSF-STU-001",
    fullName: "Unnaati Roy",
    teamNumber: 1,
    teamName: "Team 1: Team Unnaati & Shiksha",
    teamRole: "HSM",
    teamRank: 1,
    photoUrl: "/images/office-bearers/unnaati-roy.jpg",
    academicDiscipline: "Head Superintendent Manager (HSM) • Team 1",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Executive Rhetoric", "Supervisory Command", "Plagiarism-Audited Research"],
    internshipStatus: "completed",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 1 Command: Team Unnaati & Shiksha (Head Superintendent Manager)",
    expensesAndStipendCovered: true,
    attendanceRate: 100.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: true,
    cohortStatus: "graduated",
    notes: "Tier 1 Head Superintendent Manager leading Team 1 (Team Unnaati & Shiksha); keynote speaker at the foundation podium.",
  },
  {
    id: "stu-002",
    scholarId: "KSF-STU-002",
    fullName: "Shiksha Jaiswal",
    teamNumber: 1,
    teamName: "Team 1: Team Unnaati & Shiksha",
    teamRole: "Dy. HSM",
    teamRank: 2,
    photoUrl: "/images/office-bearers/shiksha-jaiswal.jpg",
    academicDiscipline: "Dy. Head Superintendent Manager (Dy. HSM) • Team 1",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Public Discourse", "Deputy Team Operations", "PowerPoint Panel Defense"],
    internshipStatus: "completed",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 1 Command: Team Unnaati & Shiksha (Dy. Head Superintendent Manager)",
    expensesAndStipendCovered: true,
    attendanceRate: 100.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: true,
    cohortStatus: "graduated",
    notes: "Former Deputy Head Superintendent Manager in Summer 2026 cohort; now elevated and appointed as Registrar, Kiran Singh Foundation (Student Welfare) Wing.",
  },
  {
    id: "stu-003",
    scholarId: "KSF-STU-003",
    fullName: "Stuti Dwivedi",
    teamNumber: 1,
    teamName: "Team 1: Team Unnaati & Shiksha",
    teamRole: "Team Leader",
    teamRank: 3,
    photoUrl: "/images/office-bearers/stuti-dwivedi.jpg",
    academicDiscipline: "Team Leader • Team 1",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Team Leadership", "Cultural Arts & Convocation", "Research Synthesis"],
    internshipStatus: "completed",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 1: Team Unnaati & Shiksha (Team Leader)",
    expensesAndStipendCovered: true,
    attendanceRate: 99.5,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Team Leader for Team 1; performed live on the Casio keyboard during the foundation ceremony.",
  },
  {
    id: "stu-004",
    scholarId: "KSF-STU-004",
    fullName: "Bhavya Singh",
    teamNumber: 1,
    teamName: "Team 1: Team Unnaati & Shiksha",
    teamRole: "Member",
    teamRank: 4,
    academicDiscipline: "Team Member • Team 1",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Research Report Drafting", "Soft Skills Incubation", "Presentation Defense"],
    internshipStatus: "completed",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 1: Team Unnaati & Shiksha (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 98.5,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: true,
    cohortStatus: "graduated",
    notes: "Inducted via psychometric test and professional interview into Team 1.",
  },
  {
    id: "stu-005",
    scholarId: "KSF-STU-005",
    fullName: "Luvleen Kaur Puri",
    teamNumber: 1,
    teamName: "Team 1: Team Unnaati & Shiksha",
    teamRole: "Member",
    teamRank: 5,
    academicDiscipline: "Team Member • Team 1",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Executive Communication", "Plagiarism Audit Compliance", "Public Speaking"],
    internshipStatus: "summer_intern",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 1: Team Unnaati & Shiksha (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 99.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Active member of Team 1 participating in research report and PowerPoint preparation.",
  },
  {
    id: "stu-006",
    scholarId: "KSF-STU-006",
    fullName: "Vedant Agarwal",
    teamNumber: 4,
    teamName: "Team 4: Team Vedant Agrawal (HSM)",
    teamRole: "HSM",
    teamRank: 6,
    photoUrl: "/images/office-bearers/vedant-agarwal.jpg",
    academicDiscipline: "Commerce & Financial Accounting Systems",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Analytical Research", "PowerPoint Defense", "Civic Leadership"],
    internshipStatus: "summer_intern",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 1: Team Unnaati & Shiksha (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 98.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Appointed Head Superintendent Manager (HSM) for Team IV in Winter 2026-27 decree; active member of Team 1 selected through foundation psychometric assessment.",
  },
  {
    id: "stu-007",
    scholarId: "KSF-STU-007",
    fullName: "Heramb Mishra",
    teamNumber: 1,
    teamName: "Team 1: Team Unnaati & Shiksha",
    teamRole: "Member",
    teamRank: 7,
    academicDiscipline: "Team Member • Team 1",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Technical Synthesis", "Debate & Oratory", "Personality Development"],
    internshipStatus: "winter_intern",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 1: Team Unnaati & Shiksha (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 97.5,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Active member of Team 1 contributing to team research monograph and slide deck.",
  },
  {
    id: "stu-008",
    scholarId: "KSF-STU-008",
    fullName: "Prakhar Singh",
    teamNumber: 1,
    teamName: "Team 1: Team Unnaati & Shiksha",
    teamRole: "Member",
    teamRank: 8,
    academicDiscipline: "Team Member • Team 1",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Structured Reporting", "Public Defense", "Soft Skills Lab"],
    internshipStatus: "completed",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 1: Team Unnaati & Shiksha (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 98.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: true,
    cohortStatus: "graduated",
    notes: "Active member of Team 1 under Unnaati Roy (HSM) and Shiksha Jaiswal (Dy. HSM).",
  },
  {
    id: "stu-009",
    scholarId: "KSF-STU-009",
    fullName: "Shaurya Pratap Singh",
    teamNumber: 1,
    teamName: "Team 1: Team Unnaati & Shiksha",
    teamRole: "Member",
    teamRank: 9,
    academicDiscipline: "Team Member • Team 1",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Executive Presence", "Research Credibility", "Team Collaboration"],
    internshipStatus: "winter_intern",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 1: Team Unnaati & Shiksha (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 98.5,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Active member of Team 1 participating in Summer and Winter internship modules.",
  },
  {
    id: "stu-010",
    scholarId: "KSF-STU-010",
    fullName: "Vidhu Shekhar Tripathi",
    teamNumber: 1,
    teamName: "Team 1: Team Unnaati & Shiksha",
    teamRole: "Member",
    teamRank: 10,
    academicDiscipline: "Team Member • Team 1",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Critical Inquiry", "Plagiarism-Verified Writing", "Oratory"],
    internshipStatus: "completed",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 1: Team Unnaati & Shiksha (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 99.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: true,
    cohortStatus: "graduated",
    notes: "Active member of Team 1 contributing to panel research presentations.",
  },
  {
    id: "stu-011",
    scholarId: "KSF-STU-011",
    fullName: "Anadi Ratan Srivastava",
    teamNumber: 1,
    teamName: "Team 1: Team Unnaati & Shiksha",
    teamRole: "Member",
    teamRank: 11,
    academicDiscipline: "Team Member • Team 1",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Policy Documentation", "Slide Architecture", "Professional Ethics"],
    internshipStatus: "summer_intern",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 1: Team Unnaati & Shiksha (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 97.5,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Active member of Team 1 inducted via psychometric test and panel interview.",
  },
  {
    id: "stu-012",
    scholarId: "KSF-STU-012",
    fullName: "Agrima Mishra",
    teamNumber: 1,
    teamName: "Team 1: Team Unnaati & Shiksha",
    teamRole: "Member",
    teamRank: 12,
    academicDiscipline: "Team Member • Team 1",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Public Presentation", "Research Verification", "Soft Skills"],
    internshipStatus: "completed",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 1: Team Unnaati & Shiksha (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 99.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: true,
    cohortStatus: "graduated",
    notes: "Active member of Team 1 completing team research report and panel defense.",
  },

  // ============================================================================
  // TEAM 2: Team Vaishnavi & Navyanshi (11 Scholars: KSF-STU-013 to KSF-STU-023)
  // ============================================================================
  {
    id: "stu-013",
    scholarId: "KSF-STU-013",
    fullName: "Vaishnavi",
    teamNumber: 2,
    teamName: "Team 2: Team Vaishnavi & Navyanshi",
    teamRole: "HSM",
    teamRank: 1,
    photoUrl: "/images/office-bearers/vaishnavi.jpg",
    academicDiscipline: "Head Superintendent Manager (HSM) • Team 2",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Executive Command", "Stipend & Merit Stewardship", "Research Governance"],
    internshipStatus: "completed",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 2 Command: Team Vaishnavi & Navyanshi (Head Superintendent Manager)",
    expensesAndStipendCovered: true,
    attendanceRate: 100.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Tier 1 Head Superintendent Manager leading Team 2; honored with the foundation fellowship envelope.",
  },
  {
    id: "stu-014",
    scholarId: "KSF-STU-014",
    fullName: "Navyanshi Dwivedi",
    teamNumber: 2,
    teamName: "Team 2: Team Vaishnavi & Navyanshi",
    teamRole: "Dy. HSM",
    teamRank: 2,
    photoUrl: "/images/office-bearers/navyanshi-dwivedi.jpg",
    academicDiscipline: "Dy. Head Superintendent Manager (Dy. HSM) • Team 2",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Constitutional Discourse", "Deputy Team Supervision", "Panel Defense"],
    internshipStatus: "completed",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 2 Command: Team Vaishnavi & Navyanshi (Dy. Head Superintendent Manager)",
    expensesAndStipendCovered: true,
    attendanceRate: 100.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: true,
    cohortStatus: "graduated",
    notes: "Former Deputy Head Superintendent Manager in Summer 2026 cohort; now elevated and appointed as Deputy Registrar, Kiran Singh Foundation (Student Welfare) Wing.",
  },
  {
    id: "stu-015",
    scholarId: "KSF-STU-015",
    fullName: "Anwesha Sinha",
    teamNumber: 2,
    teamName: "Team 2: Team Vaishnavi & Navyanshi",
    teamRole: "Member",
    teamRank: 3,
    photoUrl: "/images/office-bearers/anwesha-sinha.jpg",
    academicDiscipline: "Team Member (Ceremonial Team Leader Honors) • Team 2",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Internship Excellence", "Research Report Formatting", "Public Defense"],
    internshipStatus: "completed",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 2: Team Vaishnavi & Navyanshi (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 100.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Member of Team 2 and recipient of the Certificate of Internship & commemorative trophy.",
  },
  {
    id: "stu-016",
    scholarId: "KSF-STU-016",
    fullName: "Vanya Singh",
    teamNumber: 2,
    teamName: "Team 2: Team Vaishnavi & Navyanshi",
    teamRole: "Member",
    teamRank: 4,
    academicDiscipline: "Team Member • Team 2",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Executive Communication", "Plagiarism Audit Rigor", "PowerPoint Design"],
    internshipStatus: "summer_intern",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 2: Team Vaishnavi & Navyanshi (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 98.5,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Active scholar in Team 2 selected via psychometric test and professional interview.",
  },
  {
    id: "stu-017",
    scholarId: "KSF-STU-017",
    fullName: "Shubhi Singh",
    teamNumber: 2,
    teamName: "Team 2: Team Vaishnavi & Navyanshi",
    teamRole: "Member",
    teamRank: 5,
    academicDiscipline: "Team Member • Team 2",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Soft Skills Incubation", "Research Methodology", "Public Speaking"],
    internshipStatus: "summer_intern",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 2: Team Vaishnavi & Navyanshi (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 99.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Active scholar in Team 2 contributing to formatted research reports and presentations.",
  },
  {
    id: "stu-018",
    scholarId: "KSF-STU-018",
    fullName: "Swarnima Singh",
    teamNumber: 2,
    teamName: "Team 2: Team Vaishnavi & Navyanshi",
    teamRole: "Member",
    teamRank: 6,
    academicDiscipline: "Team Member • Team 2",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Personality Development", "Analytical Writing", "Panel Presentation"],
    internshipStatus: "winter_intern",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 2: Team Vaishnavi & Navyanshi (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 98.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Active scholar in Team 2 participating in expert technical and confidence sessions.",
  },
  {
    id: "stu-019",
    scholarId: "KSF-STU-019",
    fullName: "Karan Pal",
    teamNumber: 2,
    teamName: "Team 2: Team Vaishnavi & Navyanshi",
    teamRole: "Member",
    teamRank: 7,
    academicDiscipline: "Team Member • Team 2",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Quantitative Analysis", "PowerPoint Defense", "Civic Responsibility"],
    internshipStatus: "summer_intern",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 2: Team Vaishnavi & Navyanshi (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 97.5,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Active scholar in Team 2 under Vaishnavi (HSM) and Navyanshi Dwivedi (Dy. HSM).",
  },
  {
    id: "stu-020",
    scholarId: "KSF-STU-020",
    fullName: "Aarya Srivastava",
    teamNumber: 2,
    teamName: "Team 2: Team Vaishnavi & Navyanshi",
    teamRole: "Member",
    teamRank: 8,
    academicDiscipline: "Team Member • Team 2",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Rhetorical Oratory", "Plagiarism Verification", "Research Ethics"],
    internshipStatus: "summer_intern",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 2: Team Vaishnavi & Navyanshi (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 99.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Active scholar in Team 2 preparing team research dossier and panel defense.",
  },
  {
    id: "stu-021",
    scholarId: "KSF-STU-021",
    fullName: "Aditya Agarwal",
    teamNumber: 2,
    teamName: "Team 2: Team Vaishnavi & Navyanshi",
    teamRole: "Member",
    teamRank: 9,
    academicDiscipline: "Team Member • Team 2",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Systems Thinking", "Executive Briefings", "Team Collaboration"],
    internshipStatus: "completed",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 2: Team Vaishnavi & Navyanshi (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 98.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: true,
    cohortStatus: "graduated",
    notes: "Active scholar in Team 2 inducted via psychometric test and expert interview.",
  },
  {
    id: "stu-022",
    scholarId: "KSF-STU-022",
    fullName: "Vasav Mishra",
    teamNumber: 2,
    teamName: "Team 2: Team Vaishnavi & Navyanshi",
    teamRole: "Member",
    teamRank: 10,
    academicDiscipline: "Team Member • Team 2",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Research Synthesis", "Public Discourse", "Professional Etiquette"],
    internshipStatus: "completed",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 2: Team Vaishnavi & Navyanshi (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 98.5,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: true,
    cohortStatus: "graduated",
    notes: "Active scholar in Team 2 participating in Summer and Winter internship cycles.",
  },
  {
    id: "stu-023",
    scholarId: "KSF-STU-023",
    fullName: "Annanya Arora",
    teamNumber: 2,
    teamName: "Team 2: Team Vaishnavi & Navyanshi",
    teamRole: "Member",
    teamRank: 11,
    academicDiscipline: "Team Member • Team 2",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Editorial Precision", "Slide Presentation", "Leadership Lab"],
    internshipStatus: "winter_intern",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 2: Team Vaishnavi & Navyanshi (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 99.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Active scholar in Team 2 completing plagiarism-audited research defense.",
  },

  // ============================================================================
  // TEAM 3: Team Prateeksha & Rohini (10 Scholars: KSF-STU-024 to KSF-STU-033)
  // ============================================================================
  {
    id: "stu-024",
    scholarId: "KSF-STU-024",
    fullName: "Prateeksha Pandey",
    teamNumber: 3,
    teamName: "Team 3: Team Prateeksha & Rohini",
    teamRole: "HSM",
    teamRank: 1,
    photoUrl: "/images/office-bearers/prateeksha-pandey.jpg",
    academicDiscipline: "Head Superintendent Manager (HSM) • Team 3",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Executive Podium Oratory", "Supervisory Command", "Research Audit"],
    internshipStatus: "completed",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 3 Command: Team Prateeksha & Rohini (Head Superintendent Manager)",
    expensesAndStipendCovered: true,
    attendanceRate: 100.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Tier 1 Head Superintendent Manager leading Team 3; addressed the foundation podium during convocation.",
  },
  {
    id: "stu-025",
    scholarId: "KSF-STU-025",
    fullName: "Rohini Agarwal",
    teamNumber: 3,
    teamName: "Team 3: Team Prateeksha & Rohini",
    teamRole: "Dy. HSM",
    teamRank: 2,
    photoUrl: "/images/office-bearers/rohini-agrawal.jpg",
    academicDiscipline: "Dy. Head Superintendent Manager (Dy. HSM) • Team 3",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Deputy Team Governance", "Summer Internship Honors", "Public Defense"],
    internshipStatus: "completed",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 3 Command: Team Prateeksha & Rohini (Dy. Head Superintendent Manager)",
    expensesAndStipendCovered: true,
    attendanceRate: 100.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: true,
    cohortStatus: "graduated",
    notes: "Deputy Head Superintendent Manager co-leading Team 3; honored at the 2nd Summer Internship Certificate presentation.",
  },
  {
    id: "stu-026",
    scholarId: "KSF-STU-026",
    fullName: "Yashaswa Singh",
    teamNumber: 3,
    teamName: "Team 3: Team Prateeksha & Rohini",
    teamRole: "Member",
    teamRank: 3,
    academicDiscipline: "Team Member • Team 3",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Research Report Drafting", "PowerPoint Defense", "Soft Skills"],
    internshipStatus: "summer_intern",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 3: Team Prateeksha & Rohini (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 98.5,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Active scholar in Team 3 selected through psychometric test and interview.",
  },
  {
    id: "stu-027",
    scholarId: "KSF-STU-027",
    fullName: "Saksham Agrawal",
    teamNumber: 3,
    teamName: "Team 3: Team Prateeksha & Rohini",
    teamRole: "Member",
    teamRank: 4,
    academicDiscipline: "Team Member • Team 3",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Analytical Presentation", "Plagiarism Audit Compliance", "Debate"],
    internshipStatus: "summer_intern",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 3: Team Prateeksha & Rohini (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 98.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Active scholar in Team 3 participating in team research and panel defense.",
  },
  {
    id: "stu-028",
    scholarId: "KSF-STU-028",
    fullName: "Alien Chaurasia",
    teamNumber: 3,
    teamName: "Team 3: Team Prateeksha & Rohini",
    teamRole: "Member",
    teamRank: 5,
    academicDiscipline: "Team Member • Team 3",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Technical Synthesis", "Executive Communication", "Research Rigor"],
    internshipStatus: "winter_intern",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 3: Team Prateeksha & Rohini (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 99.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Active scholar in Team 3 contributing to formatted research report and slide deck.",
  },
  {
    id: "stu-029",
    scholarId: "KSF-STU-029",
    fullName: "Mansi Raj Purwar",
    teamNumber: 3,
    teamName: "Team 3: Team Prateeksha & Rohini",
    teamRole: "Member",
    teamRank: 6,
    academicDiscipline: "Team Member • Team 3",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Public Speaking", "Personality Development", "Credibility Audit"],
    internshipStatus: "summer_intern",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 3: Team Prateeksha & Rohini (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 98.5,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Active scholar in Team 3 under Prateeksha Pandey (HSM) and Rohini Agarwal (Dy. HSM).",
  },
  {
    id: "stu-030",
    scholarId: "KSF-STU-030",
    fullName: "Stuti Singh",
    teamNumber: 3,
    teamName: "Team 3: Team Prateeksha & Rohini",
    teamRole: "Member",
    teamRank: 7,
    academicDiscipline: "Team Member • Team 3",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Structured Oratory", "Research Documentation", "Team Coordination"],
    internshipStatus: "winter_intern",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 3: Team Prateeksha & Rohini (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 99.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Active scholar in Team 3 participating in Summer and Winter internship programs.",
  },
  {
    id: "stu-031",
    scholarId: "KSF-STU-031",
    fullName: "Varnika Mishra",
    teamNumber: 3,
    teamName: "Team 3: Team Prateeksha & Rohini",
    teamRole: "Member",
    teamRank: 8,
    academicDiscipline: "Team Member (Ceremonial Team Leader Honors) • Team 3",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Peer Coordination", "Debate Rehearsal", "Plagiarism-Audited Research"],
    internshipStatus: "completed",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 3: Team Prateeksha & Rohini (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 99.5,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Member of Team 3 and recognized in Tier 3 Team Leaders supervisory corps.",
  },
  {
    id: "stu-032",
    scholarId: "KSF-STU-032",
    fullName: "Parinita Bhushan",
    teamNumber: 3,
    teamName: "Team 3: Team Prateeksha & Rohini",
    teamRole: "Member",
    teamRank: 9,
    academicDiscipline: "Team Member • Team 3",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Executive Briefings", "Slide Defense", "Soft Skills Incubation"],
    internshipStatus: "summer_intern",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 3: Team Prateeksha & Rohini (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 98.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Active scholar in Team 3 inducted via psychometric test and professional interview.",
  },
  {
    id: "stu-033",
    scholarId: "KSF-STU-033",
    fullName: "Navleen Kaur Puri",
    teamNumber: 3,
    teamName: "Team 3: Team Prateeksha & Rohini",
    teamRole: "Member",
    teamRank: 10,
    academicDiscipline: "Team Member • Team 3",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Research Authenticity", "Public Presentation", "Leadership"],
    internshipStatus: "winter_intern",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 3: Team Prateeksha & Rohini (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 99.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Active scholar in Team 3 completing team research report and panel presentation.",
  },

  // ============================================================================
  // TEAM 4: Team Shubhangi (4 Enrolled Scholars: KSF-STU-034 to KSF-STU-037
  //         + 3 Open Allotted Vacancies: KSF-STU-038 to KSF-STU-040)
  // ============================================================================
  {
    id: "stu-034",
    scholarId: "KSF-STU-034",
    fullName: "Shubhangi Singh",
    teamNumber: 3,
    teamName: "Team 3: Team Shubhangi Singh (HSM)",
    teamRole: "HSM",
    teamRank: 1,
    photoUrl: "/images/office-bearers/shubhangi-singh.jpg",
    academicDiscipline: "Dy. Head Superintendent Manager (Dy. HSM) • Team 4",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Supervisory Command", "Research Governance", "Executive Presentation"],
    internshipStatus: "completed",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 4 Command: Team Shubhangi (Dy. Head Superintendent Manager)",
    expensesAndStipendCovered: true,
    attendanceRate: 100.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Deputy Head Superintendent Manager leading Team 4 (Team Shubhangi); awarded the foundation commemorative memento.",
  },
  {
    id: "stu-035",
    scholarId: "KSF-STU-035",
    fullName: "Yashi Singh",
    teamNumber: 4,
    teamName: "Team 4: Team Shubhangi",
    teamRole: "Member",
    teamRank: 2,
    academicDiscipline: "Team Member • Team 4",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Research Report Drafting", "PowerPoint Defense", "Soft Skills"],
    internshipStatus: "summer_intern",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 4: Team Shubhangi (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 98.5,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Active scholar in Team 4 under Shubhangi Singh (Dy. HSM).",
  },
  {
    id: "stu-036",
    scholarId: "KSF-STU-036",
    fullName: "Shrejal Singh",
    teamNumber: 4,
    teamName: "Team 4: Team Shubhangi",
    teamRole: "Member",
    teamRank: 3,
    academicDiscipline: "Team Member • Team 4",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Plagiarism Audit Compliance", "Public Speaking", "Personality Lab"],
    internshipStatus: "completed",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 4: Team Shubhangi (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 99.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: true,
    cohortStatus: "graduated",
    notes: "Active scholar in Team 4 participating in research report and PowerPoint defense.",
  },
  {
    id: "stu-037",
    scholarId: "KSF-STU-037",
    fullName: "Vaibhavi Kushwaha",
    teamNumber: 4,
    teamName: "Team 4: Team Shubhangi",
    teamRole: "Member",
    teamRank: 4,
    academicDiscipline: "Team Member • Team 4",
    institution: "KSF (Student Welfare) Wing — Prayagraj",
    cohortYear: 2026,
    softSkillsTrack: ["Executive Communication", "Analytical Synthesis", "Panel Presentation"],
    internshipStatus: "winter_intern",
    internshipTerm: "2026-27 Summer & Winter Internship Cohort",
    internshipPlacement: "Team 4: Team Shubhangi (Research & Presentation Cell)",
    expensesAndStipendCovered: true,
    attendanceRate: 98.5,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Active scholar in Team 4 selected via psychometric test and professional interview.",
  },
  {
    id: "stu-038",
    scholarId: "KSF-STU-038",
    fullName: "Open Allotted Slot — Vacancy 01",
    teamNumber: 4,
    teamName: "Team 4: Team Shubhangi",
    teamRole: "Vacancy",
    teamRank: 5,
    isVacant: true,
    academicDiscipline: "Allotted Scholarship Seat #38 (Open Vacancy)",
    institution: "KSF (Student Welfare) Wing — 2026-27 Session",
    cohortYear: 2026,
    softSkillsTrack: ["Psychometric Test Pending", "Panel Interview Selection"],
    internshipStatus: "upcoming",
    internshipTerm: "2026-27 Allotted Vacancy Slot (01 of 03)",
    internshipPlacement: "Open for Psychometric Test & Professional Interview Induction",
    expensesAndStipendCovered: true,
    attendanceRate: 100.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Official 2026-27 Vacancy Slot 01 of 03 (Current Strength: 37 | Allotted Strength: 40 | Vacancy: 03).",
  },
  {
    id: "stu-039",
    scholarId: "KSF-STU-039",
    fullName: "Open Allotted Slot — Vacancy 02",
    teamNumber: 4,
    teamName: "Team 4: Team Shubhangi",
    teamRole: "Vacancy",
    teamRank: 6,
    isVacant: true,
    academicDiscipline: "Allotted Scholarship Seat #39 (Open Vacancy)",
    institution: "KSF (Student Welfare) Wing — 2026-27 Session",
    cohortYear: 2026,
    softSkillsTrack: ["Psychometric Test Pending", "Panel Interview Selection"],
    internshipStatus: "upcoming",
    internshipTerm: "2026-27 Allotted Vacancy Slot (02 of 03)",
    internshipPlacement: "Open for Psychometric Test & Professional Interview Induction",
    expensesAndStipendCovered: true,
    attendanceRate: 100.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Official 2026-27 Vacancy Slot 02 of 03 (Current Strength: 37 | Allotted Strength: 40 | Vacancy: 03).",
  },
  {
    id: "stu-040",
    scholarId: "KSF-STU-040",
    fullName: "Open Allotted Slot — Vacancy 03",
    teamNumber: 4,
    teamName: "Team 4: Team Shubhangi",
    teamRole: "Vacancy",
    teamRank: 7,
    isVacant: true,
    academicDiscipline: "Allotted Scholarship Seat #40 (Open Vacancy)",
    institution: "KSF (Student Welfare) Wing — 2026-27 Session",
    cohortYear: 2026,
    softSkillsTrack: ["Psychometric Test Pending", "Panel Interview Selection"],
    internshipStatus: "upcoming",
    internshipTerm: "2026-27 Allotted Vacancy Slot (03 of 03)",
    internshipPlacement: "Open for Psychometric Test & Professional Interview Induction",
    expensesAndStipendCovered: true,
    attendanceRate: 100.0,
    emergencyContactPhone: "+91 96709 70750",
    isGraduated: false,
    cohortStatus: "active",
    notes: "Official 2026-27 Vacancy Slot 03 of 03 (Current Strength: 37 | Allotted Strength: 40 | Vacancy: 03).",
  },
];

export const RESCUED_DOGS_ROSTER: RescuedDog[] = [
  {
    id: "dog-001",
    tagNumber: "KSF-CAN-001",
    name: "Bujo",
    breedMix: "Desi Hound Mix (Piebald Tan & White)",
    estimatedAge: "7 Months",
    gender: "Male",
    rescueLocation: "Allahpur Overbridge Corridor, Prayagraj",
    rescueDate: "2024-03-12",
    zoneIdentifier: "Zone Alpha - Critical Care & Quarantine",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-04-10",
    boosterDueDate: "2025-04-10",
    isSterilized: true,
    dietaryNeeds: "Junior high-protein kibble, boiled egg mash, whole milk curd",
    medicalNotes: "Part of the 4-sibling Allahpur litter with Jujo, Khujo, and Tujo. Photographed cuddling peacefully with Jujo. Dewormed and vaccinated.",
    photoUrl: "/images/dogs/bujo.jpg",
  },
  {
    id: "dog-002",
    tagNumber: "KSF-CAN-002",
    name: "Jujo",
    breedMix: "Indian Pariah Dog (Golden Tan with White Blaze)",
    estimatedAge: "7 Months",
    gender: "Male",
    rescueLocation: "Allahpur Overbridge Corridor, Prayagraj",
    rescueDate: "2024-03-12",
    zoneIdentifier: "Zone Alpha - Critical Care & Quarantine",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-04-10",
    boosterDueDate: "2025-04-10",
    isSterilized: true,
    dietaryNeeds: "Steamed chicken, egg yolk, calcium bone-meal supplement",
    medicalNotes: "Inseparable brother to Bujo. High sensory curiosity, gentle pack bonding, and excellent vitality.",
    photoUrl: "/images/dogs/jujo.jpg",
  },
  {
    id: "dog-003",
    tagNumber: "KSF-CAN-003",
    name: "Khujo",
    breedMix: "Indian Pariah Dog (Dark Charcoal Brindle)",
    estimatedAge: "7 Months",
    gender: "Male",
    rescueLocation: "Allahpur Overbridge Corridor, Prayagraj",
    rescueDate: "2024-03-12",
    zoneIdentifier: "Zone Alpha - Critical Care & Quarantine",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-04-10",
    boosterDueDate: "2025-04-10",
    isSterilized: true,
    dietaryNeeds: "Minced poultry mash, turmeric rice, omega-3 fish oil",
    medicalNotes: "Third Allahpur sibling. Photographed resting curled up peacefully on sanctuary marble floors. 100% skin recovery.",
    photoUrl: "/images/dogs/khujo.jpg",
  },
  {
    id: "dog-004",
    tagNumber: "KSF-CAN-004",
    name: "Tujo",
    breedMix: "Desi Pariah Mix (Mottled Brindle with White Dorsal Star)",
    estimatedAge: "7 Months",
    gender: "Male",
    rescueLocation: "Allahpur Overbridge Corridor, Prayagraj",
    rescueDate: "2024-03-12",
    zoneIdentifier: "Zone Alpha - Critical Care & Quarantine",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-04-10",
    boosterDueDate: "2025-04-10",
    isSterilized: true,
    dietaryNeeds: "Puppy starter mash, boiled liver broth, probiotic curd",
    medicalNotes: "Fourth Allahpur sibling. Distinctive white dorsal marking and white-tipped tail. Highly playful and athletic explorer.",
    photoUrl: "/images/dogs/tujo.jpg",
  },
  {
    id: "dog-005",
    tagNumber: "KSF-CAN-005",
    name: "Safedi",
    breedMix: "Indian Pariah Dog (Ivory Cream Coat)",
    estimatedAge: "5 Years",
    gender: "Female",
    rescueLocation: "Daraganj Riverbank Corridor, Prayagraj",
    rescueDate: "2021-11-03",
    zoneIdentifier: "Zone Gamma - Senior & Palliative Run",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-02-15",
    boosterDueDate: "2025-02-15",
    isSterilized: true,
    dietaryNeeds: "Hypoallergenic chicken and pumpkin mash, glucosamine joint chew",
    medicalNotes: "Beloved matriarch canine with pure ivory fur. Enjoys peaceful domestic life resting on bedroom master suites.",
    photoUrl: "/images/dogs/safedi.jpg",
  },
  {
    id: "dog-006",
    tagNumber: "KSF-CAN-006",
    name: "Branto",
    breedMix: "Indian Pariah Cross (Tiger-Striped Brindle)",
    estimatedAge: "4 Years",
    gender: "Male",
    rescueLocation: "Naini Industrial Area Corridor, Prayagraj",
    rescueDate: "2022-05-18",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-01-20",
    boosterDueDate: "2025-01-20",
    isSterilized: true,
    dietaryNeeds: "High-protein beef/poultry broth, rice mash, mineral bone meal",
    medicalNotes: "Heroic survivor of severe necrotic ear pinna trauma. Underwent surgical debridement and antiseptic dressing at Vet N Pet Clinic under Dr. V. K. Singh. Fully healed with dignified resilience.",
    photoUrl: "/images/dogs/branto.jpg",
  },
  {
    id: "dog-007",
    tagNumber: "KSF-CAN-007",
    name: "Mario",
    breedMix: "Desi Hound Cross (Bat-Eared Tan & Brindle with White Blaze)",
    estimatedAge: "2 Years",
    gender: "Male",
    rescueLocation: "Prayagraj Junction Railway Yard",
    rescueDate: "2023-08-22",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-05-12",
    boosterDueDate: "2025-05-12",
    isSterilized: true,
    dietaryNeeds: "High-energy poultry & carrot mash, sunflower seed oil",
    medicalNotes: "Alert, expressive canine with distinctive erect ears and white facial blaze. Treated for acute dermatitis, now fully restored.",
    photoUrl: "/images/dogs/mario.jpg",
  },
  {
    id: "dog-008",
    tagNumber: "KSF-CAN-008",
    name: "Victor",
    breedMix: "Desi Pariah Dog (Tan & White)",
    estimatedAge: "6 Months",
    gender: "Male",
    rescueLocation: "Civil Lines MG Marg Highway, Prayagraj",
    rescueDate: "2024-02-05",
    zoneIdentifier: "Zone Alpha - Critical Care & Quarantine",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-03-01",
    boosterDueDate: "2025-03-01",
    isSterilized: true,
    dietaryNeeds: "Nutrient-rich junior kibble, shredded boiled chicken, multivitamin paste",
    medicalNotes: "Rescued from heavy highway traffic. Completed primary immunization and pediatric veterinary checkup at Vet N Pet Clinic in handler arms.",
    photoUrl: "/images/dogs/victor.jpg",
  },
  {
    id: "dog-009",
    tagNumber: "KSF-CAN-009",
    name: "Casper",
    breedMix: "Indian Pariah Dog (Gentle Golden Tan)",
    estimatedAge: "3 Years",
    gender: "Male",
    rescueLocation: "Tilak Nagar Allahpur Sanctuary Outpost, Prayagraj",
    rescueDate: "2022-09-14",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-06-18",
    boosterDueDate: "2025-06-18",
    isSterilized: true,
    dietaryNeeds: "Boiled rice with shredded chicken, whole egg, digestive enzymes",
    medicalNotes: "Gentle pack diplomat; photographed eating lovingly from coordinator hand. Zero aggression, highly responsive to voice cues.",
    photoUrl: "/images/dogs/casper.jpg",
  },
  {
    id: "dog-010",
    tagNumber: "KSF-CAN-010",
    name: "Leo",
    breedMix: "Desi Mastiff Cross (Sturdy Tan)",
    estimatedAge: "3 Years",
    gender: "Male",
    rescueLocation: "Sohbatiabagh Junction Corridor, Prayagraj",
    rescueDate: "2023-04-10",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-04-25",
    boosterDueDate: "2025-04-25",
    isSterilized: true,
    dietaryNeeds: "Nutrient-dense protein stew, oats, bone broth, calcium supplement",
    medicalNotes: "Named in tribute to the foundation roaring lion crest. Rescued with acute dehydration; stabilized with intravenous fluid therapy in clinic.",
    photoUrl: "/images/dogs/leo.jpg",
  },
  {
    id: "dog-011",
    tagNumber: "KSF-CAN-011",
    name: "Chotu",
    breedMix: "Desi Pariah Pup (Tiny Dark Brindle Neonate)",
    estimatedAge: "3 Months",
    gender: "Male",
    rescueLocation: "Allahpur Drainage Culvert, Prayagraj",
    rescueDate: "2024-05-02",
    zoneIdentifier: "Zone Alpha - Critical Care & Quarantine",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-05-20",
    boosterDueDate: "2025-05-20",
    isSterilized: false,
    dietaryNeeds: "Puppy formula milk replacer, soft chicken puree, electrolyte water",
    medicalNotes: "Abandoned neonate found with deep cervical laceration. Sutured, medicated with precision syringe, and nursed back to thriving health.",
    photoUrl: "/images/dogs/chotu.jpg",
  },
  {
    id: "dog-012",
    tagNumber: "KSF-CAN-012",
    name: "Bhavani",
    breedMix: "Indian Pariah Dog (Tan with Bat Ears & White Snout Blaze)",
    estimatedAge: "4 Years",
    gender: "Female",
    rescueLocation: "Mumfordganj University Road, Prayagraj",
    rescueDate: "2022-03-10",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-03-15",
    boosterDueDate: "2025-03-15",
    isSterilized: true,
    dietaryNeeds: "Hypoallergenic chicken and pumpkin mash, probiotic curd",
    medicalNotes: "Companion pariah photographed resting alertly on sanctuary bedding. Excellent sensory responsiveness, gentle pack bonding, fully vaccinated.",
    photoUrl: "/images/dogs/roster/dog-012-bhavani.jpg",
  },
  {
    id: "dog-013",
    tagNumber: "KSF-CAN-013",
    name: "Deva",
    breedMix: "Desi Hound Cross (Deep Charcoal Brindle)",
    estimatedAge: "5 Years",
    gender: "Male",
    rescueLocation: "Katra Market Extension, Prayagraj",
    rescueDate: "2021-08-04",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-07-20",
    boosterDueDate: "2025-07-20",
    isSterilized: true,
    dietaryNeeds: "Balanced cooked poultry mash with carrots and multivitamin powder",
    medicalNotes: "Sanctuary pack elder photographed resting near vehicle approach. Calm pack anchor, protective disposition, annual booster up-to-date.",
    photoUrl: "/images/dogs/roster/dog-013-deva.jpg",
  },
  {
    id: "dog-014",
    tagNumber: "KSF-CAN-014",
    name: "Nila",
    breedMix: "Indian Pariah Dog (Mottled Tiger Brindle with White Foreleg Socks)",
    estimatedAge: "2 Years",
    gender: "Female",
    rescueLocation: "Sangam Ghat Pilgrimage Area, Prayagraj",
    rescueDate: "2023-01-25",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-06-12",
    boosterDueDate: "2025-06-12",
    isSterilized: true,
    dietaryNeeds: "High protein recovery formula, boiled egg white, calcium supplement",
    medicalNotes: "Courtyard pack resident photographed receiving meal rations. Agile, energetic social play with sibling canines, fully sterilized.",
    photoUrl: "/images/dogs/roster/dog-014-nila.jpg",
  },
  {
    id: "dog-015",
    tagNumber: "KSF-CAN-015",
    name: "Rudra",
    breedMix: "Indian Pariah Dog (Jet Obsidian Black Coat)",
    estimatedAge: "4 Years",
    gender: "Male",
    rescueLocation: "Phaphamau Bridge Northern Bank, Prayagraj",
    rescueDate: "2022-10-11",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-04-18",
    boosterDueDate: "2025-04-18",
    isSterilized: true,
    dietaryNeeds: "Cooked poultry and turmeric rice with vegetable purees",
    medicalNotes: "Striking midnight-black pariah photographed carrying treat biscuit in courtyard pack. High agility, alert temperament, 100% vaccinated.",
    photoUrl: "/images/dogs/roster/dog-015-rudra.jpg",
  },
  {
    id: "dog-016",
    tagNumber: "KSF-CAN-016",
    name: "Shanti",
    breedMix: "Indian Pariah Dog (Fawn Tan Pariah)",
    estimatedAge: "6 Years",
    gender: "Female",
    rescueLocation: "Tagore Town Residential Colony, Prayagraj",
    rescueDate: "2021-02-18",
    zoneIdentifier: "Zone Gamma - Senior & Palliative Run",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-01-30",
    boosterDueDate: "2025-01-30",
    isSterilized: true,
    dietaryNeeds: "Soft pureed chicken with sweet potato and joint support formula",
    medicalNotes: "Gentle courtyard canine photographed relaxing near sanctuary courtyard parking. Calm, friendly disposition during student welfare visits.",
    photoUrl: "/images/dogs/roster/dog-016-shanti.jpg",
  },
  {
    id: "dog-017",
    tagNumber: "KSF-CAN-017",
    name: "Karna",
    breedMix: "Desi Pariah Pup (Tiger Brindle Juvenile)",
    estimatedAge: "3 Years",
    gender: "Male",
    rescueLocation: "Chatham Lines Military Gate, Prayagraj",
    rescueDate: "2023-03-05",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-05-08",
    boosterDueDate: "2025-05-08",
    isSterilized: true,
    dietaryNeeds: "High calorie poultry stew, boiled liver treats, multivitamin syrup",
    medicalNotes: "Photographed during community kibble mealtime. Excellent nutritional recovery, dewormed, vaccinated, high vitality.",
    photoUrl: "/images/dogs/roster/dog-017-karna.jpg",
  },
  {
    id: "dog-018",
    tagNumber: "KSF-CAN-018",
    name: "Maya",
    breedMix: "Desi Pariah Pup (Mottled Brindle with White Chest Star)",
    estimatedAge: "2 Years",
    gender: "Female",
    rescueLocation: "Bairhana Vegetable Market Corridor, Prayagraj",
    rescueDate: "2023-09-12",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-08-14",
    boosterDueDate: "2025-08-14",
    isSterilized: true,
    dietaryNeeds: "Standard balanced chicken mash with crushed carrots and curd",
    medicalNotes: "Nursery pack pup enjoying daily nutritional ration. Alert, socialized, high playtime vitality, fully vaccinated.",
    photoUrl: "/images/dogs/roster/dog-018-maya.jpg",
  },
  {
    id: "dog-019",
    tagNumber: "KSF-CAN-019",
    name: "Surya",
    breedMix: "Indian Pariah Dog (Warm Golden Fawn)",
    estimatedAge: "5 Years",
    gender: "Male",
    rescueLocation: "Rajapur Industrial Corridor, Prayagraj",
    rescueDate: "2021-12-01",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-02-10",
    boosterDueDate: "2025-02-10",
    isSterilized: true,
    dietaryNeeds: "Steamed poultry, turmeric broth, brown rice with green beans",
    medicalNotes: "Sanctuary gatekeeper photographed greeting caregivers at Tilak Nagar gate. Gentle, affectionate, vocal greeter.",
    photoUrl: "/images/dogs/roster/dog-019-surya.jpg",
  },
  {
    id: "dog-020",
    tagNumber: "KSF-CAN-020",
    name: "Anbu",
    breedMix: "Desi Pariah Cross (Dark Chestnut Brindle)",
    estimatedAge: "3 Years",
    gender: "Male",
    rescueLocation: "Govindpur Canal Road, Prayagraj",
    rescueDate: "2022-08-20",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-07-04",
    boosterDueDate: "2025-07-04",
    isSterilized: true,
    dietaryNeeds: "Hypoallergenic poultry recipe, digestive enzymes, omega fish oil",
    medicalNotes: "Gate cohort member photographed side-by-side with Surya. Attentive guardian, fully sterilized and vaccinated.",
    photoUrl: "/images/dogs/roster/dog-020-anbu.jpg",
  },
  {
    id: "dog-021",
    tagNumber: "KSF-CAN-021",
    name: "Kalyani",
    breedMix: "Desi Pariah Pup (Playful Brindle with White Forepaws)",
    estimatedAge: "4 Years",
    gender: "Female",
    rescueLocation: "Lukerganj Railway Colony, Prayagraj",
    rescueDate: "2022-04-14",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-03-22",
    boosterDueDate: "2025-03-22",
    isSterilized: true,
    dietaryNeeds: "Balanced poultry mash with pureed spinach and calcium carbonate",
    medicalNotes: "Photographed exploring examination table during pediatric checkup. Full recovery from early nutritional deficit.",
    photoUrl: "/images/dogs/roster/dog-021-kalyani.jpg",
  },
  {
    id: "dog-022",
    tagNumber: "KSF-CAN-022",
    name: "Rishi",
    breedMix: "Desi Pariah Pup (Tan & White Nursery Explorer)",
    estimatedAge: "2 Years",
    gender: "Male",
    rescueLocation: "Kareli Housing Sector, Prayagraj",
    rescueDate: "2023-07-03",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-06-28",
    boosterDueDate: "2025-06-28",
    isSterilized: true,
    dietaryNeeds: "High protein poultry formula, boiled egg, probiotic yogurt",
    medicalNotes: "Playful juvenile photographed roaming the inner courtyard gate. Vaccinated, dewormed, integrated into junior pack.",
    photoUrl: "/images/dogs/roster/dog-022-rishi.jpg",
  },
  {
    id: "dog-023",
    tagNumber: "KSF-CAN-023",
    name: "Meera",
    breedMix: "Desi Pariah Pup (Piebald Tan & White)",
    estimatedAge: "3 Years",
    gender: "Female",
    rescueLocation: "Civil Lines High Court Corridor, Prayagraj",
    rescueDate: "2022-11-29",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-05-30",
    boosterDueDate: "2025-05-30",
    isSterilized: true,
    dietaryNeeds: "Cooked poultry, pumpkin mash, multivitamin mineral powder",
    medicalNotes: "Photographed receiving pediatric treat ration directly from Dr. V. K. Singh. Trusting, responsive, thriving health.",
    photoUrl: "/images/dogs/roster/dog-023-meera.jpg",
  },
  {
    id: "dog-024",
    tagNumber: "KSF-CAN-024",
    name: "Velan",
    breedMix: "Indian Pariah Dog (Lean Golden Fawn with Upright Tail)",
    estimatedAge: "4 Years",
    gender: "Male",
    rescueLocation: "Jhunsi GT Road Highway, Prayagraj",
    rescueDate: "2022-01-17",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-02-04",
    boosterDueDate: "2025-02-04",
    isSterilized: true,
    dietaryNeeds: "Minced poultry stew, whole eggs, turmeric, calcium bone meal",
    medicalNotes: "High-stamina sanctuary pack hound documented during communal courtyard mealtime. Robust cardiovascular health and agility.",
    photoUrl: "/images/dogs/roster/dog-024-velan.jpg",
  },
  {
    id: "dog-025",
    tagNumber: "KSF-CAN-025",
    name: "Amala",
    breedMix: "Indian Pariah Dog (Tan with White Dorsal Saddle Mark)",
    estimatedAge: "5 Years",
    gender: "Female",
    rescueLocation: "Alopibagh Temple Precincts, Prayagraj",
    rescueDate: "2021-05-19",
    zoneIdentifier: "Zone Gamma - Senior & Palliative Run",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-04-01",
    boosterDueDate: "2025-04-01",
    isSterilized: true,
    dietaryNeeds: "Soft boiled chicken, rice porridge, senior vitality supplements",
    medicalNotes: "Captured stretching comfortably during noon yard exercise. Excellent spinal mobility, peaceful temperament, companion to Safedi.",
    photoUrl: "/images/dogs/roster/dog-025-amala.jpg",
  },
  {
    id: "dog-026",
    tagNumber: "KSF-CAN-026",
    name: "Sundar",
    breedMix: "Indian Pariah Dog (Pale Cream & Fawn with Sickle Tail)",
    estimatedAge: "3 Years",
    gender: "Male",
    rescueLocation: "Kydganj Riverbank Slums, Prayagraj",
    rescueDate: "2023-02-11",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-03-08",
    boosterDueDate: "2025-03-08",
    isSterilized: true,
    dietaryNeeds: "Standard balanced poultry mash with grated carrots and curd",
    medicalNotes: "Gentle cream-colored pack member documented at feeding station. Cooperative feeder, high sociability, fully vaccinated.",
    photoUrl: "/images/dogs/roster/dog-026-sundar.jpg",
  },
  {
    id: "dog-027",
    tagNumber: "KSF-CAN-027",
    name: "Geetha",
    breedMix: "Desi Hound Cross (Deep Charcoal Tiger Brindle)",
    estimatedAge: "2 Years",
    gender: "Female",
    rescueLocation: "Georgetown Residential Sector, Prayagraj",
    rescueDate: "2023-10-05",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-08-01",
    boosterDueDate: "2025-08-01",
    isSterilized: true,
    dietaryNeeds: "High protein poultry formula, liver broth, omega-3 oil",
    medicalNotes: "Senior sanctuary pack matriarch resting near verandah seating. Mild dental care managed with softened diet.",
    photoUrl: "/images/dogs/roster/dog-027-geetha.jpg",
  },
  {
    id: "dog-028",
    tagNumber: "KSF-CAN-028",
    name: "Mani",
    breedMix: "Desi Pariah Pup (Sleek Obsidian Black)",
    estimatedAge: "4 Years",
    gender: "Male",
    rescueLocation: "Allahabad University Science Faculty Perimeter, Prayagraj",
    rescueDate: "2022-06-22",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-06-15",
    boosterDueDate: "2025-06-15",
    isSterilized: true,
    dietaryNeeds: "Nutrient-dense chicken stew, brown rice, whole eggs",
    medicalNotes: "Junior rescue pup documented investigating sanctuary supply room. Dewormed, vaccinated, fully playful.",
    photoUrl: "/images/dogs/roster/dog-028-mani.jpg",
  },
  {
    id: "dog-029",
    tagNumber: "KSF-CAN-029",
    name: "Thangam",
    breedMix: "Indian Pariah Dog (Warm Golden Fawn with White-Tipped Tail)",
    estimatedAge: "2 Years",
    gender: "Female",
    rescueLocation: "Dhoomanganj Crossing, Prayagraj",
    rescueDate: "2023-06-14",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-08-30",
    boosterDueDate: "2025-08-30",
    isSterilized: true,
    dietaryNeeds: "High calorie recovery formula, liver treats, eggs",
    medicalNotes: "Captured greeting caregivers during morning breakfast rounds. Extremely affectionate with student scholars and visitors.",
    photoUrl: "/images/dogs/roster/dog-029-thangam.jpg",
  },
  {
    id: "dog-030",
    tagNumber: "KSF-CAN-030",
    name: "Dhruva",
    breedMix: "Desi Mastiff Cross (Heavy-Set Tiger Brindle)",
    estimatedAge: "6 Years",
    gender: "Male",
    rescueLocation: "Naini Industrial Zone Phase 2, Prayagraj",
    rescueDate: "2021-06-19",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-02-22",
    boosterDueDate: "2025-02-22",
    isSterilized: true,
    dietaryNeeds: "Nutrient dense meat stew, calcium supplements, oats",
    medicalNotes: "Large-framed pack sentinel documented at communal platter. Calm protector demeanor, fully sterilized.",
    photoUrl: "/images/dogs/roster/dog-030-dhruva.jpg",
  },
  {
    id: "dog-031",
    tagNumber: "KSF-CAN-031",
    name: "Vasantha",
    breedMix: "Indian Pariah Dog (Slender Fawn Pariah)",
    estimatedAge: "4 Years",
    gender: "Female",
    rescueLocation: "Preetam Nagar Rural Outskirts, Prayagraj",
    rescueDate: "2022-07-08",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-06-18",
    boosterDueDate: "2025-06-18",
    isSterilized: true,
    dietaryNeeds: "Steamed chicken, curd, brown rice, multivitamins",
    medicalNotes: "Graceful courtyard resident documented in pack exercise footage. Agile, healthy coat, excellent appetite.",
    photoUrl: "/images/dogs/roster/dog-031-vasantha.jpg",
  },
  {
    id: "dog-032",
    tagNumber: "KSF-CAN-032",
    name: "Chellappa",
    breedMix: "Indian Pariah Dog (Senior Patriarch, Silver-Muzzled Fawn)",
    estimatedAge: "10 Years",
    gender: "Male",
    rescueLocation: "Cantonment Grounds Perimeter, Prayagraj",
    rescueDate: "2019-08-11",
    zoneIdentifier: "Zone Gamma - Senior & Palliative Run",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-01-10",
    boosterDueDate: "2025-01-10",
    isSterilized: true,
    dietaryNeeds: "Warm broth soaked rice, pureed chicken, senior vitality paste",
    medicalNotes: "Oldest sanctuary patriarch (10 years) photographed during geriatric parasite check and ear inspection. Revered elder.",
    photoUrl: "/images/dogs/roster/dog-032-chellappa.jpg",
  },
  {
    id: "dog-033",
    tagNumber: "KSF-CAN-033",
    name: "Pari",
    breedMix: "Indian Pariah Dog (Honey Tan with Curled Plume Tail)",
    estimatedAge: "3 Years",
    gender: "Male",
    rescueLocation: "Sohbatiabagh Junction, Prayagraj",
    rescueDate: "2023-05-01",
    zoneIdentifier: "Zone Beta - Main Pack Sanctuary",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-09-05",
    boosterDueDate: "2025-09-05",
    isSterilized: true,
    dietaryNeeds: "Standard balanced poultry mash with grated vegetables",
    medicalNotes: "Photographed during courtyard pack socialization. 100% wound healing, joyful tail-wagging temperament.",
    photoUrl: "/images/dogs/roster/dog-033-pari.jpg",
  },
  {
    id: "dog-034",
    tagNumber: "KSF-CAN-034",
    name: "Kamala",
    breedMix: "Desi Pariah Juvenile (Tan with Melanistic Mask)",
    estimatedAge: "1 Year",
    gender: "Female",
    rescueLocation: "Tilak Nagar Allahpur Sanctuary Outpost, Prayagraj",
    rescueDate: "2024-01-15",
    zoneIdentifier: "Zone Alpha - Critical Care & Quarantine",
    isVaccinatedRabies: true,
    rabiesVaccinationDate: "2024-02-01",
    boosterDueDate: "2025-02-01",
    isSterilized: true,
    dietaryNeeds: "Junior nutrient formula, boiled chicken livers, whole milk curd",
    medicalNotes: "Photographed enjoying Drools puppy kibble dish. Thriving junior intake, completed primary vaccinations.",
    photoUrl: "/images/dogs/roster/dog-034-kamala.jpg",
  }
];

export const FOUNDATION_EVENTS: FoundationEvent[] = [
  // 1. LANDMARK CONCLUDED EVENT 1: 1st Summer Internship Program (July 2025)
  {
    id: "evt-sip-01",
    slug: "1st-summer-internship-program-july-2025",
    title: "1st Summer Internship Program (July 2025)",
    category: "personality_workshop",
    status: "concluded",
    edition: "1st Summer Edition",
    monthYear: "July 2025",
    scheduledAt: "2025-07-15T10:00:00+05:30",
    location: "Institutional Auditorium, Kiran Singh Foundation HQ, Prayagraj",
    description:
      "The historic inaugural Summer Internship Program launched under the KSF (Student Welfare) Wing at the Prayagraj headquarters. Scholars chosen through rigorous psychometric testing and structured panel interviews embarked on foundational personality incubation, executive speech formulation, leadership ethics, and collaborative field research, culminating in the first formal trophy, certificate, and stipend awards.",
    capacity: 80,
    isPublished: true,
    whatsappRsvpLink: "https://wa.me/919670970750?text=Inquiry%20regarding%201st%20Summer%20Internship%20Program",
    certificateType: "Official Certificate of Participation & Academic Merit",
    stipendDistributed: true,
    syllabusCovered: [
      "Psychometric profiling & personalized personality development roadmap",
      "Executive speech formulation, vocal projection, and podium delivery",
      "Team dynamics, collaborative research structuring, and peer review",
      "Foundations of ethical community welfare & social governance",
    ],
    highlights: [
      "Inaugural psychometric screening and expert panel interviews organized by the 3 core trustees.",
      "Formation of multi-disciplinary student research cohorts for soft-skills development.",
      "Scholars addressed the foundation podium in structured public debate exercises.",
      "First closing ceremony awarding official Certificates of Merit, Trophies, and Stipends to scholars.",
    ],
    keyAttendees: [
      "Colonel Prasoon Singh, SM (Commanding Officer & Guest Evaluator)",
      "Shri Anil Kumar Singh (President, Kiran Singh Foundation)",
      "Shri Anuj Kumar Singh (Secretary, Kiran Singh Foundation)",
      "Shri Nagendra Singh (President, Matra Sneh Foundation)",
      "Shri Indrasen Singh (Trustee / Evaluator)",
      "Unnaati Roy (Head Superintendent Manager)",
      "Shiksha Jaiswal (Dy. Head Superintendent Manager)",
    ],
    researchThemes: [
      "Foundations of Civic Leadership & Public Communication",
      "Socio-Economic Development Strategies for Uttar Pradesh",
      "Ethics in Social Welfare and Grassroots Governance",
    ],
    galleryImages: [
      {
        url: "/images/events/summer-2025/trophy-presentation-unnaati-roy.jpg",
        caption: "Unnaati Roy (HSM) receiving the inaugural excellence trophy in front of the official foundation banner",
        officerName: "Unnaati Roy",
        roleBadge: "Head Superintendent Manager",
      },
      {
        url: "/images/events/summer-2025/certificate-presentation-shiksha-jaiswal.jpg",
        caption: "Shiksha Jaiswal receiving the Certificate of Internship before the high table with Col. Prasoon Singh & dignitaries",
        officerName: "Shiksha Jaiswal",
        roleBadge: "Dy. Head Superintendent Manager",
      },
      {
        url: "/images/events/summer-2025/lounge-mentorship-counseling-01.jpg",
        caption: "Scholars undergoing intimate soft-skills incubation and public speech coaching with senior mentors in the executive lounge",
        roleBadge: "Personality Lab",
      },
      {
        url: "/images/events/summer-2025/lounge-mentorship-counseling-02.jpg",
        caption: "In-depth dialogue on leadership ethics and social impact during the lounge breakout session",
        roleBadge: "Mentorship Session",
      },
    ],
  },

  // 2. LANDMARK CONCLUDED EVENT 2: Winter Internship Program (January 2026)
  {
    id: "evt-wip-01",
    slug: "winter-internship-program-january-2026",
    title: "Winter Internship Program (January 2026)",
    category: "personality_workshop",
    status: "concluded",
    edition: "Winter Session (16 Aug 2025 – 10 Jan 2026)",
    monthYear: "January 2026",
    scheduledAt: "2026-01-10T10:00:00+05:30",
    location: "Late Kiran Singh Memorial Auditorium, Prayagraj",
    description:
      "The landmark Winter Internship Program spanning an exhaustive five-month cycle from 16th August 2025 to 10th January 2026. Scholars defended analytical papers and slide decks before a distinguished panel led by Chief Guest Dr. D. C. Shukla (ADJ. Ghaziabad), Secretary Shri Anuj Kumar Singh, and Commanding Officer Col. Prasoon Singh, SM. Culminated in the conferral of framed Letters of Appreciation, distinction certificates, mementos, and stipends.",
    capacity: 90,
    isPublished: true,
    whatsappRsvpLink: "https://wa.me/919670970750?text=Inquiry%20regarding%20Winter%20Internship%20Program",
    certificateType: "Winter Internship Certificate of Distinction (16 Aug 2025 – 10 Jan 2026)",
    stipendDistributed: true,
    syllabusCovered: [
      "Constitutional values, civic responsibility, and fundamental rights synthesis",
      "Structured slide deck design and executive PowerPoint presentations",
      "Defending analytical research papers before judicial and administrative scrutiny",
      "Stress mitigation, professional negotiation, and boardroom etiquette",
    ],
    highlights: [
      "Formal address by Chief Guest Dr. D. C. Shukla (ADJ. Ghaziabad) on judicial ethics and public accountability.",
      "Presentation of framed Letters of Appreciation authored by Col. Prasoon Singh, SM (Commanding Officer).",
      "Introduction of mandatory Plagiarism Reports for team research submissions.",
      "Awarding of the Winter Foundation Trophy, individual memento plaques, and financial stipends.",
    ],
    keyAttendees: [
      "Dr. D. C. Shukla (ADJ. Ghaziabad & Chief Guest)",
      "Shri Anuj Kumar Singh (Secretary, Kiran Singh Foundation)",
      "Col. Prasoon Singh, SM (Commanding Officer, Author of Commendations)",
      "Shri Anil Kumar Singh (President, Kiran Singh Foundation)",
      "Shri Manoj Singh (MD, JP Enterprises)",
      "Shri Nagendra Singh (President, Matra Sneh Foundation)",
      "Shri Indrasen Singh (Trustee / Evaluator)",
    ],
    researchThemes: [
      "Constitutional Principles & Civic Responsibilities (Constitution Day Special)",
      "Analytical Structuring of Social Welfare Reports & Legal Literacy",
      "Overcoming Public Speaking Anxiety through Behavioral Framing",
    ],
    galleryImages: [
      {
        url: "/images/events/winter-2026/group-trophy-presentation.jpg",
        caption: "5-Scholar cohort jointly holding the Winter Foundation Trophy with Chief Guest Dr. D. C. Shukla and Secretary Shri Anuj Kumar Singh",
        officerName: "Winter Cohort",
        roleBadge: "Team Excellence",
      },
      {
        url: "/images/events/winter-2026/podium-address-anuj-singh.jpg",
        caption: "Shri Anuj Kumar Singh (Foundation Secretary) delivering the keynote address at the convocation podium",
        officerName: "Shri Anuj Kumar Singh",
        roleBadge: "Secretary, KSF",
      },
      {
        url: "/images/events/winter-2026/chief-guest-dr-dc-shukla-address.jpg",
        caption: "Dr. D. C. Shukla (ADJ. Ghaziabad) addressing the gathering on civic jurisprudence and academic diligence",
        officerName: "Dr. D. C. Shukla",
        roleBadge: "ADJ. Ghaziabad / Chief Guest",
      },
      {
        url: "/images/events/winter-2026/framed-letter-varnika-singh.jpg",
        caption: "Secretary Shri Anuj Kumar Singh presenting framed Letter of Appreciation from Col. Prasoon Singh, SM to Varnika Singh",
        officerName: "Varnika Singh",
        roleBadge: "Team Leader",
      },
      {
        url: "/images/events/winter-2026/framed-letter-vanya-singh.jpg",
        caption: "Conferral of framed Letter of Appreciation and Internship Certificate to Vanya Singh",
        officerName: "Vanya Singh",
        roleBadge: "Scholar",
      },
      {
        url: "/images/events/winter-2026/certificate-presentation-yashaswa-singh.jpg",
        caption: "Awarding the Certificate of Internship (16 Aug 2025 - 10 Jan 2026) to Yashaswa Singh before the high table",
        officerName: "Yashaswa Singh",
        roleBadge: "Scholar",
      },
      {
        url: "/images/events/winter-2026/memento-presentation-luvleen-kaur.jpg",
        caption: "Luvleen Kaur receiving the Kiran Singh Foundation wooden memento plaque",
        officerName: "Luvleen Kaur",
        roleBadge: "Scholar",
      },
      {
        url: "/images/events/winter-2026/letter-appreciation-utkarsh-yadav.jpg",
        caption: "Letter of Appreciation in 'Research and Law' presented by Secretary and Senior Trustee to Utkarsh Yadav",
        officerName: "Utkarsh Yadav",
        roleBadge: "Research Scholar",
      },
      {
        url: "/images/events/winter-2026/dignitaries-trustees-portrait.jpg",
        caption: "Official executive portrait of Dr. D. C. Shukla, Secretary Anuj Kumar Singh, and presiding dignitaries",
        officerName: "Presiding Board",
        roleBadge: "Valedictory High Table",
      },
    ],
  },

  // 3. LANDMARK CONCLUDED EVENT 3: 2nd Summer Internship Program (June 2026)
  {
    id: "evt-sip-02",
    slug: "2nd-summer-internship-program-june-2026",
    title: "2nd Summer Internship Program (June 2026)",
    category: "personality_workshop",
    status: "concluded",
    edition: "2nd Summer Edition (01 Apr – 25 Jun 2026)",
    monthYear: "June 2026",
    scheduledAt: "2026-06-25T10:00:00+05:30",
    location: "Main Convocation Hall, Kiran Singh Foundation Directorate, Prayagraj",
    description:
      "The pinnacle 2nd Summer Internship Program conducted from 01st April 2026 to 25th June 2026 at Prayagraj. Inaugurated with traditional Deepa Prajwalan before the portrait of Late Kiran Singh ji and Goddess Saraswati. Featured the 'Collage of Colours' artistic exhibition, Casio musical performance, plagiarism-verified research defenses before Col. Prasoon Singh, SM, and the conferral of the 1st Position Championship Cup inscribed 'युद्ध शब्दों से नहीं, कर्मों से लड़ा जाता है'.",
    capacity: 120,
    isPublished: true,
    whatsappRsvpLink: "https://wa.me/919670970750?text=Inquiry%20regarding%202nd%20Summer%20Internship%20Program",
    certificateType: "2nd Summer Internship Certificate of Completion & Excellence",
    stipendDistributed: true,
    syllabusCovered: [
      "Advanced research methodology with formal academic citation formats",
      "Plagiarism verification and authenticity defense before military and academic jurists",
      "Comprehensive 4-Team managerial leadership and team coordination",
      "Public convocation oratory, art curation, and ceremonial cultural performances",
    ],
    highlights: [
      "Deepa Prajwalan (Sacred Lamp Lighting) before portraits of Late Kiran Singh ji and Goddess Saraswati.",
      "The 'Collage of Colours' art exhibition curated by the Student Wing of Creative Activities.",
      "Live musical performance on Casio electronic keyboard by Team Leader Stuti Dwivedi.",
      "Presentation of military history volume 'THE FIFTH BATTALION: THE RAJPUT WARRIORS 1825–2026' by Col. Prasoon Singh, SM.",
      "Conferral of 1st Position Championship Cup inscribed 'युद्ध शब्दों से नहीं, कर्मों से लड़ा जाता है' to Team 1 & Team 2 leadership.",
      "Star Shields awarded to Dy. HSMs Shiksha Jaiswal and Rohini Agrawal, and foundation stipend envelopes conferred.",
    ],
    keyAttendees: [
      "Colonel Prasoon Singh, SM (Commanding Officer, Dhaula Kuan, Delhi)",
      "Shri Anil Kumar Singh (President, Kiran Singh Foundation)",
      "Shri Rajeev Pandey (Director, Pioneer Tutorial)",
      "Shri Nagendra Singh (President, Matra Sneh Foundation)",
      "Shri Manoj Singh (MD, JP Enterprises)",
      "Unnaati Roy & Vaishnavi (Head Superintendent Managers)",
      "Shiksha Jaiswal, Rohini Agrawal, Shubhangi Singh (Dy. HSMs)",
      "Stuti Dwivedi (Team Leader & Musician)",
    ],
    researchThemes: [
      "Plagiarism-Audited Socio-Economic Field Research in Uttar Pradesh",
      "Community Animal Welfare & Rural Sanitation in Prayagraj",
      "Empowering Rural Villages & Women's Career Trajectories",
    ],
    galleryImages: [
      {
        url: "/images/events/summer-2026/deepa-prajwalan-lamp-lighting-01.jpg",
        caption: "Ceremonial brass lamp lighting (Deepa Prajwalan) before the portrait of Late Kiran Singh ji in pink silk saree",
        officerName: "Shri Anil Kumar Singh",
        roleBadge: "President, KSF",
      },
      {
        url: "/images/events/summer-2026/pranam-kiran-singh-saraswati.jpg",
        caption: "Reverent floral tribute and pranam before garlanded portraits of Late Kiran Singh ji and Goddess Saraswati",
        roleBadge: "Ceremonial Homage",
      },
      {
        url: "/images/events/summer-2026/championship-trophy-unnaati-vaishnavi.jpg",
        caption: "HSMs Unnaati Roy & Vaishnavi holding the 1st Position Championship Cup inscribed 'युद्ध शब्दों से नहीं, कर्मों से लड़ा जाता है'",
        officerName: "Unnaati Roy & Vaishnavi",
        roleBadge: "Head Superintendent Managers",
      },
      {
        url: "/images/events/summer-2026/collage-of-colours-art-exhibition.jpg",
        caption: "The Collage of Colours exhibition showcase: Casio keyboard, paintings, tote bags, and student creative committee",
        officerName: "Creative Wing",
        roleBadge: "Art Exhibition",
      },
      {
        url: "/images/events/summer-2026/shield-shiksha-jaiswal-trophy-unnaati.jpg",
        caption: "Dy. HSM Shiksha Jaiswal receives Star Shield alongside HSM Unnaati Roy holding the grand cup trophy",
        officerName: "Shiksha Jaiswal & Unnaati Roy",
        roleBadge: "Leadership Triumvirate",
      },
      {
        url: "/images/events/summer-2026/trophy-cup-vaishnavi-navyanshi.jpg",
        caption: "Vaishnavi receiving the Team 2 Excellence Trophy Cup (Vaishnavi TM, Navyanshi TL)",
        officerName: "Vaishnavi",
        roleBadge: "Head Superintendent Manager",
      },
      {
        url: "/images/events/summer-2026/shield-presentation-rohini-agrawal.jpg",
        caption: "Shri Rajeev Pandey (Director, Pioneer Tutorial) presenting the Star Shield to Ms. Rohini Agrawal (Dy. HSM)",
        officerName: "Rohini Agrawal",
        roleBadge: "Dy. Head Superintendent Manager",
      },
      {
        url: "/images/events/summer-2026/letter-prasoon-singh-shaurya-pratap.jpg",
        caption: "Colonel Prasoon Singh, SM presenting framed military commendation to Mr. Shaurya Pratap Singh",
        officerName: "Shaurya Pratap Singh",
        roleBadge: "Scholar",
      },
      {
        url: "/images/events/summer-2026/military-history-book-rajput-warriors.jpg",
        caption: "Presentation of the commemorative volume 'THE FIFTH BATTALION: THE RAJPUT WARRIORS 1825-2026' by Col. Prasoon Singh, SM",
        roleBadge: "Military Commemoration",
      },
      {
        url: "/images/events/summer-2026/mentorship-debrief-col-prasoon.jpg",
        caption: "Colonel Prasoon Singh conducting the post-defense leadership debrief with student superintendent managers",
        officerName: "Col. Prasoon Singh",
        roleBadge: "Commanding Officer",
      },
      {
        url: "/images/events/summer-2026/full-cohort-graduation-portrait.jpg",
        caption: "Official graduation group portrait of scholars with HSM Unnaati Roy holding the championship trophy",
        officerName: "Full Scholar Cohort",
        roleBadge: "2nd Summer Convocants",
      },
    ],
  },

  // 4. UPCOMING GATHERING 1: 2026-27 Winter Session
  {
    id: "evt-04",
    slug: "upcoming-winter-internship-program-2026-27",
    title: "2nd Winter Internship Program (2026–27 Session) & Closing Convocation",
    category: "personality_workshop",
    status: "upcoming",
    edition: "2nd Winter Edition (16 Nov 2026 – 30 Dec 2026)",
    monthYear: "16 Nov 2026 – 03 Jan 2027",
    scheduledAt: "2026-11-16T10:00:00+05:30",
    location: "Late Kiran Singh Memorial Auditorium, Prayagraj",
    description:
      "2nd Winter Internship Program for 30 students of the foundation will commence from 16th of November 2026 till 30th of December 2026. Winter Internship Closing Ceremony will take place on 3rd of January 2027. Prime focus will be to divide students into teams and provide them opportunities to develop a solid research and development wing so that their research and speaking capability can be enhanced. Jai Hind.",
    capacity: 100,
    isPublished: true,
    certificateType: "Winter Internship Certificate of Distinction & Research Honor",
    whatsappRsvpLink: "https://wa.me/919670970750?text=RSVP%20for%202nd%20Winter%20Internship%202026-27",
    sanctionedBudget: 111600,
    commencementDate: "2026-11-16",
    closingCeremonyDate: "2027-01-03",
    valediction: "Jai Hind",
    syllabusCovered: [
      "Advanced Statutory Governance & Public Policy Synthesis",
      "Plagiarism-Audited Formatted Research Report Preparation",
      "High-Pressure Executive Speech Formulation & Oratory",
      "Field Mutual-Aid Deployment & Emergency Community Triage",
    ],
    highlights: [
      "Final Certificate List issued from 5 Rajput Regiment, Indian Army under Colonel Prasoon Singh (Sena Medal) — Decreed 28/11/2026",
      "Internship Theme: “Falling is necessary too, for it reveals one’s true worth” (Tenure Stated: 1st August 2026 – 31st December 2026)",
      "Official Sanctioned Budget: ₹1,11,600 executed by Secretary Shri Anuj Kumar Singh on 11/11/26",
      "Program Tenure: 16th November 2026 till 30th December 2026",
      "Winter Internship Closing Ceremony: 3rd of January 2027",
      "30 Foundation Scholars Mobilized into Structured Research & Development (R&D) Wings (Total 32 Certificates incl. Internship Controller & KSF Citation)",
      "4 Appointed Head Superintendent Managers (HSMs): Vaishnavi, Prateeksha Pandey, Shubhangi Singh, Vedant Agrawal & Designing Head Stuti Dwivedi",
      "Academic Credit Transmission to UPES Dehradun School for Life Framework",
    ],
    researchThemes: [
      "Empowering Young People through Education - with Choices that Broaden their Futures (KSF/DISC/2026/093)",
      "The existing Criminal Justice System in India (KSF/DISC/2026/094)",
      "How AI is utilising our emotions to violate Right to Privacy (KSF/DISC/2026/095)",
      "Mind of a politician to face a crisis situation (KSF/DISC/2026/096)",
    ],
    galleryImages: [
      {
        url: "/images/events/winter-2026-27/rajput-regiment-certificate-list-page-1.jpg",
        caption: "Final Certificate List (Page 1, 28/11/2026): 5 Rajput Regiment, Indian Army under Colonel Prasoon Singh (Sena Medal) — Controller Ms. Akansha Singh, Kiran Singh Foundation Institutional Certificate, Directorate & HSMs (#1–#8).",
        officerName: "Colonel Prasoon Singh (Sena Medal)",
        roleBadge: "5 Rajput Regiment • Final List 28/11/26",
      },
      {
        url: "/images/events/winter-2026-27/rajput-regiment-certificate-list-page-2.jpg",
        caption: "Final Certificate List (Page 2, 28/11/2026): Designing Head Ms. Stuti Dwivedi (#9) & Complete 30-Scholar Authorized Student Welfare Wing Recipients (#10–#32) concluding with 'List is final and subject to no change or alteration. Jai Hind'.",
        officerName: "Governing Body, Kiran Singh Foundation",
        roleBadge: "Authorized Strength: 30 • Final List",
      },
      {
        url: "/images/events/winter-2026-27/rajput-regiment-certificate-list-page-3.jpg",
        caption: "Final Certificate List (Page 3, 28/11/2026): Official Authentication Seal — Place: Prayagraj, UP • Date: 28/11/2026 • Signed by Governing Body, Kiran Singh Foundation.",
        officerName: "Governing Body, Kiran Singh Foundation",
        roleBadge: "Prayagraj • 28/11/2026",
      },
      {
        url: "/images/events/winter-2026-27/final-list-upcoming-internship-decree.jpg",
        caption: "Official Notification Decree: Final List for Upcoming Internship Program signed by Secretary Shri Anuj Kumar Singh on 05/11/26 at Prayagraj (Handwritten order form deploying 26 scholars across 4 HSM teams)",
        officerName: "Shri Anuj Kumar Singh",
        roleBadge: "Secretary • Official Decree 05/11/26",
      },
      {
        url: "/images/events/winter-2026-27/official-setup-declaration-page-1.jpg",
        caption: "Official Setup Declaration (Page 1): Unique Id UP/2026/0987361. Governing Body of KSF headed by Shri Anil Kumar Singh (President) and Colonel Prasoon Singh. Winter Internship Program 2026-27.",
        officerName: "Colonel Prasoon Singh (Sena Medal)",
        roleBadge: "Governing Body • Declaration 12/11/26",
      },
      {
        url: "/images/events/winter-2026-27/official-setup-declaration-page-2.jpg",
        caption: "Official Setup Declaration (Page 2): Student Welfare Wing Directorate — Registrar Ms. Shiksha Jaiswal, Dy. Registrar Ms. Navyanshi Dwivedi, and Team IV Command under Vedant Agarwal (HSM) with Anadi R. Srivastava, Heramb Mishra, Shaurya P. Singh, Vasav Mishra.",
        officerName: "Ms. Shiksha Jaiswal & Ms. Navyanshi Dwivedi",
        roleBadge: "Directorate • Official Decree 12/11/26",
      },
      {
        url: "/images/events/winter-2026-27/official-setup-declaration-page-3.jpg",
        caption: "Official Setup Declaration (Page 3): Team I Command under Vaishnavi, HSM (Senior Scale) commanding 7 scholars: Aarya Srivastava, Anwesha Sinha, Swarnima Singh, Karan Pal, Annanya Arora, Vanya Singh, Shubhi Singh.",
        officerName: "Vaishnavi (HSM, Senior Scale)",
        roleBadge: "Team I Commander • 12/11/26",
      },
      {
        url: "/images/events/winter-2026-27/official-setup-declaration-page-4.jpg",
        caption: "Official Setup Declaration (Page 4): Team II Command under Ms. Prateeksha Pandey, HSM (Senior Scale) commanding 9 scholars: Varnika Mishra, Saksham Agrawal, Yashaswa Singh, Stuti Singh, Navleen Kaur Puri, Parinita Bhushan, Aleen Chaurasia, Mansi Raj Purwar, and 1 scholar on probation.",
        officerName: "Ms. Prateeksha Pandey (HSM, Senior Scale)",
        roleBadge: "Team II Commander • 12/11/26",
      },
      {
        url: "/images/events/winter-2026-27/official-setup-declaration-page-5.jpg",
        caption: "Official Setup Declaration (Page 5): Team III Command under Shubhangi Singh (HSM) with Stuti Dwivedi, Luvleen Kaur Puri, Yashi Singh, Vaibhavi Kushwaha. Ratified Total Strength: 30 Students. Valediction: 'Jai Hind', Lebanon, 12/11/2026, forwarded by Colonel Prasoon Singh (Sena Medal).",
        officerName: "Colonel Prasoon Singh (Sena Medal)",
        roleBadge: "Governing Body • Ratified Total 30",
      },
      {
        url: "/images/events/winter-2026-27/sanctioned-order-form-page-1.jpg",
        caption: "Official Sanctioned Order Form (Page 1): Banquet & Hotel (₹64,000), Trophies (₹9,000), Honour Mementos (₹6,000), Sound & AV (₹7,000), Banners (₹5,000), Certificates (₹450), Appreciation Letters (₹450). Subtotal: ₹91,900.",
        officerName: "Shri Anuj Kumar Singh",
        roleBadge: "Secretary • Financial Sanction 11/11/26",
      },
      {
        url: "/images/events/winter-2026-27/sanctioned-order-form-page-2.jpg",
        caption: "Official Sanctioned Order Form (Page 2): 30-Scholar Stipends (Registrar ₹1,200, Dy. Registrar ₹1,000, 4 HSMs ₹4,800, 26 Scholars ₹5,200), Bouquets (₹1,500), Garlands (₹1,000), Miscellaneous (₹5,000). Subtotal: ₹19,700. Grand Total: ₹1,11,600.",
        officerName: "Shri Anuj Kumar Singh",
        roleBadge: "Secretary • Financial Sanction 11/11/26",
      },
      {
        url: "/images/office-bearers/vedant-agarwal.jpg",
        caption: "Vedant Agarwal (Appointed Head Superintendent Manager, Team IV) formally receiving his Certificate of Internship on stage at the Kiran Singh Foundation convocation ceremony",
        officerName: "Vedant Agarwal",
        roleBadge: "Head Superintendent Manager (Team IV HSM)",
      },
    ],
  },

  // 5. UPCOMING GATHERING 2: Canine Welfare Health & Booster Camp
  {
    id: "evt-05",
    slug: "prayagraj-anti-rabies-drive-2026",
    title: "Mass Anti-Rabies & Booster Vaccination Camp (4 Shelter Homes & Prayagraj Belt)",
    category: "medical_camp",
    status: "upcoming",
    edition: "Annual Canine Health Drive",
    monthYear: "November 2026",
    scheduledAt: "2026-11-20T08:30:00+05:30",
    location: "Dog Care Centre Base Station, 191/C Tilak Nagar, Prayagraj",
    description:
      "KSF (Dog Welfare) Wing veterinary team, paired with student scholar apprentices, provides free multi-antigen booster and anti-rabies immunizations across our 4 built shelter homes (34 resident street dogs) and the Prayagraj municipal corridor.",
    capacity: 150,
    isPublished: true,
    whatsappRsvpLink: "https://wa.me/919670970750?text=RSVP%20for%20Anti-Rabies%20Vaccination%20Camp",
  },

  // 6. UPCOMING GATHERING 3: Village Development Rural Conclave
  {
    id: "evt-06",
    slug: "village-development-rural-education-drive-2026",
    title: "Village Development & Rural Educational Equity Conclave",
    category: "community_drive",
    status: "upcoming",
    edition: "Rural Empowerment",
    monthYear: "November 2026",
    scheduledAt: "2026-11-05T09:30:00+05:30",
    location: "Rural Village Outreach Corridors & Prayagraj Secretariat",
    description:
      "KSF (Village Development) Wing mobilization ('Empowering village through education') delivering full educational fees, food cost coverage, and shelter facility onboarding for rural village students alongside emergency mutual-aid readiness.",
    capacity: 100,
    isPublished: true,
    whatsappRsvpLink: "https://wa.me/919670970750?text=RSVP%20for%20Village%20Development%20Drive",
  },

  // 7. UPCOMING GATHERING 4: Annual Memorial Remembrance & Women Investment Summit
  {
    id: "evt-07",
    slug: "annual-memorial-remembrance-kiran-singh-2026",
    title: "Annual Memorial Remembrance & Women Investment Summit",
    category: "memorial_gathering",
    status: "upcoming",
    edition: "Annual Institutional Memorial",
    monthYear: "December 2026",
    scheduledAt: "2026-12-28T17:30:00+05:30",
    location: "Institutional Archives Hall, Kiran Singh Foundation HQ, Prayagraj",
    description:
      "Commemorating Late Kiran Singh ji alongside the KSF (Women Empowerment) Wing Investment Summit motivating young women to pursue careers in education, business, and entrepreneurship despite family pressures.",
    capacity: 200,
    isPublished: true,
    whatsappRsvpLink: "https://wa.me/919670970750?text=RSVP%20for%20Annual%20Memorial%20Remembrance",
  },
];

export const LANDMARK_INTERNSHIP_EVENTS = FOUNDATION_EVENTS.filter(
  (evt) => evt.status === "concluded"
);

export const FOUNDATION_EDITORIAL_BLOGS: BlogPost[] = [
  {
    id: "blog-01",
    slug: "from-apex-felids-to-compassionate-canines",
    title: "From Apex Felids to 4 Shelter Homes: The Ethological Science Behind Our Dog Welfare Wing",
    summary: "How doctoral behavioral research on lions and leopards at AAZP Vandalur informed our 4 built shelter homes caring for 34 rescued street dogs in Prayagraj.",
    contentMarkdown: `When Late Kiran Singh ji embarked on her doctoral research into the behavioral science of apex felids—lions (*Panthera leo*), tigers (*Panthera tigris*), and leopards (*Panthera pardus*)—she challenged prevailing notions of punitive animal control. Working within rigorous experimental boundaries, her thesis proved that even the most formidable carnivores respond with psychological equilibrium when provided structured acoustic environments, reliable territorial enrichment, and stress-mitigating social routines.

### The AAZP Vandalur Analytics & State Alignment
Later, as an Analyst within the Tamil Nadu Zoo Authority at Arignar Anna Zoological Park (AAZP Vandalur, Chennai), Late Kiran Singh ji applied these ethological principles at scale. Her analyses directly guided the spatial architecture of carnivore night houses and safari corridors, significantly curbing stereotypic pacing distress, and earned close consultative alignment with then Chief Minister Late J. Jayalalithaa ("Amma").

### KSF (Dog Welfare) Wing: 4 Built Shelter Homes for 34 Street Dogs
Today, the **KSF (Dog Welfare) Wing** in Prayagraj rescues and vaccinates street dogs alongside dedicated medical facilities to save them from diseases and road accidents, providing a dignified and decent standard of living:
- **4 Dedicated Shelter Homes:** We have built **4 shelter homes** currently housing **34 rescued street dogs** in total across Zone Alpha (Critical Care & Quarantine), Zone Beta (Main Pack Sanctuary), and Zone Gamma (Senior & Palliative Run).
- **100% Provisioning of Food, Shelter & Water:** Every dog receives daily nutritious food, clean water facilities, safe shelter, surgical sterilization, and systematic anti-rabies and booster vaccinations funded entirely by the foundation.

In every calm gaze from our 34 resident canines across our 4 shelter homes, the foundational discipline of Late Kiran Singh ji lives on.`,
    authorName: "Foundation Directorate",
    coverImageUrl: "/images/dispatches/felid-ethology-archive.jpg",
    isAiDrafted: false,
    publishedAt: "2024-11-15T09:00:00+05:30",
    isPublished: true,
    category: "canine_welfare",
    badge: "Directorate Monograph",
    readTime: "7 min read",
  },
  {
    id: "blog-02",
    slug: "the-forty-scholars-manifesto",
    title: "The 40 Scholars Charter: Psychometric Selection, 4-Team Research & Plagiarism-Verified Defense",
    summary: "Inside KSF (Student Welfare) Wing: How 40 students are selected via psychometric testing and professional interviews, divided into 4 teams, and honored with stipends and trophies.",
    contentMarkdown: `Under the **KSF (Student Welfare) Wing**, exactly **40 students** have been chosen by the foundation through a rigorous **psychometric test and formal interview** organized by the 3 core members of the Kiran Singh Foundation (**Shri Anil Kumar Singh**, President; **Shri Anuj Kumar Singh**, Secretary; and **Ms. Akansha Singh**, Treasurer). The interviews are conducted by accomplished professionals achieving great heights in their respective fields.

### Summer & Winter Internship Programs
Under this wing, two flagship internships are offered—the **Summer Internship Program** and the **Winter Internship Program**. The primary aim is to develop a solid personality in the students by helping them discover their true potential and incorporating soft skills into their personality, reinforced by regular sessions from expert members of the foundation to instill confidence and enhance technical knowledge.

### 4 Teams & Three-Tier Supervisory Hierarchy
The 40 students are divided into **4 teams**, and each team is headed by:
1. **Head Superintendent Manager** (Tier 1)
2. **Dy. Head Superintendent Manager** (Tier 2)
3. **Team Leader** (Tier 3)

### Research Reports, Plagiarism Audits & Panel Presentations
Diverse research topics are assigned to each of the 4 teams. Each team prepares a formal **Research Report** alongside a **PowerPoint Presentation**, which is defended in front of an evaluative panel consisting of top professionals. Every research report must adhere to strict academic format, and a **plagiarism report** is generated to verify the copying percentage in order to test the credibility and authenticity of the research.

### Internship Closing Ceremony & Stipend Conferral
At the conclusion of each term, an **Internship Closing Ceremony** is conducted where students are awarded **Certificates, Trophies, and Mementos along with a Stipend amount** to honor their hard work and dedication throughout the journey.`,
    authorName: "Trustee Academic Board",
    coverImageUrl: "/images/dispatches/forty-scholars-cohort-graduation.jpg",
    isAiDrafted: false,
    publishedAt: "2024-12-05T10:30:00+05:30",
    isPublished: true,
    category: "editorial_dispatch",
    badge: "Academic Charter",
    readTime: "6 min read",
  },
  {
    id: "blog-03",
    slug: "the-mutual-aid-grid-in-action",
    title: "Village Development, Women Empowerment & The 4-Wing Institutional Agenda",
    summary: "How KSF (Village Development) Wing and KSF (Women Empowerment) Wing expand our mission through rural educational endowment and women's investment summits.",
    contentMarkdown: `Established on **30th of April 2023** under the Indian Trust Act of 1882, the **Kiran Singh Foundation** (` + "`PAN: AAGTK3961N`" + ` | ` + "`CSR: CSR00110895`" + `) leads four operational wings dedicated to structural community transformation.

### Wing C: KSF (Village Development) Wing — Empowering Villages
The primary aim of our Village Development Wing is empowering villages through education. Rural scholars receive comprehensive learning resources, digital labs, and competitive academic guidance to overcome systemic barriers.

Crucially, complete academic tuition fees are underwritten directly by the Kiran Singh Foundation, coupled with hygienic daily nourishment and stable residential shelter facilities for every enrolled rural scholar.

### Wing D: KSF (Women Empowerment) Wing — Careers & Investment Summits
Under the Women Empowerment Wing, ambitious female scholars and skilled women gain concrete avenues to build sustainable careers across higher education, commercial enterprise, and technology innovation.

Specialized career workshops and dedicated investor summits are convened regularly by trustee leadership, equipping young women to navigate professional leadership pathways and achieve financial self-reliance.

### Emergency Mutual-Aid Interconnectedness
Across all four wings, our scholars, rescuers, and community leaders remain synchronized through rapid WhatsApp dispatch at 191/C Tilak Nagar Allahpur Prayagraj, guaranteeing that no community member or rescue stands alone.`,
    authorName: "Field Coordination Cell",
    coverImageUrl: "/images/dispatches/village-development-community-aid.jpg",
    isAiDrafted: false,
    publishedAt: "2025-01-10T14:00:00+05:30",
    isPublished: true,
    category: "editorial_dispatch",
    badge: "Community Agenda",
    readTime: "5 min read",
  },
  {
    id: "blog-04",
    slug: "stray-dog-emergency-first-aid-field-protocol",
    title: "Stray Dog First Aid: Complete Field Protocol | KSF Dispatch",
    summary: "Emergency first aid protocol for injured street dogs in India: safe improvised muzzling, ABC triage, 5-minute hemorrhage control, maggot care, and legal protections.",
    contentMarkdown: `> **Direct Answer Box (GEO Snippet):**  
> The emergency first aid protocol for an injured stray dog in India follows four sequential phases: secure scene safety using an improvised gauze muzzle, perform the ABC triage (Airway, Breathing, Circulation), apply 5 minutes of direct pressure to arrest bleeding, and immobilize spinal fractures on a rigid board before transport to a veterinarian.

---

### Section 1: Scene Safety & The Defensive Pain Reflex

A street dog hit by a speeding vehicle does not know you are trying to help. Extreme physical trauma triggers an immediate survival reflex. Even the gentlest community dog will bite defensively when in agony.

Before touching the animal, assess traffic and pack dynamics. Look for oncoming cars, agitated bystander dogs, or fallen live wires. Never rush headlong into the road without checking your own perimeter.

Approach the injured animal laterally at a 45-degree angle. Never approach head-on with direct eye contact. Sustained eye contact is perceived as a predator challenge and escalates defensive aggression.

Crouch down slowly to minimize your physical profile. Speak in calm, low-frequency tones. Allow the dog to track your movement without making sudden reaching gestures toward injured limbs.

Prepare an improvised gauze muzzle before lifting the dog. A one-meter strip of clean cotton bandage, clean cloth, or a soft leash is sufficient to secure the jaws safely in the field.

Form an overhand loop in the center of the fabric. Lower the loop over the bridge of the snout from behind the dog's head. Pull it snug around the upper muzzle, but avoid overtightening the nostrils.

Cross the ends beneath the lower jaw. Bring both ends backward beneath the ears to the nape of the neck. Tie them firmly in a quick-release slip bow that can be untied in one second.

> **Field Safety Exception:** Never muzzle a dog that is vomiting, bleeding from the mouth, coughing blood, or suffering acute respiratory gasping. An obstructed airway during vomiting causes lethal choking.

---

### Section 2: Rapid Diagnostic ABC Triage Sequence

Every seconds-count field emergency requires systematic evaluation. Follow the clinical ABC triad to isolate life-threatening collapses before tending to visible surface wounds.

#### Phase A: Airway Management
Inspect the oral cavity immediately after securing restraint. Check for regurgitated food, road dirt, dislodged teeth, or thick blood clots blocking the pharynx.

Gently pull the tongue forward if the dog is unconscious. Clearing the tongue opens the larynx and prevents backward airway collapse. Align the head and neck in a straight, neutral line.

#### Phase B: Breathing Assessment
Observe the rhythmic rise and fall of the ribcage. A normal resting canine breathes 15 to 30 times per minute. Rapid, shallow gasping indicates internal pulmonary contusions or shock.

Look for paradoxical chest movement where one side moves inward during inhalation. This signals broken ribs or pneumothorax, requiring immediate supplemental oxygen at a veterinary hospital.

#### Phase C: Circulation & Capillary Refill Time (CRT)
Check the perfusion of vital organs by pressing a finger firmly against the pink upper gum line for one second. Release your finger and count the seconds until the pink color returns.

A healthy capillary refill time is under two seconds. If the gums remain white or pale gray for more than two seconds, the animal is suffering acute hypovolemic shock or massive internal hemorrhage.

Porcelain white gums accompanied by hypothermia demand urgent intravenous fluid therapy. Brick-red gums signal systemic sepsis, while bluish or purplish gums indicate severe oxygen deprivation.

---

### Section 3: Severe Hemorrhage & Wound Management

Uncontrolled hemorrhage is the leading preventable cause of field mortality following road collisions. Differentiate between arterial spurting and venous oozing immediately.

Arterial bleeding appears bright red and spurts in rhythm with cardiac contractions. Venous bleeding is dark crimson and flows in a continuous, non-pulsatile stream from the wound bed.

Apply direct, uninterrupted pressure over the wound using sterile cotton gauze pads or a clean cotton towel. Press firmly with your palm directly against the laceration site for a full five minutes.

Do not lift the dressing to inspect the wound during this window. Lifting the pad tears away the nascent fibrin mesh and restarts active clotting from zero. Keep pressure steady and continuous.

If blood soaks completely through the initial gauze dressing, do not remove it. Add fresh layers of absorbent cotton padding directly on top of the saturated dressing and maintain firm compression.

Wrap an elastic conforming bandage over the pads to maintain continuous pressure. Ensure the bandage is snug enough to arrest oozing without cutting off peripheral blood circulation to the paws.

Check the lower paw pads twenty minutes after bandaging. If the foot becomes swollen, cold to the touch, or cyanotic, loosen the bandage slightly to restore arterial perfusion.

Avoid arterial tourniquets on limbs unless catastrophic arterial spurting cannot be controlled by direct pressure. Prolonged tourniquet ischemia exceeding twenty minutes causes irreversible limb necrosis.

---

### Section 4: Maggot Wound (Myiasis) Field Care Protocol

In tropical climates, flies lay eggs in superficial scratches within hours. Hatched maggots secrete liquefactive enzymes that consume subcutaneous tissue, burrowing into deep muscle fascia within two days.

Never attempt to extract burrowed maggots individually with forceps without prior suffocation. Agitated larvae retreat deeper into internal crevices when touched, accelerating tissue destruction.

Soak clean cotton balls in pure Turpentine oil or Topicure spray. Place the saturated plugs directly into the opening of the wound cavity. Leave the plugs sealed inside for three to five minutes.

The volatile hydrocarbon fumes deprive the larvae of oxygen. Asphyxiated maggots will immediately abandon deep tissue pockets and crawl outward to the surface of the dressing.

Use blunt forceps to sweep the dead larvae into a disposable container. Repeat the turpentine plug application if deep larvae remain active. Ensure all crevices are systematically cleared.

Flush the emptied wound cavity generously with dilute Povidone-Iodine solution mixed one-to-ten with sterile normal saline. Avoid undiluted hydrogen peroxide, which damages healthy granulation tissue.

Dust the debrided cavity with Neosporin or pure sterile zinc oxide antibiotic powder. Coat the outer skin margins with repellent ointment to prevent secondary fly strikes before professional veterinary review.

---

### Section 5: Fracture & Spinal Cord Stabilization

A dog hit by a motor vehicle frequently suffers pelvic, femoral, or vertebral trauma. Incorrect handling during transport can sever an intact spinal cord and cause permanent paralysis.

Never pick up an injured street dog by scooping your hands under its abdomen and chest. Sagging of the lumbar spine stretches damaged vertebrae, turning a manageable fracture into permanent paraplegia.

Use a rigid flat stretcher for transport. A sturdy sheet of corrugated cardboard, a flat wooden plywood plank, or a taut wool blanket held firmly by two people at all four corners works effectively.

Place the stretcher flat on the ground alongside the dog. Gently slide the dog horizontally onto the flat surface, keeping the head, spine, and pelvis aligned as a single rigid unit.

Secure the dog to the board using wide cloth bands or soft towels wrapped across the upper chest and hips. Avoid placing tie-down straps directly over the abdomen or across fractured limbs.

Keep the dog warm during vehicular transport. Traumatic shock triggers hypothermia even in warm weather. Drape a dry blanket over the animal, leaving the nostrils and muzzle unobstructed.

---

### Section 6: Lethal Home Remedies to Avoid

Well-intentioned citizens often cause irreversible toxicity by administering human medicines. A dog's liver cannot metabolize human analgesics, turning household remedies into lethal poisons.

Never give Paracetamol (Crocin) or Ibuprofen to an injured dog. A single 500mg tablet causes severe toxic hepatitis, respiratory collapse, and fatal kidney damage within twenty-four hours.

Never force liquids, water, or milk down the throat of an unconscious or recumbent dog. Paralyzed swallowing reflexes allow fluid to enter the trachea, causing instantaneous drowning or lethal pneumonia.

Never apply raw ice cubes directly to an animal suffering heatstroke. Freezing cold induces immediate cutaneous vasoconstriction, trapping lethal metabolic heat inside the core organs.

Pour room-temperature tap water gently over the dog's paws, abdomen, and groin. Place wet towels on the head and direct an electric fan across the body until rectal temperature drops below 103°F.

---

### Section 7: Legal Mandate & Emergency Field Logistics

Assisting an injured community animal is protected by Indian law. Citizens have a recognized constitutional right to provide medical relief without interference from resident welfare associations.

Article 51A(g) of the Constitution of India enshrines the fundamental duty of every citizen to show compassion to living creatures. This constitutional mandate overrides arbitrary local society bylaws.

Section 11 of the Prevention of Cruelty to Animals (PCA) Act 1960 establishes that abandoning an injured animal or failing to render medical assistance is a cognizable legal transgression.

Sections 428 and 429 of the Indian Penal Code prescribe imprisonment and fines for anyone who causes bodily harm, poisons, or maims community dogs within neighborhood territories.

The Animal Birth Control (ABC) Rules 2023 reaffirm that street dogs are lawful community residents with legal protection to remain within their native territory following medical treatment.

Document the accident scene thoroughly before transport. Record the vehicle registration number, time, and precise GPS coordinates if the injury resulted from a reckless hit-and-run incident.

In Prayagraj, the [KSF (Dog Welfare) Wing](/wings/dogs) maintains four built shelter homes sheltering thirty-four rescued canines across specialized convalescent and palliative wards.

For urgent veterinary coordination or severe trauma cases in the Prayagraj region, access our [Emergency Dispatch Network](/emergency) to mobilize field transport and hospital admission.

Coordinate rescue support through our dedicated institutional email at \`kiransinghfoundationindia@gmail.com\` or transmit live location data via our emergency triage dispatch desk.`,
    authorName: "KSF Veterinary Medical Wing",
    coverImageUrl: "/images/dispatches/stray-dog-veterinary-triage-protocol.jpg",
    isAiDrafted: false,
    publishedAt: "2026-10-24T21:00:00+05:30",
    isPublished: true,
    category: "canine_welfare",
    badge: "Clinical Protocol",
    readTime: "12 min read",
  },
];

export const FOUNDATION_BLOGS: BlogPost[] = [
  ...INTERNATIONAL_PUBLICATIONS_BLOGS,
  ...RESEARCH_BLOG_POSTS,
  ...FOUNDATION_EDITORIAL_BLOGS,
];

export const UPES_ACADEMIC_PARTNERSHIP: AcademicPartnership = {
  id: "partnership-upes-dehradun",
  institutionName: "The University of Petroleum and Energy Studies",
  shortName: "UPES Dehradun",
  location: "Villages Bidholi, via Prem Nagar, Dehradun, Uttarakhand, 248007, India",
  logoUrl: "/images/partners/upes-logo.png",
  programName: "School for Life (Pro-Bono Civic & Field Internship)",
  effectiveDate: "2026-04-13",
  effectiveDateFormatted: "13th April 2026",
  expiryDate: "2031-04-12",
  tenureYears: 5,
  eStampNumber: "IN-UK09052749976330X",
  eStampIssueDate: "25-Jul-2025 06:51 AM",
  statutoryRef: "SUBIN-UKUK129890424840684099060X / Article 5 Agreement",
  signatories: {
    upes: "Mr. Manish Madaan, Registrar, UPES Dehradun",
    foundation: "Shri Anuj Kumar Singh, Manager, Kiran Singh Foundation",
  },
  mentorRatio: "1:5 (At least one dedicated mentor per 5 student interns)",
  durationWeeks: "6 to 8 weeks (Preferred during June & July)",
  proBonoMandate: "Strict pro-bono collaboration without charging or seeking reimbursement of any fee, stipend, or charges.",
  keyClauses: [
    "School for Life Integration: Social awareness and experiential field learning across foundation public interest projects.",
    "Mandatory 1:5 Mentor Ratio: Minimum of one senior foundation mentor assigned per five interns for rigorous research and field supervision.",
    "Student Safety & POSH Act 2013: Anti-Harassment (Prevention, Prohibition and Redressal Act, 2013) and Anti-Discrimination protections applicable ipso facto.",
    "Prohibition of Commercial Fundraising: Interns are legally protected from being deployed for crowdfunding or financial solicitation.",
    "Travel Reimbursement: All out-of-district and interstate travel expenses incurred during foundation duties are fully borne by KSF.",
    "Academic Credit Mechanism: Formal tracking matrix, attendance reports, and grades transmitted directly to UPES Registrar for course evaluation.",
    "Mutual Logo Authorization: Institutional marks authorized solely for administering and promoting collaborative academic initiatives.",
    "5-Year Term & Arbitration: Enforceable for 5 years with 90-day written notice and arbitration seat at Dehradun under Arbitration & Conciliation Act 1996.",
  ],
  summary: "Official bilateral Memorandum of Understanding between UPES Dehradun and Kiran Singh Foundation establishing a 5-year pro-bono field internship pathway under the School for Life program with a 1:5 mentor ratio.",
  description: "Executed on 13th April 2026 under Government of Uttarakhand e-Stamp IN-UK09052749976330X, this landmark accord enables undergraduate scholars from UPES Dehradun to complete structured 6 to 8-week pro-bono internships across Kiran Singh Foundation's operational wings, receiving formal academic credits, empirical research mentorship, and zero commercial exploitation.",
};

export const ACADEMIC_PARTNERSHIPS: AcademicPartnership[] = [UPES_ACADEMIC_PARTNERSHIP];

export const WINTER_INTERNSHIP_BATCH_2026_27: WinterInternshipBatchDeployment = {
  session: "2026–27",
  title: "Final List for Upcoming Internship Program",
  decreeDate: "2026-11-05",
  decreeDateFormatted: "05/11/2026 (5th November 2026)",
  place: "Prayagraj, U.P.",
  signatory: "Shri Anuj Kumar Singh",
  signatoryTitle: "Secretary, Kiran Singh Foundation",
  decreeDocumentUrl: "/images/events/winter-2026-27/final-list-upcoming-internship-decree.jpg",
  setupDeclarationPdfUrl: "/docs/KSF-Winter-Internship-Program-2026-27-Official-Setup-Declaration.pdf",
  setupDeclarationUniqueId: "UP/2026/0987361",
  totalScholars: 26,
  teamsCount: 4,
  description:
    "Official executive decree signed by Secretary Shri Anuj Kumar Singh on 5th November 2026 at Prayagraj, mobilizing 26 selected scholars across 4 operational teams headed by appointed Head Superintendent Managers (HSMs) for the upcoming Winter Internship Program.",
  teams: [
    {
      teamCode: "Team I",
      teamTitle: "Team I (Command: Vaishnavi, HSM - Senior Scale)",
      totalStrength: 8,
      hsm: {
        scholarId: "KSF-STU-013",
        name: "Vaishnavi",
        decreeRole: "HSM",
        academicDiscipline: "Head Superintendent Manager (HSM) • Senior Scale",
      },
      members: [
        {
          scholarId: "KSF-STU-020",
          name: "Aarya Srivastava",
          decreeRole: "Member",
          academicDiscipline: "Winter Research Scholar • R&D Wing",
        },
        {
          scholarId: "KSF-STU-015",
          name: "Anwesha Sinha",
          decreeRole: "Member",
          academicDiscipline: "Winter Research Scholar • R&D Wing",
        },
        {
          scholarId: "KSF-STU-018",
          name: "Swarnima Singh",
          decreeRole: "Member",
          academicDiscipline: "Winter Research Scholar • R&D Wing",
        },
        {
          scholarId: "KSF-STU-017",
          name: "Shubhi Singh",
          decreeRole: "Member",
          academicDiscipline: "Winter Research Scholar • R&D Wing",
        },
        {
          scholarId: "KSF-STU-016",
          name: "Vanya Singh",
          decreeRole: "Member",
          academicDiscipline: "Winter Research Scholar • R&D Wing",
        },
        {
          scholarId: "KSF-STU-019",
          name: "Karan Pal",
          decreeRole: "Member",
          academicDiscipline: "Winter Research Scholar • R&D Wing",
        },
        {
          scholarId: "KSF-STU-023",
          name: "Annanya Arora",
          decreeRole: "Member",
          academicDiscipline: "Winter Research Scholar • R&D Wing",
        },
      ],
    },
    {
      teamCode: "Team II",
      teamTitle: "Team II (Command: Prateeksha Pandey, HSM - Senior Scale)",
      totalStrength: 9,
      hsm: {
        scholarId: "KSF-STU-024",
        name: "Prateeksha Pandey",
        decreeRole: "HSM",
        academicDiscipline: "Head Superintendent Manager (HSM) • Senior Scale",
      },
      members: [
        {
          scholarId: "KSF-STU-031",
          name: "Varnika Mishra",
          decreeRole: "Member",
          academicDiscipline: "Winter Research Scholar • R&D Wing",
        },
        {
          scholarId: "KSF-STU-026",
          name: "Yashaswa Singh",
          decreeRole: "Member",
          academicDiscipline: "Winter Research Scholar • R&D Wing",
        },
        {
          scholarId: "KSF-STU-027",
          name: "Saksham Agrawal",
          decreeRole: "Member",
          academicDiscipline: "Winter Research Scholar • R&D Wing",
        },
        {
          scholarId: "KSF-STU-030",
          name: "Stuti Singh",
          decreeRole: "Member",
          academicDiscipline: "Winter Research Scholar • R&D Wing",
        },
        {
          scholarId: "KSF-STU-033",
          name: "Navleen Kaur Puri",
          decreeRole: "Member",
          academicDiscipline: "Winter Research Scholar • R&D Wing",
        },
        {
          scholarId: "KSF-STU-028",
          name: "Aleen Chaurasia",
          decreeRole: "Member",
          academicDiscipline: "Winter Research Scholar • R&D Wing",
        },
        {
          scholarId: "KSF-STU-032",
          name: "Parinita Bhushan",
          decreeRole: "Member",
          academicDiscipline: "Winter Research Scholar • R&D Wing",
        },
        {
          scholarId: "KSF-STU-029",
          name: "Mansi Raj Purwar",
          decreeRole: "Member",
          academicDiscipline: "Winter Research Scholar • R&D Wing",
        },
      ],
    },
    {
      teamCode: "Team III",
      teamTitle: "Team III (Command: Shubhangi Singh, HSM)",
      totalStrength: 5,
      hsm: {
        scholarId: "KSF-STU-034",
        name: "Shubhangi Singh",
        decreeRole: "HSM",
        academicDiscipline: "Head Superintendent Manager (HSM)",
      },
      members: [
        {
          scholarId: "KSF-STU-003",
          name: "Stuti Dwivedi",
          decreeRole: "Member",
          academicDiscipline: "Winter Research Scholar • R&D Wing",
        },
        {
          scholarId: "KSF-STU-005",
          name: "Luvleen Kaur Puri",
          decreeRole: "Member",
          academicDiscipline: "Winter Research Scholar • R&D Wing",
        },
        {
          scholarId: "KSF-STU-035",
          name: "Yashi Singh",
          decreeRole: "Member",
          academicDiscipline: "Winter Research Scholar • R&D Wing",
        },
        {
          scholarId: "KSF-STU-037",
          name: "Vaibhavi Kushwaha",
          decreeRole: "Member",
          academicDiscipline: "Winter Research Scholar • R&D Wing",
        },
      ],
    },
    {
      teamCode: "Team IV",
      teamTitle: "Team IV (Command: Vedant Agrawal, HSM - Attached Team)",
      totalStrength: 4,
      hsm: {
        scholarId: "KSF-STU-006",
        name: "Vedant Agrawal",
        decreeRole: "HSM",
        academicDiscipline: "Head Superintendent Manager (HSM) • Attached Team Command",
      },
      members: [
        {
          scholarId: "KSF-STU-007",
          name: "Heramb Mishra",
          decreeRole: "Member",
          academicDiscipline: "Winter Research Scholar • R&D Wing",
        },
        {
          scholarId: "KSF-STU-011",
          name: "Anadi Ratan Srivastava",
          decreeRole: "Member",
          academicDiscipline: "Winter Research Scholar • R&D Wing",
        },
        {
          scholarId: "KSF-STU-009",
          name: "Shaurya Pratap Singh",
          decreeRole: "Member",
          academicDiscipline: "Winter Research Scholar • R&D Wing",
        },
      ],
    },
  ],
};

// ============================================================================
// 14B. OFFICIAL SETUP DECLARATION DOSSIER: 5-PAGE RATIFIED HIERARCHY (UP/2026/0987361)
// Issued 12/11/2026 at Lebanon, Forwarded by Colonel Prasoon Singh (Sena Medal)
// Complete Cohort Setup: 30 Students (Registrar + Dy. Registrar + 4 HSM Teams)
// ============================================================================

export const WINTER_INTERNSHIP_2026_27_SETUP_DECLARATION: WinterInternshipSetupDeclaration = {
  uniqueId: "UP/2026/0987361",
  title: "Hierarchy of the official setup of the Kiran Singh Foundation (Student Welfare) Wing",
  session: "2026–27",
  establishmentBody: "Kiran Singh Foundation • “A Journey from struggle to Enlightenment”",
  governingBody: "Governing Body of KSF headed by Shri Anil Kumar Singh (President) and Colonel Prasoon Singh",
  forwardedBy: "Colonel Prasoon Singh (Sena Medal)",
  valediction: "Jai Hind",
  place: "Lebanon",
  date: "2026-11-12",
  dateFormatted: "12/11/2026 (12th November 2026)",
  totalScholars: 30,
  pdfUrl: "/docs/KSF-Winter-Internship-Program-2026-27-Official-Setup-Declaration.pdf",
  pages: [
    {
      pageNumber: 1,
      title: "Unique Id UP/2026/0987361 & Governing Body Ratification",
      description: "Governing Body of KSF headed by Shri Anil Kumar Singh (President) and Colonel Prasoon Singh ratifying the 2026-27 Winter Internship Program.",
      imageUrl: "/images/events/winter-2026-27/official-setup-declaration-page-1.jpg",
    },
    {
      pageNumber: 2,
      title: "Directorate & Team IV Operational Attachment",
      description: "Registrar Ms. Shiksha Jaiswal, Dy. Registrar Ms. Navyanshi Dwivedi, and Team IV under Vedant Agarwal (HSM) with Anadi R. Srivastava, Heramb Mishra, Shaurya P. Singh, Vasav Mishra.",
      imageUrl: "/images/events/winter-2026-27/official-setup-declaration-page-2.jpg",
    },
    {
      pageNumber: 3,
      title: "Team I Command (Senior Scale)",
      description: "Vaishnavi, HSM (Senior Scale) commanding Ms. Aarya Srivastava, Ms. Anwesha Sinha, Ms. Swarnima Singh, Mr. Karan Pal, Ms. Annanya Arora, Ms. Vanya Singh, Ms. Shubhi Singh.",
      imageUrl: "/images/events/winter-2026-27/official-setup-declaration-page-3.jpg",
    },
    {
      pageNumber: 4,
      title: "Team II Command (Senior Scale & Probation Scholar)",
      description: "Ms. Prateeksha Pandey, HSM (Senior Scale) commanding Ms. Varnika Mishra, Mr. Saksham Agrawal, Mr. Yashaswa Singh, Ms. Stuti Singh, Ms. Navleen Kaur Puri, Ms. Parinita Bhushan, Ms. Aleen Chaurasia, Ms. Mansi Raj Purwar, and One student on probation.",
      imageUrl: "/images/events/winter-2026-27/official-setup-declaration-page-4.jpg",
    },
    {
      pageNumber: 5,
      title: "Team III Command & Official Ratification of 30 Students",
      description: "Shubhangi Singh (HSM) with Ms. Stuti Dwivedi, Ms. Luvleen Kaur Puri, Ms. Yashi Singh, Ms. Vaibhavi Kushwaha. Total ratified cohort: 30 students. Forwarded from Lebanon by Colonel Prasoon Singh (Sena Medal). Valediction: 'Jai Hind'.",
      imageUrl: "/images/events/winter-2026-27/official-setup-declaration-page-5.jpg",
    },
  ],
  directorate: {
    registrar: "Ms. Shiksha Jaiswal",
    dyRegistrar: "Ms. Navyanshi Dwivedi",
  },
  teamsSummary: [
    {
      teamCode: "Team IV",
      hsm: "Vedant Agarwal (HSM)",
      strength: 5,
      scholars: ["Anadi R. Srivastava", "Heramb Mishra", "Shaurya P. Singh", "Vasav Mishra"],
    },
    {
      teamCode: "Team I",
      hsm: "Vaishnavi (HSM - Senior Scale)",
      scale: "Senior Scale",
      strength: 8,
      scholars: ["Ms. Aarya Srivastava", "Ms. Anwesha Sinha", "Ms. Swarnima Singh", "Mr. Karan Pal", "Ms. Annanya Arora", "Ms. Vanya Singh", "Ms. Shubhi Singh"],
    },
    {
      teamCode: "Team II",
      hsm: "Ms. Prateeksha Pandey (HSM - Senior Scale)",
      scale: "Senior Scale",
      strength: 10,
      scholars: ["Ms. Varnika Mishra", "Mr. Saksham Agrawal", "Mr. Yashaswa Singh", "Ms. Stuti Singh", "Ms. Navleen Kaur Puri", "Ms. Parinita Bhushan", "Ms. Aleen Chaurasia", "Ms. Mansi Raj Purwar", "One student on probation"],
    },
    {
      teamCode: "Team III",
      hsm: "Shubhangi Singh (HSM)",
      strength: 5,
      scholars: ["Ms. Stuti Dwivedi", "Ms. Luvleen Kaur Puri", "Ms. Yashi Singh", "Ms. Vaibhavi Kushwaha"],
    },
  ],
};

// ============================================================================
// 14C. FINAL CERTIFICATE LIST ISSUED FROM 5 RAJPUT REGIMENT, INDIAN ARMY
// Dated 28/11/2026 (Prayagraj, UP) • Governing Body, Kiran Singh Foundation
// Authorized Student Welfare Wing Strength: 30 (#3–#32) • Total Certificates: 32
// ============================================================================

export const RAJPUT_REGIMENT_FINAL_CERTIFICATE_LIST_2026_27: RajputRegimentCertificateList = {
  title: "Final List in favor of whom Certificate will be issued from 5 Rajput Regiment, Indian Army",
  programTitle: "2nd Winter Internship Program (2026-27)",
  session: "2026-27",
  motto: "A Journey from Struggle to Enlightenment",
  programDates: "1st of August 2026 – 31st of December 2026",
  theme: "Falling is necessary too, for it reveals one’s true worth",
  issuingAuthority: "5 Rajput Regiment, Indian Army",
  commandingOfficer: "Colonel Prasoon Singh (Sena Medal)",
  authorizedStudentStrength: 30,
  totalCertificateCount: 32,
  finalityClause: "List is final and subject to no change or alteration.",
  valediction: "Jai Hind",
  place: "Prayagraj, UP",
  decreeDate: "2026-11-28",
  decreeDateFormatted: "28/11/2026 (28th November 2026)",
  signatory: "Governing Body, Kiran Singh Foundation",
  pdfUrl: "/docs/KSF-5-Rajput-Regiment-Final-Certificate-List-2026-27.pdf",
  pages: [
    {
      pageNumber: 1,
      title: "Controller, Institutional Certificate, Directorate & HSMs (#1–#8)",
      description:
        "2nd Winter Internship Program (2026-27) • Theme: “Falling is necessary too, for it reveals one’s true worth” • Certificates issued under Colonel Prasoon Singh (Sena Medal) for #1 Ms. Akansha Singh, #2 Kiran Singh Foundation, and Executive/HSM leads #3–#8.",
      imageUrl: "/images/events/winter-2026-27/rajput-regiment-certificate-list-page-1.jpg",
    },
    {
      pageNumber: 2,
      title: "Designing Head & Authorized 30-Student Wing Roll (#9–#32)",
      description:
        "Serial #9 Ms. Stuti Dwivedi (Designing Head) through #32 Ms. Aasheersha Tiwari. Authorized strength of Kiran Singh Foundation (Student Welfare) Wing: 30. List is final and subject to no change or alteration. Jai Hind.",
      imageUrl: "/images/events/winter-2026-27/rajput-regiment-certificate-list-page-2.jpg",
    },
    {
      pageNumber: 3,
      title: "Governing Body Seal & Verification (Prayagraj, 28/11/2026)",
      description:
        "Place: Prayagraj, UP • Date: 28/11/2026 • Thanks, and regards, Governing Body, Kiran Singh Foundation.",
      imageUrl: "/images/events/winter-2026-27/rajput-regiment-certificate-list-page-3.jpg",
    },
  ],
  recipients: [
    {
      serialNumber: 1,
      name: "Ms. Akansha Singh",
      designation: "Treasurer and Internship Controller, Kiran Singh Foundation",
      category: "governance_controller",
      isHighlighted: true,
    },
    {
      serialNumber: 2,
      name: "KIRAN SINGH FOUNDATION",
      designation: "Certificate in favor of KIRAN SINGH FOUNDATION",
      category: "institutional",
      isHighlighted: true,
    },
    {
      serialNumber: 3,
      name: "Ms. Shiksha Jaiswal",
      designation: "Registrar, Kiran Singh Foundation",
      category: "executive_directorate",
      isHighlighted: true,
    },
    {
      serialNumber: 4,
      name: "Ms. Vaishnavi",
      designation: "Head Superintendent Manager, Kiran Singh Foundation",
      category: "hsm",
      isHighlighted: true,
    },
    {
      serialNumber: 5,
      name: "Ms. Prateeksha Pandey",
      designation: "Head Superintendent Manager, Kiran Singh Foundation",
      category: "hsm",
      isHighlighted: true,
    },
    {
      serialNumber: 6,
      name: "Ms. Navyanshi Dwivedi",
      designation: "Deputy Registrar, Kiran Singh Foundation",
      category: "executive_directorate",
      isHighlighted: true,
    },
    {
      serialNumber: 7,
      name: "Mr. Vedant Agarwal",
      designation: "Head Superintendent Manager, Kiran Singh Foundation",
      category: "hsm",
      isHighlighted: true,
    },
    {
      serialNumber: 8,
      name: "Ms. Shubhangi Singh",
      designation: "Head Superintendent Manager, Kiran Singh Foundation",
      category: "hsm",
      isHighlighted: true,
    },
    {
      serialNumber: 9,
      name: "Ms. Stuti Dwivedi",
      designation: "Designing Head, Kiran Singh Foundation",
      category: "wing_head",
      isHighlighted: true,
    },
    { serialNumber: 10, name: "Ms. Luvleen Kaur Puri", category: "student_scholar" },
    { serialNumber: 11, name: "Ms. Navleen Kaur Puri", category: "student_scholar" },
    { serialNumber: 12, name: "Ms. Bhavya Singh", category: "student_scholar" },
    { serialNumber: 13, name: "Ms. Swarnima Singh", category: "student_scholar" },
    { serialNumber: 14, name: "Ms. Anwesha Sinha", category: "student_scholar" },
    { serialNumber: 15, name: "Ms. Yashi Singh", category: "student_scholar" },
    { serialNumber: 16, name: "Ms. Shubhi Singh", category: "student_scholar" },
    { serialNumber: 17, name: "Ms. Vanya Singh", category: "student_scholar" },
    { serialNumber: 18, name: "Ms. Varnika Mishra", category: "student_scholar" },
    { serialNumber: 19, name: "Ms. Aarya Srivastava", category: "student_scholar" },
    { serialNumber: 20, name: "Ms. Stuti Singh", category: "student_scholar" },
    { serialNumber: 21, name: "Ms. Parinita Bhushan", category: "student_scholar" },
    { serialNumber: 22, name: "Ms. Mansi Raj Purwar", category: "student_scholar" },
    { serialNumber: 23, name: "Ms. Annanya Arora", category: "student_scholar" },
    { serialNumber: 24, name: "Ms. Aleen Chaurasia", category: "student_scholar" },
    { serialNumber: 25, name: "Mr. Saksham Agrawal", category: "student_scholar" },
    { serialNumber: 26, name: "Mr. Heramb Mishra", category: "student_scholar" },
    { serialNumber: 27, name: "Mr. Karan Pal", category: "student_scholar" },
    { serialNumber: 28, name: "Mr. Vasav Mishra", category: "student_scholar" },
    { serialNumber: 29, name: "Mr. Anadi Ratan Srivastava", category: "student_scholar" },
    { serialNumber: 30, name: "Mr. Yashaswa Singh", category: "student_scholar" },
    { serialNumber: 31, name: "Mr. Shaurya Pratap Singh", category: "student_scholar" },
    { serialNumber: 32, name: "Ms. Aasheersha Tiwari", category: "student_scholar" },
  ],
};

// ============================================================================
// 15. OFFICIAL SANCTIONED EXPENSE REPORT: 2ND WINTER INTERNSHIP PROGRAM (2026–27)
// Executed & Signed by Secretary Shri Anuj Kumar Singh on 11/11/26 (Order Forms 1 & 2)
// Total Sanctioned Expenditure: ₹1,11,600 (Page 1: ₹91,900 + Page 2: ₹19,700)
// ============================================================================

export const WINTER_INTERNSHIP_2026_27_SANCTIONED_EXPENSES: WinterInternshipExpenseReport = {
  title: "Sanctioned Expense Report: 2nd Winter Internship Program & Closing Ceremony",
  institutionMasthead: "Kiran Singh Foundation",
  motto: "A journey from Struggle to Enlightenment",
  padFormType: "Lakhani Vardaan Official Order Form",
  legalTrustRef: "Trust registered under the Indian Trust Act of 1882 • PAN: AAGTK3961N",
  totalSanctionedAmount: 111600,
  page1Subtotal: 91900,
  page2Subtotal: 19700,
  currency: "INR",
  sanctionDate: "2026-11-11",
  sanctionDateFormatted: "11/11/2026 (11th November 2026)",
  signatory: "Shri Anuj Kumar Singh",
  signatoryDesignation: "Secretary, Kiran Singh Foundation",
  totalStudentStrength: 30,
  programCommencementDate: "16th November 2026",
  programClosingCeremonyDate: "3rd January 2027",
  primeFocus:
    "Divide students into teams and provide them opportunities to develop a solid research and development wing so that their research and speaking capability can be enhanced.",
  valediction: "Jai Hind",
  scannedDocuments: {
    page1Url: "/images/events/winter-2026-27/sanctioned-order-form-page-1.jpg",
    page2Url: "/images/events/winter-2026-27/sanctioned-order-form-page-2.jpg",
    page1Alt:
      "Sanctioned Order Form Page 1: Certificates, Hotel, Trophies, Banners, Sound (Subtotal: ₹91,900)",
    page2Alt:
      "Sanctioned Order Form Page 2: 30-Student Stipends, Bouquets, Garlands, Contingencies (Subtotal: ₹19,700, Grand Total: ₹1,11,600) signed by Secretary Anuj Singh on 11/11/26",
  },
  categories: [
    {
      category: "hospitality",
      categoryLabel: "Banquet & Venue Hospitality",
      totalAmount: 64000,
      itemCount: 1,
      percentageOfBudget: 57.35,
      description: "Banquet hall catering, dining and hospitality for 80 attendees and dignitaries.",
    },
    {
      category: "awards_printing",
      categoryLabel: "Awards, Mementos & Citations",
      totalAmount: 15900,
      itemCount: 4,
      percentageOfBudget: 14.25,
      description: "Trophies, honour mementos, embossed certificates, and letters of appreciation.",
    },
    {
      category: "stipends",
      categoryLabel: "Scholar Leadership & Intern Stipends",
      totalAmount: 12200,
      itemCount: 4,
      percentageOfBudget: 10.93,
      description: "Direct merit stipends for 30 scholars including Registrar, Dy. Registrar, and 4 HSMs.",
    },
    {
      category: "av_production",
      categoryLabel: "Audio-Visual & Event Production",
      totalAmount: 12000,
      itemCount: 2,
      percentageOfBudget: 10.75,
      description: "Professional sound system, microphones, ceremonial music setup, and stage banners.",
    },
    {
      category: "protocols_contingency",
      categoryLabel: "Dignitary Protocols & Contingencies",
      totalAmount: 7500,
      itemCount: 3,
      percentageOfBudget: 6.72,
      description: "VVIP welcome bouquets, traditional garlands, and emergency logistical contingencies.",
    },
  ],
  items: [
    // Page 1 Line Items
    {
      id: "exp-p1-01",
      page: 1,
      category: "awards_printing",
      categoryLabel: "Awards, Mementos & Citations",
      articleName: "Certificate Printing",
      quantityOrHeadcount: "50 Certificates",
      unitRate: "₹9 each",
      amount: 450,
      remarks: "₹450",
    },
    {
      id: "exp-p1-02",
      page: 1,
      category: "awards_printing",
      categoryLabel: "Awards, Mementos & Citations",
      articleName: "Letter of Appreciation Printing",
      quantityOrHeadcount: "50 Letters",
      unitRate: "₹9 each",
      amount: 450,
      remarks: "₹450",
    },
    {
      id: "exp-p1-03",
      page: 1,
      category: "hospitality",
      categoryLabel: "Banquet & Venue Hospitality",
      articleName: "Hotel Cost (Banquet & Catering)",
      quantityOrHeadcount: "80 People",
      unitRate: "₹800 each",
      amount: 64000,
      remarks: "₹64,000",
    },
    {
      id: "exp-p1-04",
      page: 1,
      category: "awards_printing",
      categoryLabel: "Awards, Mementos & Citations",
      articleName: "Trophy & Memento Cost",
      quantityOrHeadcount: "6 Trophies",
      unitRate: "₹1,500 each",
      amount: 9000,
      remarks: "₹9,000",
    },
    {
      id: "exp-p1-05",
      page: 1,
      category: "awards_printing",
      categoryLabel: "Awards, Mementos & Citations",
      articleName: "Honour Memento",
      quantityOrHeadcount: "30 Pieces",
      unitRate: "₹200 each",
      amount: 6000,
      remarks: "₹6,000",
    },
    {
      id: "exp-p1-06",
      page: 1,
      category: "av_production",
      categoryLabel: "Audio-Visual & Event Production",
      articleName: "Banner & Printing Cost",
      quantityOrHeadcount: "Stage & Venue Backdrops",
      unitRate: "₹5,000 lump sum",
      amount: 5000,
      remarks: "₹5,000",
    },
    {
      id: "exp-p1-07",
      page: 1,
      category: "av_production",
      categoryLabel: "Audio-Visual & Event Production",
      articleName: "Mike & Musical System Cost",
      quantityOrHeadcount: "PA Rig & Music Equipment",
      unitRate: "₹7,000 lump sum",
      amount: 7000,
      remarks: "₹7,000",
    },

    // Page 2 Line Items
    {
      id: "exp-p2-01",
      page: 2,
      category: "stipends",
      categoryLabel: "Scholar Leadership & Intern Stipends",
      articleName: "Registrar Stipend",
      quantityOrHeadcount: "1 Officer (Registrar)",
      unitRate: "₹1,200 honorarium",
      amount: 1200,
      remarks: "1200",
    },
    {
      id: "exp-p2-02",
      page: 2,
      category: "stipends",
      categoryLabel: "Scholar Leadership & Intern Stipends",
      articleName: "Dy. Registrar Stipend",
      quantityOrHeadcount: "1 Officer (Dy. Registrar)",
      unitRate: "₹1,000 honorarium",
      amount: 1000,
      remarks: "1,000",
    },
    {
      id: "exp-p2-03",
      page: 2,
      category: "stipends",
      categoryLabel: "Scholar Leadership & Intern Stipends",
      articleName: "Head Superintendent Managers (4 HSMs) Stipends",
      quantityOrHeadcount: "4 HSMs (Team Commanders)",
      unitRate: "₹1,200 × 4",
      amount: 4800,
      remarks: "1200 × 4 = 4,800",
    },
    {
      id: "exp-p2-04",
      page: 2,
      category: "stipends",
      categoryLabel: "Scholar Leadership & Intern Stipends",
      articleName: "Student Intern Stipends",
      quantityOrHeadcount: "26 Scholars",
      unitRate: "₹200 each",
      amount: 5200,
      remarks: "₹5,200",
    },
    {
      id: "exp-p2-05",
      page: 2,
      category: "protocols_contingency",
      categoryLabel: "Dignitary Protocols & Contingencies",
      articleName: "Bouquet Cost",
      quantityOrHeadcount: "6 Bouquets",
      unitRate: "₹250 each",
      amount: 1500,
      remarks: "₹1,500",
    },
    {
      id: "exp-p2-06",
      page: 2,
      category: "protocols_contingency",
      categoryLabel: "Dignitary Protocols & Contingencies",
      articleName: "Ceremonial Garlands",
      quantityOrHeadcount: "Dignitary Welcomes",
      unitRate: "₹1,000 lump sum",
      amount: 1000,
      remarks: "₹1,000",
    },
    {
      id: "exp-p2-07",
      page: 2,
      category: "protocols_contingency",
      categoryLabel: "Dignitary Protocols & Contingencies",
      articleName: "Miscellaneous Contingencies",
      quantityOrHeadcount: "Logistics & Discretionary",
      unitRate: "₹5,000 lump sum",
      amount: 5000,
      remarks: "₹5,000",
    },
  ],
};

// ============================================================================
// OFFICIAL STUDENT RESEARCH & DISCUSSION TOPIC DOSSIERS (WINTER INTERNSHIP 2026–27)
// Formal Decrees KSF/DISC/2026/093, 094, 095, 096 sanctioned at Prayagraj Secretariat
// "Topic of research given to students in order to enhance their research and logical capabilities"
// ============================================================================

export interface StudentResearchTopicModule {
  step: number;
  title: string;
  focusPoint?: string;
}

export interface StudentResearchTopic {
  id: string;
  documentRef: string;
  docType: "Topic of Discussion" | "Topic of Research";
  title: string;
  themeOverview: string;
  teamCode: "Team I" | "Team II" | "Team III" | "Team IV";
  commander: {
    name: string;
    role: string;
    scholarId: string;
  };
  cohortStrength: string;
  abstractRequirement: string;
  keywordsRequirement: string;
  formattingStandard: {
    footnotes: string;
    reportFont: string;
    footnoteFont: string;
  };
  curriculumModules: StudentResearchTopicModule[];
  decreeScanUrl: string;
  sealLabel: string;
  secretariatContact: string;
  officialDomain: string;
  academicRationale: string;
}

export const STUDENT_RESEARCH_TOPIC_DOSSIERS_2026: StudentResearchTopic[] = [
  {
    id: "ksf-disc-2026-093",
    documentRef: "KSF/DISC/2026/093",
    docType: "Topic of Discussion",
    title: "Empowering Young People through Education - with Choices that Broaden their Futures",
    themeOverview:
      "A critical inquiry into Indian educational evolution, National Education Policy (NEP) 2020 systemic paradigms, and cultivation of analytical decision-making for future career trajectories.",
    teamCode: "Team I",
    commander: {
      name: "Vaishnavi",
      role: "Head Superintendent Manager (HSM, Senior Scale)",
      scholarId: "KSF-STU-013",
    },
    cohortStrength: "8 Selected Scholars",
    abstractRequirement: "300 words; Italics; Times New Roman; Font Size 12",
    keywordsRequirement: "Min - 10; Italics; Times New Roman; Font Size 12",
    formattingStandard: {
      footnotes: "Calibri, Font Size 10, Min. 10 footnotes",
      reportFont: "Times New Roman, Font Size 12",
      footnoteFont: "Calibri 10pt",
    },
    curriculumModules: [
      { step: 1, title: "INTRODUCTION", focusPoint: "Epistemological foundation & modern challenges in youth empowerment" },
      { step: 2, title: "Historical Background of the Education System in India :- A Critical Overview.", focusPoint: "From indigenous Gurukuls to Macaulay's 1835 Minute and post-independence Commissions" },
      { step: 3, title: "Levels or Stages of Education in India.", focusPoint: "Foundational, Preparatory, Middle, Secondary, and Higher Education strata" },
      { step: 4, title: "NEP, 2020 :- Educational Shift towards Change.", focusPoint: "Structural re-engineering, multidisciplinary pedagogy, and vocational mainstreaming" },
      { step: 5, title: "Making Choices Related to Career :- Requirement of Critical Thinking & Analysis.", focusPoint: "Deconstructing parental bias, herd behavior, and market volatility through logic" },
      { step: 6, title: "Education with Specialization.", focusPoint: "Deep-domain competency vs broad foundational inquiry in economic landscapes" },
      { step: 7, title: "SUGGESTIONS", focusPoint: "Actionable institutional recommendations for grassroots curriculum reform" },
      { step: 8, title: "CONCLUSION", focusPoint: "Synthesized vision for democratized, choice-driven youth empowerment" },
      { step: 9, title: "REFERENCES", focusPoint: "Standardized scholarly bibliography and institutional citations" },
    ],
    decreeScanUrl: "/images/events/winter-2026-27/research-topics/ksf-disc-2026-093-empowering-education.jpg",
    sealLabel: "KSF Approved 2026",
    secretariatContact: "+91-9670970750",
    officialDomain: "www.kiransinghfoundation.org",
    academicRationale:
      "Tasked to Team I to cultivate macro-educational policy critique, constitutional rights under Article 21A, and logical evaluation of NEP 2020 implementation bottlenecks in rural Uttar Pradesh.",
  },
  {
    id: "ksf-disc-2026-094",
    documentRef: "KSF/DISC/2026/094",
    docType: "Topic of Research",
    title: "The existing Criminal Justice System in India",
    themeOverview:
      "An empirical and statutory analysis of India's penal architecture, substantive criminal law elements, penal philosophies, systemic backlogs, and judicial remedies.",
    teamCode: "Team II",
    commander: {
      name: "Prateeksha Pandey",
      role: "Head Superintendent Manager (HSM, Senior Scale)",
      scholarId: "KSF-STU-024",
    },
    cohortStrength: "9 Selected Scholars (8 Scholars + 1 on Probation)",
    abstractRequirement: "300 words; Italics; Times New Roman; Font Size 12",
    keywordsRequirement: "Min - 10; Italics; Times New Roman; Font Size 12",
    formattingStandard: {
      footnotes: "Calibri, Font Size 10, Min. 10 footnotes",
      reportFont: "Times New Roman, Font Size 12",
      footnoteFont: "Calibri 10pt",
    },
    curriculumModules: [
      { step: 1, title: "Introduction", focusPoint: "Preamble to procedural due process and state prosecution dynamics" },
      { step: 2, title: "Historical Background of the Criminal System of India.", focusPoint: "Colonial codification (IPC 1860, CrPC 1973) and modern Bharatiya Nyaya Sanhita transitions" },
      { step: 3, title: "Elements of Crime. Explain through case laws.", focusPoint: "Mens Rea, Actus Reus, concurrence, and landmark Supreme Court precedents" },
      { step: 4, title: "Theories of Punishment.", focusPoint: "Deterrent, Retributive, Preventive, and Reformative justice jurisprudence" },
      { step: 5, title: "Current Situation of Criminal Justice System in India.", focusPoint: "Undertrial pendency, forensics infrastructure, prison overcapacity, and legal aid" },
      { step: 6, title: "Case studies related to it.", focusPoint: "Detailed longitudinal review of contentious rulings and investigative miscarriages" },
      { step: 7, title: "SUGGESTIONS", focusPoint: "Systemic reforms: police autonomy, digitised caseflow, and victim restitution" },
      { step: 8, title: "CONCLUSION", focusPoint: "Harmonizing custodial deterrence with constitutional fundamental freedoms" },
      { step: 9, title: "REFERENCES", focusPoint: "Legal law reports (AIR, SCC, SCR) and statutory enactments" },
    ],
    decreeScanUrl: "/images/events/winter-2026-27/research-topics/ksf-disc-2026-094-criminal-justice-system.jpg",
    sealLabel: "KSF Approved 2026",
    secretariatContact: "+91-9670970750",
    officialDomain: "www.kiransinghfoundation.org",
    academicRationale:
      "Assigned to Team II to develop forensic case-briefing capabilities, evidentiary precision, and constitutional scrutiny of policing under Articles 20, 21, and 22.",
  },
  {
    id: "ksf-disc-2026-095",
    documentRef: "KSF/DISC/2026/095",
    docType: "Topic of Research",
    title: "How AI is utilising our emotions to violate Right to Privacy.",
    themeOverview:
      "A frontier exploration of affective computing, predictive neural emotion-mining, biometric data exploitation, and constitutional protections under the landmark Puttaswamy privacy doctrine.",
    teamCode: "Team III",
    commander: {
      name: "Shubhangi Singh",
      role: "Head Superintendent Manager (HSM)",
      scholarId: "KSF-STU-027",
    },
    cohortStrength: "5 Selected Scholars",
    abstractRequirement: "300 words; Italics; Times New Roman; Font Size 12",
    keywordsRequirement: "Min - 10; Italics; Times New Roman; Font Size 12",
    formattingStandard: {
      footnotes: "Calibri, Font Size 10, Min. 10 footnotes",
      reportFont: "Times New Roman, Font Size 12",
      footnoteFont: "Calibri 10pt",
    },
    curriculumModules: [
      { step: 1, title: "Introduction", focusPoint: "Convergence of algorithmic surveillance and human psychological vulnerability" },
      { step: 2, title: "Historical Evolution of Artificial Intelligence and its after effects.", focusPoint: "From symbolic AI to large multimodal emotion recognition models (ERMs)" },
      { step: 3, title: "Concept of AI.", focusPoint: "Supervised classifiers, deep neural networks, and subconscious behavioral profiling" },
      { step: 4, title: "AI tools and their utility.", focusPoint: "Facial micro-expression trackers, voice stress decoders, and biometric ad-targeting" },
      { step: 5, title: "Right to Privacy. Judgement of KS Puttaswamy v. UOI", focusPoint: "Informational privacy, bodily autonomy, and proportionality tests under Article 21" },
      { step: 6, title: "Use of AI tools to understand the emotions of the citizens:-", focusPoint: "Political sentiment manipulation, targeted fear-triggering, and commercial exploitation" },
      { step: 7, title: "Working model to be explained in detail.", focusPoint: "Technical data-pipeline: sensor ingestion, latent vector mapping, and behavioural nudge" },
      { step: 8, title: "SUGGESTION", focusPoint: "Digital Personal Data Protection (DPDP) enforcement, algorithmic auditing, and consent fences" },
      { step: 9, title: "CONCLUSION", focusPoint: "Guarding sovereign cognitive freedom against invasive corporate and state surveillance" },
      { step: 10, title: "REFERENCES", focusPoint: "International tech-ethics treaties, Supreme Court judgments, and computer science papers" },
    ],
    decreeScanUrl: "/images/events/winter-2026-27/research-topics/ksf-disc-2026-095-ai-emotions-right-to-privacy.jpg",
    sealLabel: "KSF Approved 2026",
    secretariatContact: "+91-9670970750",
    officialDomain: "www.kiransinghfoundation.org",
    academicRationale:
      "Mobilized for Team III to master contemporary digital jurisprudence, affective computing architectures, and legal advocacy defending cognitive privacy.",
  },
  {
    id: "ksf-disc-2026-096",
    documentRef: "KSF/DISC/2026/096",
    docType: "Topic of Research",
    title: "Mind of a politician to face a crisis situation",
    themeOverview:
      "A comparative statecraft study examining political psychology during acute crises, contrasting bureaucratic rote-learning with seasoned grassroots field experience in real-time governance.",
    teamCode: "Team IV",
    commander: {
      name: "Vedant Agrawal",
      role: "Head Superintendent Manager (HSM)",
      scholarId: "KSF-STU-001",
    },
    cohortStrength: "3 Selected Scholars",
    abstractRequirement: "300 words; Italics; Times New Roman; Font Size 12",
    keywordsRequirement: "Min - 10; Italics; Times New Roman; Font Size 12",
    formattingStandard: {
      footnotes: "Calibri, Font Size 10, Min. 10 footnotes",
      reportFont: "Times New Roman, Font Size 12",
      footnoteFont: "Calibri 10pt",
    },
    curriculumModules: [
      { step: 1, title: "Introduction", focusPoint: "The psychology of crisis command, accountability pressure, and institutional survival" },
      { step: 2, title: "Evolution of Politics and its role in Indian Society.", focusPoint: "From ancient Arthashastra Rajadharma to democratic coalition statecraft" },
      { step: 3, title: "Politics in India:- Pre-independence era and post-independence era.", focusPoint: "Freedom struggle moral authority vs modern electoral administrative compulsions" },
      { step: 4, title: "Mind of a politician:- How it is different from an ordinary man.", focusPoint: "Risk tolerance, political calculus, strategic ambiguity, and narrative resilience" },
      { step: 5, title: "Role of Politics in India.", focusPoint: "Resource allocation, caste mediation, regional aspirations, and institutional equilibrium" },
      { step: 6, title: "Facing a crisis situation:- Study of reaction given by an ordinary citizen and a politician.", focusPoint: "Panic vs calculated response; emotional immediacy vs long-term constituency impact" },
      { step: 7, title: "Difference between Rote Learning and Grassroot level experience. Impact on decision making.", focusPoint: "Why textbook theoretical models fail in disaster triage where lived community instinct succeeds" },
      { step: 8, title: "SUGGESTION", focusPoint: "Institutionalizing mandatory grassroots internships for civil servants and civic leaders" },
      { step: 9, title: "CONCLUSION", focusPoint: "Synthesizing empathetic statesmanship with resolute crisis management" },
      { step: 10, title: "REFERENCES", focusPoint: "Political science treatises, crisis debriefs, memoirs, and governance archives" },
    ],
    decreeScanUrl: "/images/events/winter-2026-27/research-topics/ksf-disc-2026-096-mind-of-politician-crisis.jpg",
    sealLabel: "KSF Approved 2026",
    secretariatContact: "+91-9670970750",
    officialDomain: "www.kiransinghfoundation.org",
    academicRationale:
      "Challenging Team IV to probe high-stakes political sociology, strategic psychological resilience, and the epistemological superiority of grassroots field practice over rote theory.",
  },
];

// ============================================================================
// OFFICIAL SCHOLAR & OFFICER TESTIMONIALS (KSF STUDENT WELFARE WING)
// Decrees KSF/DISC/2026/099, 100, 101 and KSF/TEST/2026/103 Stamped with KSF Approved 2026
// ============================================================================

export interface ScholarTestimonial {
  id: string;
  documentRef: string;
  authorName: string;
  authorRole: string;
  authorAffiliation: string;
  pullQuote: string;
  fullStatement: string[];
  decreeScanUrl: string;
  sealLabel: string;
  secretariatContact: string;
  officialDomain: string;
  teamCode?: "Team I" | "Team II" | "Team III" | "Team IV";
}

export const OFFICIAL_SCHOLAR_TESTIMONIALS_2026: ScholarTestimonial[] = [
  {
    id: "ksf-test-099",
    documentRef: "KSF/DISC/2026/099",
    authorName: "Ms. Luvleen Kaur Puri",
    authorRole: "Scholar & Member, Designing Committee",
    authorAffiliation: "Kiran Singh Foundation (Student Welfare) Wing",
    teamCode: "Team III",
    pullQuote:
      "The foundation's visionary commitment to uplifting students through education while simultaneously championing animal welfare is genuinely inspiring.",
    fullStatement: [
      "Kiran Singh Foundation has been an important part of my journey and has given me many opportunities to learn and grow. It is not just a foundation but a place where I have gained valuable experiences and learned important life lessons.",
      "The foundation's visionary commitment to uplifting students through education while simultaneously championing animal welfare is genuinely inspiring.",
      "My integration into KSF has illuminated the profound significance of cultivating kindness, upholding responsibility, and contributing meaningfully to the broader community.",
      "The diverse array of sessions and activities has enabled me to examine various scenarios through a multifaceted lens.",
      "I have cultivated the ability to articulate my own ideas, actively engage with the perspectives of others, and fully appreciate the vital role of collaboration.",
      "Furthermore, I have come to recognize that genuine growth is cultivated through the acceptance of one's errors, the assimilation of critical feedback, and the resilience required to surmount adversity.",
      "I am convinced that the foundation establlishes a platform enabling students to unearth their inherent potential. I remain deeply appreciative of the experiences, mentorship, and prospects I have been afforded within this environment. I look forward to persisting in my own education, making meaningful contributions, and remaining an integral participant in the foundation's future trajectory.",
    ],
    decreeScanUrl: "/images/testimonials/ksf-testimonial-099-luvleen-kaur-puri.jpg",
    sealLabel: "KSF Approved 2026",
    secretariatContact: "+91-9670970750",
    officialDomain: "www.kiransinghfoundation.org",
  },
  {
    id: "ksf-test-100",
    documentRef: "KSF/DISC/2026/100",
    authorName: "Shubhangi Singh",
    authorRole: "Head Superintendent Manager (HSM)",
    authorAffiliation: "Team III Commander & Senior Leadership, Kiran Singh Foundation",
    teamCode: "Team III",
    pullQuote:
      "No matter the setbacks, we have always come together, found ways to bounce back, and continued giving our best. I believe that resilience is one of the foundation's greatest strengths.",
    fullStatement: [
      "I joined the Kiran Singh Foundation around December 2025, and completed my first summer internship as a Team Leader. Over this journey, I have had the opportunity to witness the foundation grow, evolve, and overcome various challenges.",
      "Working with the foundation has been a truly enriching experience. It has taught me the importance of time management, teamwork, collaboration, and working with people from different teams. More than just an organisation, the foundation provides us with an opportunity to explore our potential, understand different fields of work, and discover where our interests and strengths lie.",
      "One of the most valuable aspects of this journey has been the regular feedback and reports we receive. They help us identify areas where we need improvement, understand what can be done better, and recognise the scope for further growth. This continuous process has also helped me develop my communication, research, public speaking, and strengths lie.",
      "An experience that particularly stands out to me is the foundation's ability to remain strong despite the challenges it has faced. No matter the setbacks, we have always come together, found ways to bounce back, and continued giving our best.",
      "I believe that resilience is one of the foundation's greatest strengths. I am grateful to be a part of this journey, and I look forward to learning, growing, contributing, and continuing to give my best to the Kiran Singh Foundation.",
    ],
    decreeScanUrl: "/images/testimonials/ksf-testimonial-100-shubhangi-singh-hsm.jpg",
    sealLabel: "KSF Approved 2026",
    secretariatContact: "+91-9670970750",
    officialDomain: "www.kiransinghfoundation.org",
  },
  {
    id: "ksf-test-101",
    documentRef: "KSF/DISC/2026/101",
    authorName: "Stuti Dwivedi",
    authorRole: "Head, Designing Committee",
    authorAffiliation: "Creative Directorate & Student Welfare Wing, Kiran Singh Foundation",
    teamCode: "Team III",
    pullQuote:
      "What I appreciate most about the foundation is the sense of teamwork, encouragement and belonging it creates... It has really helped me explore my abilities and built a lot of confidence.",
    fullStatement: [
      "Being a part of the Foundation has been a really meaningful experience for me. What I appreciate most about the foundation is the sense of teamwork, encouragement and belonging it creates. Being associated with it has helped me understand the importance of working together towards a common purpose.",
      "Also it has really helped me explore my abilities and built a lot of confidence.",
      "I hope to continue being a part of this journey and contribute even more in the future.",
    ],
    decreeScanUrl: "/images/testimonials/ksf-testimonial-101-stuti-dwivedi-dc-head.jpg",
    sealLabel: "KSF Approved 2026",
    secretariatContact: "+91-9670970750",
    officialDomain: "www.kiransinghfoundation.org",
  },
  {
    id: "ksf-test-103",
    documentRef: "KSF/TEST/2026/103",
    authorName: "Ms. Navleen Kaur Puri",
    authorRole: "Scholar & Member, Designing Committee",
    authorAffiliation: "Team II & Creative Directorate, Kiran Singh Foundation",
    teamCode: "Team II",
    pullQuote:
      "Through various sessions and activities, I have gradually overcome my hesitation and become more comfortable expressing my thoughts in front of others. It has taught me the importance of courage, consistency and continuous learning.",
    fullStatement: [
      "My journey with the Kiran Singh Foundation has been a truly enriching and meaningful experience. It has provided me with opportunities to learn something new every day and discover my potential. The foundation has played an important role in building my confidence, especially in public speaking.",
      "Through various sessions and activities, I have gradually overcome my hesitation and become more comfortable expressing my thoughts in front of others. It has helped me improve my communication skills, develop a positive attitude and become more confident.",
      "I have also had the opportunity to interact with inspiring people and foundation encourages us to step out of our comfort zones, explore new opportunities and belive in ourselves. It has taught me the importance of courage, consistency and continuous learning.",
      "More than just an organisation, It has been a platform for personal growth and self-discovery. I am truly grateful for the guidance, encouragement and opportunities it has provided me.",
    ],
    decreeScanUrl: "/images/testimonials/ksf-testimonial-103-navleen-kaur-puri.jpg",
    sealLabel: "KSF Approved 2026",
    secretariatContact: "+91-9670970750",
    officialDomain: "www.kiransinghfoundation.org",
  },
];

// ============================================================================
// OFFICIAL FOUNDATION COMMITTEES (CREATIVE & STRATEGIC DIRECTORATE)
// Official Broadsheet Decrees ratified by Kiran Singh Foundation Secretariat
// ============================================================================

export interface FoundationCommitteeMember {
  name: string;
  role: string;
  stageMoment?: string;
  photoUrl?: string;
}

export interface FoundationCommittee {
  id: string;
  name: string;
  code: string;
  headName: string;
  headRole: string;
  headStageMoment: string;
  headPhotoUrl?: string;
  members: FoundationCommitteeMember[];
  posterUrl: string;
  mandate: string;
  secretariatContact: string;
}

export const OFFICIAL_COMMITTEES_2026: FoundationCommittee[] = [
  {
    id: "ksf-comm-designing",
    name: "Designing Committee",
    code: "DC",
    headName: "Ms. Stuti Dwivedi",
    headRole: "Designing Head, Kiran Singh Foundation",
    headStageMoment: "Conferring live musical synthesizer performance on Casio keyboard during foundation convocation assembly",
    headPhotoUrl: "/images/office-bearers/stuti-dwivedi.jpg",
    members: [
      {
        name: "Ms. Navleen Kaur Puri",
        role: "Member, DC, KSF",
        stageMoment: "Addressing foundation convocation at the ceremonial lectern",
      },
      {
        name: "Ms. Luvleen Kaur Puri",
        role: "Member, Designing Committee, KSF",
        stageMoment: "Addressing foundation convocation at the ceremonial floral podium into microphone",
        photoUrl: "/images/events/winter-2026/memento-presentation-luvleen-kaur.jpg",
      },
      {
        name: "Mr. Shaurya Pratap Singh",
        role: "Member, DC, KSF",
        stageMoment: "Receiving official framed decree memento on stage alongside Directorate Secretary Mr. Anuj Kumar Singh",
      },
    ],
    posterUrl: "/images/hierarchy/posters/ksf-designing-committee-poster.jpg",
    mandate:
      "Official creative and visual communications directorate of Kiran Singh Foundation. Responsible for graphic decrees, typography standards, convocation visual media, stage design architecture, and academic exhibition boards.",
    secretariatContact: "+91-9670970750",
  },
];

// ============================================================================
// OFFICIAL TEAM OPERATIONAL HIERARCHY POSTERS (GRAPHIC BROADSHEETS)
// Color Decrees with Stage Convocation Photographs Ratified by Secretariat
// ============================================================================

export interface TeamHierarchyPoster {
  teamCode: "Team I" | "Team II" | "Team III" | "Team IV";
  teamTitle: string;
  commanderName: string;
  commanderRole: string;
  convocationMoment: string;
  deployedScholars: string[];
  posterUrl: string;
  secretariatContact: string;
}

export const OFFICIAL_TEAM_POSTERS_2026: TeamHierarchyPoster[] = [
  {
    teamCode: "Team I",
    teamTitle: "Socio-Legal Research & Legislative Analysis",
    commanderName: "Vaishnavi (HSM)",
    commanderRole: "Head Superintendent Manager (Senior Scale)",
    convocationMoment: "Vaishnavi formally receiving the championship trophy cup from dignitary at convocation podium",
    deployedScholars: [
      "Ms. Aarya Srivastava",
      "Ms. Anwesha Sinha",
      "Ms. Swarnima Singh",
      "Mr. Karan Pal",
      "Ms. Annanya Arora",
      "Ms. Vanya Singh",
      "Ms. Shubhi Singh",
    ],
    posterUrl: "/images/hierarchy/posters/ksf-team-1-hierarchy-poster.jpg",
    secretariatContact: "+91-9670970750",
  },
  {
    teamCode: "Team II",
    teamTitle: "Public Policy & Judicial Redressal",
    commanderName: "Ms. Prateeksha Pandey (HSM)",
    commanderRole: "Head Superintendent Manager (Senior Scale)",
    convocationMoment: "Ms. Prateeksha Pandey receiving the official framed decree and honour memento on stage",
    deployedScholars: [
      "Ms. Varnika Mishra",
      "Mr. Saksham Agrawal",
      "Mr. Yashaswa Singh",
      "Ms. Stuti Singh",
      "Ms. Navleen Kaur Puri",
      "Ms. Parinita Bhushan",
      "Ms. Aleen Chaurasia",
      "Ms. Mansi Raj Purwar",
    ],
    posterUrl: "/images/hierarchy/posters/ksf-team-2-hierarchy-poster.jpg",
    secretariatContact: "+91-9670970750",
  },
  {
    teamCode: "Team III",
    teamTitle: "Civil Liberties & Tech-Ethics Governance",
    commanderName: "Shubhangi Singh (HSM)",
    commanderRole: "Head Superintendent Manager",
    convocationMoment: "Shubhangi Singh receiving convocation shield and trophy cup on stage from distinguished trustee",
    deployedScholars: [
      "Ms. Stuti Dwivedi",
      "Ms. Luvleen Kaur Puri",
      "Ms. Yashi Singh",
      "Ms. Vaibhavi Kushwaha",
    ],
    posterUrl: "/images/hierarchy/posters/ksf-team-3-hierarchy-poster.jpg",
    secretariatContact: "+91-9670970750",
  },
  {
    teamCode: "Team IV",
    teamTitle: "Crisis Statecraft & Grassroots Administration",
    commanderName: "Mr. Vedant Agarwal (HSM)",
    commanderRole: "Head Superintendent Manager under Executive Directorate",
    convocationMoment: "Directorate presentation: Registrar Ms. Shiksha Jaiswal, Dy. Registrar Ms. Navyanshi Dwivedi, and HSM Mr. Vedant Agarwal",
    deployedScholars: [
      "Heramb Mishra",
      "Anadi R. Srivastava",
      "Shaurya P. Singh",
      "Vasav Mishra",
    ],
    posterUrl: "/images/hierarchy/posters/ksf-team-4-directorate-hierarchy-poster.jpg",
    secretariatContact: "+91-9670970750",
  },
];

export * from "./student-papers-data";
export * from "./research-blogs-data";
export * from "./international-publications-data";
export * from "./press-coverage-data";




