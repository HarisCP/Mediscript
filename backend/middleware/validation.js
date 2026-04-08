// Server-side validation middleware using exception handling

class ValidationError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.name = "ValidationError";
    this.statusCode = statusCode;
  }
}

class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.name = "NotFoundError";
    this.statusCode = 404;
  }
}

class BusinessRuleError extends Error {
  constructor(message) {
    super(message);
    this.name = "BusinessRuleError";
    this.statusCode = 403;
  }
}

// Validate search inputs
function validateSearchInput(req, res, next) {
  try {
    const { prescriptionId, patientId } = req.body;

    if (!prescriptionId || !prescriptionId.trim()) {
      throw new ValidationError("Prescription ID is required.");
    }
    if (!patientId || !patientId.trim()) {
      throw new ValidationError("Patient ID is required.");
    }

    const rxPattern = /^RX-\d{4}-\d{3,6}$/i;
    if (!rxPattern.test(prescriptionId.trim())) {
      throw new ValidationError(
        "Invalid Prescription ID format. Expected format: RX-YYYY-NNN (e.g., RX-2025-001)"
      );
    }

    const patPattern = /^PAT-\d{3,6}$/i;
    if (!patPattern.test(patientId.trim())) {
      throw new ValidationError(
        "Invalid Patient ID format. Expected format: PAT-NNNN (e.g., PAT-1001)"
      );
    }

    next();
  } catch (err) {
    next(err);
  }
}

// Validate update inputs and business rules
function validateUpdateInput(req, res, next) {
  try {
    const { followUpDate, pharmacyPreference, additionalNotes } = req.body;

    const allowedPharmacies = ["Apollo", "MedPlus", "Netmeds", "1mg", "CareFirst", "LocalPharmacy"];

    if (pharmacyPreference && !allowedPharmacies.includes(pharmacyPreference)) {
      throw new ValidationError(
        `Invalid pharmacy. Choose from: ${allowedPharmacies.join(", ")}`
      );
    }

    if (followUpDate && followUpDate.trim() !== "") {
      const date = new Date(followUpDate);
      if (isNaN(date.getTime())) {
        throw new ValidationError("Invalid follow-up date format.");
      }
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (date < today) {
        throw new ValidationError("Follow-up date cannot be in the past.");
      }
    }

    if (additionalNotes && additionalNotes.length > 500) {
      throw new ValidationError("Additional notes cannot exceed 500 characters.");
    }

    next();
  } catch (err) {
    next(err);
  }
}

// Global error handler
function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const errorType = err.name || "ServerError";

  res.status(statusCode).json({
    success: false,
    errorType,
    message: err.message || "An unexpected server error occurred.",
  });
}

module.exports = {
  validateSearchInput,
  validateUpdateInput,
  errorHandler,
  ValidationError,
  NotFoundError,
  BusinessRuleError,
};
