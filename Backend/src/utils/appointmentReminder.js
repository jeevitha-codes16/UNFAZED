
const DEFAULT_REMINDER_OFFSETS = [
  {
    type: "24_hours",
    hours: 24,
  },
  {
    type: "1_hour",
    hours: 1,
  },
];

const getAppointmentReminderTimes = (
  appointmentDate,
  reminderOffsets = DEFAULT_REMINDER_OFFSETS
) => {
  const date = new Date(appointmentDate);

  if (Number.isNaN(date.getTime())) {
    throw new Error("Invalid appointment date");
  }

  return reminderOffsets.map((reminder) => {
    if (
      !reminder ||
      typeof reminder.hours !== "number" ||
      reminder.hours < 0 ||
      !Number.isFinite(reminder.hours)
    ) {
      throw new Error("Invalid reminder offset");
    }

    return {
      type: reminder.type,
      sendAt: new Date(
        date.getTime() - reminder.hours * 60 * 60 * 1000
      ),
    };
  });
};

const isReminderDue = (
  reminderDate,
  currentDate = new Date(),
  windowInMinutes = 5
) => {
  const reminderTime = new Date(reminderDate);
  const now = new Date(currentDate);

  if (
    Number.isNaN(reminderTime.getTime()) ||
    Number.isNaN(now.getTime()) ||
    !Number.isFinite(windowInMinutes) ||
    windowInMinutes < 0
  ) {
    return false;
  }

  const difference = now.getTime() - reminderTime.getTime();

  return (
    difference >= 0 &&
    difference <= windowInMinutes * 60 * 1000
  );
};

module.exports = {
  DEFAULT_REMINDER_OFFSETS,
  getAppointmentReminderTimes,
  isReminderDue,
};
