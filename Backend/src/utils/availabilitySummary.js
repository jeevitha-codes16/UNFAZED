
const calculateAvailabilitySummary = (availability) => {
  if (!Array.isArray(availability)) {
    throw new Error("Availability must be an array.");
  }

  const summary = {};

  for (const slot of availability) {
    if (
      !slot ||
      typeof slot.day !== "string" ||
      typeof slot.startTime !== "string" ||
      typeof slot.endTime !== "string"
    ) {
      throw new Error("Invalid availability slot.");
    }

    const timePattern = /^([01]\d|2[0-3]):([0-5]\d)$/;

    if (
      !timePattern.test(slot.startTime) ||
      !timePattern.test(slot.endTime)
    ) {
      throw new Error("Time must use HH:MM format.");
    }

    const [startHour, startMinute] = slot.startTime
      .split(":")
      .map(Number);

    const [endHour, endMinute] = slot.endTime
      .split(":")
      .map(Number);

    const start = startHour * 60 + startMinute;
    const end = endHour * 60 + endMinute;

    if (end <= start) {
      throw new Error("End time must be later than start time.");
    }

    if (slot.isAvailable === false) {
      continue;
    }

    const durationMinutes = end - start;

    if (!summary[slot.day]) {
      summary[slot.day] = {
        totalSlots: 0,
        totalMinutes: 0,
        totalHours: 0,
      };
    }

    summary[slot.day].totalSlots += 1;
    summary[slot.day].totalMinutes += durationMinutes;
    summary[slot.day].totalHours = Number(
      (summary[slot.day].totalMinutes / 60).toFixed(2)
    );
  }

  return summary;
};

module.exports = calculateAvailabilitySummary;
