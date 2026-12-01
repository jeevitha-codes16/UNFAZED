
const BlockedTime = require("../models/BlockedTime");
const Appointment = require("../models/Appointment");

// Create blocked time
exports.createBlockedTime = async (req, res) => {
  try {
    const { startAt, endAt, reason, timezone } = req.body;

    if (!startAt || !endAt) {
      return res.status(400).json({
        success: false,
        message: "Start date and end date are required.",
      });
    }

    const start = new Date(startAt);
    const end = new Date(endAt);

    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime()) ||
      end <= start
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid start and end dates.",
      });
    }

    // Check overlapping blocked periods
    const overlap = await BlockedTime.findOne({
      therapist: req.therapistId,
      startAt: { $lt: end },
      endAt: { $gt: start },
    });

    if (overlap) {
      return res.status(409).json({
        success: false,
        message: "This time overlaps an existing blocked period.",
      });
    }

    // Check overlapping scheduled appointments
    const appointments = await Appointment.find({
      therapist: req.therapistId,
      status: "scheduled",
      date: { $lt: end },
    });

    const appointmentOverlap = appointments.some((appointment) => {
      const appointmentEnd = new Date(
        appointment.date.getTime() + appointment.duration * 60000
      );

      return appointment.date < end && appointmentEnd > start;
    });

    if (appointmentOverlap) {
      return res.status(409).json({
        success: false,
        message: "This blocked time overlaps an existing appointment.",
      });
    }

    const blockedTime = await BlockedTime.create({
      therapist: req.therapistId,
      startAt: start,
      endAt: end,
      reason,
      timezone,
    });

    return res.status(201).json({
      success: true,
      message: "Blocked time created successfully.",
      blockedTime,
    });
  } catch (error) {
    console.error("Create blocked time error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to create blocked time.",
    });
  }
};

// Get all blocked times
exports.getBlockedTimes = async (req, res) => {
  try {
    const blockedTimes = await BlockedTime.find({
      therapist: req.therapistId,
    }).sort({ startAt: 1 });

    return res.status(200).json({
      success: true,
      count: blockedTimes.length,
      blockedTimes,
    });
  } catch (error) {
    console.error("Get blocked times error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch blocked times.",
    });
  }
};

// Delete blocked time
exports.deleteBlockedTime = async (req, res) => {
  try {
    const blockedTime = await BlockedTime.findOneAndDelete({
      _id: req.params.id,
      therapist: req.therapistId,
    });

    if (!blockedTime) {
      return res.status(404).json({
        success: false,
        message: "Blocked time not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Blocked time deleted successfully.",
    });
  } catch (error) {
    console.error("Delete blocked time error:", error.message);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid blocked time ID.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to delete blocked time.",
    });
  }
};
