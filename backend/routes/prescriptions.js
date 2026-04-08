const express = require("express");
const router = express.Router();
const Prescription = require("../models/Prescription");
const {
  validateSearchInput,
  validateUpdateInput,
  NotFoundError,
  BusinessRuleError,
} = require("../middleware/validation");

// POST /api/prescriptions/search
// Search by Prescription ID + Patient ID
router.post("/search", validateSearchInput, async (req, res, next) => {
  try {
    const { prescriptionId, patientId } = req.body;

    const prescription = await Prescription.findOne({
      prescriptionId: prescriptionId.trim().toUpperCase(),
      patientId: patientId.trim().toUpperCase(),
    });

    if (!prescription) {
      throw new NotFoundError(
        "No prescription found matching the provided Prescription ID and Patient ID."
      );
    }

    // Store in session
    req.session.lastSearchedPrescription = prescription._id.toString();

    res.json({
      success: true,
      data: prescription,
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/prescriptions/update/:prescriptionId
// Update only allowed fields, only when status is "open"
router.put("/update/:prescriptionId", validateUpdateInput, async (req, res, next) => {
  try {
    const { prescriptionId } = req.params;
    const { patientId, followUpDate, pharmacyPreference, additionalNotes } = req.body;

    // Fetch the record
    const prescription = await Prescription.findOne({
      prescriptionId: prescriptionId.trim().toUpperCase(),
      patientId: patientId.trim().toUpperCase(),
    });

    if (!prescription) {
      throw new NotFoundError(
        "Prescription record not found. Cannot perform update."
      );
    }

    // Business Rule: Only allow updates when status is "open"
    if (prescription.status !== "open") {
      throw new BusinessRuleError(
        `Update not permitted. This prescription has status "${prescription.status}". Only prescriptions with status "open" can be modified.`
      );
    }

    // Apply only the permitted field updates
    if (followUpDate !== undefined) {
      prescription.followUpDate = followUpDate.trim() === "" ? null : followUpDate.trim();
    }
    if (pharmacyPreference !== undefined) {
      prescription.pharmacyPreference = pharmacyPreference;
    }
    if (additionalNotes !== undefined) {
      prescription.additionalNotes = additionalNotes.trim();
    }

    await prescription.save();

    res.json({
      success: true,
      message: "Prescription updated successfully.",
      data: prescription,
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/prescriptions/all — for dev/debug only
router.get("/all", async (req, res, next) => {
  try {
    const all = await Prescription.find({}).select("prescriptionId patientId patientName status");
    res.json({ success: true, data: all });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
