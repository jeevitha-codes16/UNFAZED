
const calculateDashboardStats = (appointments) => {
  if (!Array.isArray(appointments)) {
    throw new Error("Appointments must be an array.");
  }

  const stats = {
    totalAppointments: appointments.length,
    scheduled: 0,
    completed: 0,
    cancelled: 0,
    upcoming: 0,
  };

  const now = new Date();

  for (const appointment of appointments) {
    if (
      !appointment ||
      !["scheduled", "completed", "cancelled"].includes(
        appointment.status
      )
    ) {
      throw new Error("Invalid appointment information.");
    }

    const appointmentDate = new Date(appointment.date);

    if (Number.isNaN(appointmentDate.getTime())) {
      throw new Error("Invalid appointment date.");
    }

    stats[appointment.status] += 1;

    if (
      appointment.status === "scheduled" &&
      appointmentDate > now
    ) {
      stats.upcoming += 1;
    }
  }

  return stats;
};

module.exports = calculateDashboardStats;
