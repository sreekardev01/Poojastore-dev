export interface DeliverySlot {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
}

const DELIVERY_SLOTS: DeliverySlot[] = [
  { id: 'morning', name: 'Morning', startTime: '09:00', endTime: '12:00' },
  { id: 'afternoon', name: 'Afternoon', startTime: '12:00', endTime: '15:00' },
  { id: 'evening', name: 'Evening', startTime: '15:00', endTime: '18:00' },
];

export function getAvailableSlots(
  forDate: Date,
  currentTime: Date = new Date()
): DeliverySlot[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const targetDate = new Date(forDate);
  targetDate.setHours(0, 0, 0, 0);

  const isToday = today.getTime() === targetDate.getTime();

  if (isToday) {
    const cutoffTime = new Date(today);
    cutoffTime.setHours(14, 0, 0, 0);
    if (currentTime >= cutoffTime) {
      return [];
    }

    const currentHour = currentTime.getHours();
    return DELIVERY_SLOTS.filter(slot => {
      const [startHour] = slot.startTime.split(':').map(Number);
      return startHour > currentHour;
    });
  }

  const todayPlusOne = new Date(today);
  todayPlusOne.setDate(todayPlusOne.getDate() + 1);
  const todayPlusSeven = new Date(today);
  todayPlusSeven.setDate(todayPlusSeven.getDate() + 7);

  if (targetDate > todayPlusSeven) {
    return [];
  }

  return DELIVERY_SLOTS;
}
