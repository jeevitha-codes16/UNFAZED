const validateTherapistProfile = (profile) => {
  const errors = [];

  if (!profile || typeof profile !== "object" || Array.isArray(profile)) {
    return {
      isValid: false,
      errors: ["Invalid therapist profile information."],
    };
  }

  if (
    typeof profile.name !== "string" ||
    !profile.name.trim()
  ) {
    errors.push("Therapist name is required.");
  } else if (profile.name.trim().length > 100) {
    errors.push("Therapist name cannot exceed 100 characters.");
  }

  if (
    profile.specialization !== undefined &&
    (typeof profile.specialization !== "string" ||
      profile.specialization.trim().length > 100)
  ) {
    errors.push("Specialization must be a string of up to 100 characters.");
  }

  if (
    profile.bio !== undefined &&
    (typeof profile.bio !== "string" || profile.bio.length > 1000)
  ) {
    errors.push("Bio must be a string of up to 1000 characters.");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

module.exports = { validateTherapistProfile };