const mongoose = require("mongoose");

const prescriptionSchema = new mongoose.Schema(
  {
    prescriptionId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    patientId: {
      type: String,
      required: true,
      trim: true,
    },
    patientName: {
      type: String,
      required: true,
    },
    doctorName: {
      type: String,
      required: true,
    },
    diagnosis: {
      type: String,
      required: true,
    },
    medications: [
      {
        name: String,
        dosage: String,
        frequency: String,
      },
    ],
    // Editable fields (only when status is "open")
    followUpDate: {
      type: String,
      default: null,
    },
    pharmacyPreference: {
      type: String,
      enum: ["Apollo", "MedPlus", "Netmeds", "1mg", "CareFirst", "LocalPharmacy"],
      default: "LocalPharmacy",
    },
    additionalNotes: {
      type: String,
      default: "",
    },
    // Status controls editability
    status: {
      type: String,
      enum: ["open", "closed", "dispensed", "expired"],
      default: "open",
    },
    issuedDate: {
      type: String,
      required: true,
    },
    consultationType: {
      type: String,
      enum: ["video", "chat", "in-person"],
      default: "video",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Prescription", prescriptionSchema);
