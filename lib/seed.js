/* Seed data — source of truth is the EventOS prototype. */
export const EVENT = {
  name: "Poultry Value Chain Training Workshop",
  org: "FAO Ethiopia · UN JP UPLIFT",
  location: "Adama, Oromia",
  dates: "18–20 Aug 2026",
  daysToGo: 42,
  capacity: 150,
  donor: "SDG Fund",
};

export const seedParticipants = [
  { id: "P-001", name: "Abebe Tadesse", org: "Kersa Woreda Ag. Office", role: "Extension Officer", status: "checked-in", woreda: "Kersa" },
  { id: "P-002", name: "Sara Mohammed", org: "Negele Arsi Coop Union", role: "Cooperative Lead", status: "registered", woreda: "Negele Arsi" },
  { id: "P-003", name: "Daniel Girma", org: "Oromia BoA", role: "Livestock Specialist", status: "checked-in", woreda: "Adama" },
  { id: "P-004", name: "Hanan Yusuf", org: "Women Poultry Group", role: "Producer", status: "registered", woreda: "Kersa" },
  { id: "P-005", name: "Tesfaye Bekele", org: "UNIDO", role: "Value Chain Advisor", status: "confirmed", woreda: "Addis Ababa" },
  { id: "P-006", name: "Meseret Alemu", org: "Feed Supplier Assn.", role: "Vendor Rep", status: "registered", woreda: "Adama" },
  { id: "P-007", name: "Yonas Haile", org: "UNCDF", role: "Finance Specialist", status: "confirmed", woreda: "Addis Ababa" },
  { id: "P-008", name: "Almaz Worku", org: "Negele Arsi Health Post", role: "Community Facilitator", status: "registered", woreda: "Negele Arsi" },
];

export const seedBudget = [
  { cat: "Venue & conference package", planned: 4500, actual: 4200 },
  { cat: "Participant travel (DSA)", planned: 9000, actual: 9850 },
  { cat: "Accommodation", planned: 6000, actual: 5400 },
  { cat: "Training materials & printing", planned: 1200, actual: 980 },
  { cat: "Facilitators & interpreters", planned: 2800, actual: 2800 },
  { cat: "Catering (3 days)", planned: 3600, actual: 3100 },
  { cat: "Visibility & banners", planned: 700, actual: 940 },
];

export const seedTasks = [
  { id: 1, title: "Confirm venue contract & LOA", owner: "Operations", due: "Jul 12", status: "done" },
  { id: 2, title: "Finalize participant list with woredas", owner: "M&E", due: "Jul 18", status: "doing" },
  { id: 3, title: "Deploy KoBo registration form", owner: "M&E", due: "Jul 20", status: "doing" },
  { id: 4, title: "Send invitation letters to BoA", owner: "Admin", due: "Jul 22", status: "todo" },
  { id: 5, title: "Book facilitator flights", owner: "Travel", due: "Jul 28", status: "todo" },
  { id: 6, title: "Print visibility banners (donor logos)", owner: "Comms", due: "Aug 05", status: "todo" },
  { id: 7, title: "Pre-event attendance prediction review", owner: "Analytics Agent", due: "Aug 10", status: "todo" },
];

export const seedFeed = [
  { t: "09:42", who: "Sponsor Agent", msg: "Drafted outreach email to 3 potential co-funders for the field day component." },
  { t: "09:15", who: "Finance Agent", msg: "Flagged participant travel line at 109% of plan. Review recommended." },
  { t: "08:50", who: "Operations Agent", msg: "Reminder sent: KoBo registration form due in 6 days." },
  { t: "08:30", who: "Analytics Agent", msg: "Attendance forecast updated: 128 of 150 expected (85%)." },
  { t: "Yesterday", who: "Marketing Agent", msg: "Generated invitation copy in English and Afaan Oromo for review." },
];
