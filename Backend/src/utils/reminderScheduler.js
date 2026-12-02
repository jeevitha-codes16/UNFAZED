
const scheduleReminder = ({
  appointmentDate,
  reminderMinutes = 60,
}) => {
  if (!appointmentDate) {
    throw new Error("Appointment date is required.");
  }

  const appointmentTime = new Date(appointmentDate);

  if (Number.isNaN(appointmentTime.getTime())) {
    throw new Error("Invalid appointment date.");
  }

  if (appointmentTime <= new Date()) {
    throw new Error("Appointment must be in the future.");
  }

  if (
    !Number.isInteger(reminderMinutes) ||
    reminderMinutes <= 0 ||
    reminderMinutes > 10080
  ) {
    throw new Error(
      "Reminder time must be between 1 and 10080 minutes."
    );
  }

  const reminderTime = new Date(
    appointmentTime.getTime() - reminderMinutes * 60 * 1000
  );

  return {
    appointmentDate: appointmentTime.toISOString(),
    reminderTime: reminderTime.toISOString(),
    reminderMinutes,
    shouldSendImmediately: reminderTime <= new Date(),
  };
};

module.exports = scheduleReminder;
