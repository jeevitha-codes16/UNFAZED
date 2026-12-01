
const Availability = require("../models/Availability");

const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

const VALID_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const validateTimeRange = (startTime, endTime) => {
  if (
    typeof startTime !== "string" ||
    typeof endTime !== "string" ||
    !TIME_PATTERN.test(startTime) ||
    !TIME_PATTERN.test(endTime)
  ) {
    return false;
  }

  return startTime < endTime;
};

// Create therapist availability
exports.createAvailability = async (req, res) => {
  try {
    const { day, startTime, endTime } = req.body;

    if (
      !VALID_DAYS.includes(day) ||
      !validateTimeRange(startTime, endTime)
    ) {
      return res.status(400).json({
        success: false,
        message: "Provide a valid weekday and time range in HH:MM format.",
      });
    }

    const existingSlots = await Availability.find({
      therapist: req.therapistId,
      day,
    });

    const overlap = existingSlots.some(
      (slot) =>
        startTime < slot.endTime && endTime > slot.startTime
    );

    if (overlap) {
      return res.status(409).json({
        success: false,
        message: "This availability overlaps an existing time slot.",
      });
    }

    const availability = await Availability.create({
      therapist: req.therapistId,
      day,
      startTime,
      endTime,
    });

    return res.status(201).json({
      success: true,
      message: "Availability created successfully.",
      availability,
    });
  } catch (error) {
    console.error("Create availability error:", error.message);

    return res.status(error.code === 11000 ? 409 : 500).json({
      success: false,
      message:
        error.code === 11000
          ? "This availability slot already exists."
          : "Unable to create availability.",
    });
  }
};

// Get therapist availability
exports.getAvailability = async (req, res) => {
  try {
    const availability = await Availability.find({
      therapist: req.therapistId,
    }).sort({ day: 1, startTime: 1 });

    return res.status(200).json({
      success: true,
      count: availability.length,
      availability,
    });
  } catch (error) {
    console.error("Get availability error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch availability.",
    });
  }
};

// Update availability
exports.updateAvailability = async (req, res) => {
  try {
    const { day, startTime, endTime, isAvailable } = req.body;

    const existing = await Availability.findOne({
      _id: req.params.id,
      therapist: req.therapistId,
    });

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Availability not found.",
      });
    }

    const updatedDay = day ?? existing.day;
    const updatedStart = startTime ?? existing.startTime;
    const updatedEnd = endTime ?? existing.endTime;

    if (
      !VALID_DAYS.includes(updatedDay) ||
      !validateTimeRange(updatedStart, updatedEnd) ||
      (isAvailable !== undefined && typeof isAvailable !== "boolean")
    ) {
      return res.status(400).json({
        success: false,
        message: "Provide valid availability information.",
      });
    }

    const existingSlots = await Availability.find({
      therapist: req.therapistId,
      day: updatedDay,
      _id: { $ne: req.params.id },
    });

    const overlap = existingSlots.some(
      (slot) =>
        updatedStart < slot.endTime &&
        updatedEnd > slot.startTime
    );

    if (overlap) {
      return res.status(409).json({
        success: false,
        message: "This availability overlaps an existing time slot.",
      });
    }

    existing.day = updatedDay;
    existing.startTime = updatedStart;
    existing.endTime = updatedEnd;

    if (isAvailable !== undefined) {
      existing.isAvailable = isAvailable;
    }

    await existing.save();

    return res.status(200).json({
      success: true,
      message: "Availability updated successfully.",
      availability: existing,
    });
  } catch (error) {
    console.error("Update availability error:", error.message);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid availability ID.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to update availability.",
    });
  }
};

// Delete availability
exports.deleteAvailability = async (req, res) => {
  try {
    const availability = await Availability.findOneAndDelete({
      _id: req.params.id,
      therapist: req.therapistId,
    });

    if (!availability) {
      return res.status(404).json({
        success: false,
        message: "Availability not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Availability deleted successfully.",
    });
  } catch (error) {
    console.error("Delete availability error:", error.message);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid availability ID.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to delete availability.",
    });
  }
};
