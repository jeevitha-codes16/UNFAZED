const validateClientIntake = (intake) => {
  const errors = [];

  if (!intake || typeof intake !== "object" || Array.isArray(intake)) {
    return {
      isValid: false,
      errors: ["Invalid intake information."],
    };
  }

  if (
    typeof intake.clientName !== "string" ||
    !intake.clientName.trim()
  ) {
    errors.push("Client name is required.");
  }

  if (
    typeof intake.email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(intake.email.trim())
  ) {
    errors.push("Please enter a valid email address.");
  }

  if (
    typeof intake.reasonForVisit !== "string" ||
    !intake.reasonForVisit.trim()
  ) {
    errors.push("Reason for visit is required.");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

module.exports = { validateClientIntake };