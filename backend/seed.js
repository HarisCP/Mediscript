const mongoose = require("mongoose");
const Prescription = require("./models/Prescription");

const MONGO_URI =
  "mongodb+srv://hariscp_db_user:oZP8Pbkj6Q9oNxXg@cluster0.mcvavwf.mongodb.net/telemedicine";

const samplePrescriptions = [
  {
    prescriptionId: "RX-2025-001",
    patientId: "PAT-1001",
    patientName: "Arun Kumar",
    doctorName: "Dr. Priya Sharma",
    diagnosis: "Seasonal Allergic Rhinitis",
    medications: [
      { name: "Cetirizine", dosage: "10mg", frequency: "Once daily" },
      { name: "Fluticasone Nasal Spray", dosage: "50mcg", frequency: "Twice daily" },
    ],
    followUpDate: "2025-08-15",
    pharmacyPreference: "Apollo",
    additionalNotes: "Avoid dust and pollen exposure. Drink plenty of water.",
    status: "open",
    issuedDate: "2025-07-01",
    consultationType: "video",
  },
  {
    prescriptionId: "RX-2025-002",
    patientId: "PAT-1002",
    patientName: "Meena Rajesh",
    doctorName: "Dr. Vikram Nair",
    diagnosis: "Type 2 Diabetes Mellitus",
    medications: [
      { name: "Metformin", dosage: "500mg", frequency: "Twice daily with meals" },
      { name: "Glimepiride", dosage: "2mg", frequency: "Once daily before breakfast" },
    ],
    followUpDate: "2025-09-10",
    pharmacyPreference: "MedPlus",
    additionalNotes: "Monitor blood sugar levels daily. Low carb diet recommended.",
    status: "closed",
    issuedDate: "2025-06-15",
    consultationType: "in-person",
  },
  {
    prescriptionId: "RX-2025-003",
    patientId: "PAT-1003",
    patientName: "Suresh Babu",
    doctorName: "Dr. Anitha Rajan",
    diagnosis: "Hypertension Stage 1",
    medications: [
      { name: "Amlodipine", dosage: "5mg", frequency: "Once daily" },
      { name: "Losartan", dosage: "50mg", frequency: "Once daily" },
    ],
    followUpDate: "2025-08-20",
    pharmacyPreference: "Netmeds",
    additionalNotes: "Reduce salt intake. Regular BP monitoring.",
    status: "open",
    issuedDate: "2025-07-10",
    consultationType: "chat",
  },
  {
    prescriptionId: "RX-2025-004",
    patientId: "PAT-1004",
    patientName: "Lakshmi Devi",
    doctorName: "Dr. Karthik Menon",
    diagnosis: "Vitamin D Deficiency",
    medications: [
      { name: "Cholecalciferol", dosage: "60,000 IU", frequency: "Once weekly for 8 weeks" },
      { name: "Calcium Carbonate", dosage: "500mg", frequency: "Twice daily" },
    ],
    followUpDate: null,
    pharmacyPreference: "1mg",
    additionalNotes: "Sun exposure for 20 min daily recommended.",
    status: "dispensed",
    issuedDate: "2025-05-20",
    consultationType: "video",
  },
  {
    prescriptionId: "RX-2025-005",
    patientId: "PAT-1005",
    patientName: "Ravi Shankar",
    doctorName: "Dr. Deepa Pillai",
    diagnosis: "Acute Bronchitis",
    medications: [
      { name: "Amoxicillin", dosage: "500mg", frequency: "Three times daily for 7 days" },
      { name: "Salbutamol Inhaler", dosage: "100mcg", frequency: "As needed" },
      { name: "Guaifenesin Syrup", dosage: "10ml", frequency: "Three times daily" },
    ],
    followUpDate: "2025-08-05",
    pharmacyPreference: "CareFirst",
    additionalNotes: "Complete the antibiotic course. Stay hydrated.",
    status: "open",
    issuedDate: "2025-07-20",
    consultationType: "video",
  },
  {
    prescriptionId: "RX-2025-006",
    patientId: "PAT-1006",
    patientName: "Priya Nataraj",
    doctorName: "Dr. Suresh Iyer",
    diagnosis: "Iron Deficiency Anemia",
    medications: [
      { name: "Ferrous Sulfate", dosage: "325mg", frequency: "Once daily on empty stomach" },
      { name: "Vitamin C", dosage: "500mg", frequency: "Once daily" },
    ],
    followUpDate: "2025-10-01",
    pharmacyPreference: "Apollo",
    additionalNotes: "Eat iron-rich foods. Avoid tea/coffee with medication.",
    status: "open",
    issuedDate: "2025-07-15",
    consultationType: "chat",
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB");

    await Prescription.deleteMany({});
    console.log("🗑️  Cleared existing prescriptions");

    await Prescription.insertMany(samplePrescriptions);
    console.log(`✅ Inserted ${samplePrescriptions.length} sample prescriptions`);

    console.log("\n📋 Sample Credentials to test:");
    samplePrescriptions.forEach((p) => {
      console.log(`  Prescription ID: ${p.prescriptionId} | Patient ID: ${p.patientId} | Status: ${p.status}`);
    });

    await mongoose.disconnect();
    console.log("\n✅ Seeding complete!");
  } catch (err) {
    console.error("❌ Seed error:", err.message);
    process.exit(1);
  }
}

seed();
