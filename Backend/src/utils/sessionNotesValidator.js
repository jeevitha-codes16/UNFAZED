
const validateSessionNotes = (notes) => {
  const errors = [];

  if (
    !notes ||
    typeof notes !== "object" ||
    Array.isArray(notes)
  ) {
    return {
      isValid: false,
      errors: ["Invalid session notes information."],
    };
  }

  if (
    typeof notes.sessionDate !== "string" ||
    Number.isNaN(Date.parse(notes.sessionDate))
  ) {
    errors.push("A valid session date is required.");
  }

  if (
    typeof notes.summary !== "string" ||
    !notes.summary.trim()
  ) {
    errors.push("Session summary is required.");
  } else if (notes.summary.trim().length > 5000) {
    errors.push("Session summary cannot exceed 5000 characters.");
  }

  if (
    notes.observations !== undefined &&
    typeof notes.observations !== "string"
  ) {
    errors.push("Observations must be text.");
  } else if (
    typeof notes.observations === "string" &&
    notes.observations.length > 3000
  ) {
    errors.push("Observations cannot exceed 3000 characters.");
  }

  if (
    notes.followUpRequired !== undefined &&
    typeof notes.followUpRequired !== "boolean"
  ) {
    errors.push("Follow-up status must be true or false.");
  }

  if (
    notes.followUpDate !== undefined &&
    notes.followUpDate !== null &&
    (
      typeof notes.followUpDate !== "string" ||
      Number.isNaN(Date.parse(notes.followUpDate))
    )
  ) {
    errors.push("Follow-up date must be valid.");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

module.exports = { validateSessionNotes };
