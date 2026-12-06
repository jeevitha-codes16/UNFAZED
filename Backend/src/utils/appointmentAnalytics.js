
const calculateAppointmentAnalytics = (appointments) => {
  if (!Array.isArray(appointments)) {
    throw new Error("Appointments must be an array.");
  }

  const analytics = {
    totalAppointments: appointments.length,
    byDay: {
      Monday: 0,
      Tuesday: 0,
      Wednesday: 0,
      Thursday: 0,
      Friday: 0,
      Saturday: 0,
      Sunday: 0,
    },
    byStatus: {
      scheduled: 0,
      completed: 0,
      cancelled: 0,
    },
    totalDuration: 0,
    averageDuration: 0,
  };

  const dayNames = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  for (const appointment of appointments) {
    if (!appointment || typeof appointment !== "object") {
      throw new Error("Invalid appointment information.");
    }

    if (!analytics.byStatus.hasOwnProperty(appointment.status)) {
      throw new Error("Invalid appointment status.");
    }

    const date = new Date(appointment.date);

    if (Number.isNaN(date.getTime())) {
      throw new Error("Invalid appointment date.");
    }

    if (
      !Number.isInteger(appointment.duration) ||
      appointment.duration <= 0
    ) {
      throw new Error("Appointment duration must be a positive integer.");
    }

    const day = dayNames[date.getDay()];

    analytics.byDay[day] += 1;
    analytics.byStatus[appointment.status] += 1;
    analytics.totalDuration += appointment.duration;
  }

  if (appointments.length > 0) {
    analytics.averageDuration = Number(
      (analytics.totalDuration / appointments.length).toFixed(2)
    );
  }

  return analytics;
};

module.exports = calculateAppointmentAnalytics;
