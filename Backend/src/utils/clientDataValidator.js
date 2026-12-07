
const validateClientData = (client) => {
  const errors = [];

  if (
    !client ||
    typeof client !== "object" ||
    Array.isArray(client)
  ) {
    return {
      isValid: false,
      errors: ["Invalid client information."],
    };
  }

  if (
    typeof client.name !== "string" ||
    !client.name.trim()
  ) {
    errors.push("Client name is required.");
  } else if (client.name.trim().length > 100) {
    errors.push("Client name cannot exceed 100 characters.");
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (
    typeof client.email !== "string" ||
    !emailPattern.test(client.email.trim())
  ) {
    errors.push("Please enter a valid email address.");
  }

  if (
    client.phone !== undefined &&
    client.phone !== null &&
    client.phone !== ""
  ) {
    if (typeof client.phone !== "string") {
      errors.push("Phone number must be text.");
    } else {
      const normalizedPhone = client.phone.replace(/[\s()-]/g, "");

      if (!/^\+?[1-9]\d{7,14}$/.test(normalizedPhone)) {
        errors.push("Please enter a valid phone number.");
      }
    }
  }

  if (
    client.status !== undefined &&
    !["active", "inactive"].includes(client.status)
  ) {
    errors.push("Client status must be active or inactive.");
  }

  if (
    client.notes !== undefined &&
    typeof client.notes !== "string"
  ) {
    errors.push("Client notes must be text.");
  } else if (
    typeof client.notes === "string" &&
    client.notes.length > 2000
  ) {
    errors.push("Client notes cannot exceed 2000 characters.");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

module.exports = { validateClientData };
