/**
 * Delivery timing utility for Upgrade Mandi
 * Core Business Rule: Next-Morning Delivery with 6:00 PM daily cutoff.
 */

export interface DeliverySlotInfo {
  isBeforeCutoff: boolean;
  dateLabel: string; // e.g. "Tomorrow" or "Tuesday, Aug 11"
  fullDeliveryDate: string; // e.g. "Tomorrow · 9:00 AM – 12:00 PM"
  slotTime: string; // "9:00 AM – 12:00 PM"
  cutoffNotice: string;
}

export function getDeliverySlotInfo(now: Date = new Date()): DeliverySlotInfo {
  const currentHour = now.getHours();
  const isBeforeCutoff = currentHour < 18; // 6 PM cutoff

  const deliveryDate = new Date(now);
  if (isBeforeCutoff) {
    deliveryDate.setDate(deliveryDate.getDate() + 1); // Tomorrow
  } else {
    deliveryDate.setDate(deliveryDate.getDate() + 2); // Day after tomorrow
  }

  const dayOfWeek = deliveryDate.toLocaleDateString("en-US", { weekday: "short" });
  const monthDay = deliveryDate.toLocaleDateString("en-US", { month: "short", day: "numeric" });

  const dateLabel = isBeforeCutoff ? "Tomorrow" : `${dayOfWeek}, ${monthDay}`;
  const slotTime = "9:00 AM – 12:00 PM";
  
  const fullDeliveryDate = `${dateLabel} · ${slotTime}`;
  const cutoffNotice = isBeforeCutoff
    ? "Order by 6:00 PM today for next-morning delivery."
    : "Today's 6:00 PM cutoff has passed. Next harvest delivery available for " + dateLabel + ".";

  return {
    isBeforeCutoff,
    dateLabel,
    fullDeliveryDate,
    slotTime,
    cutoffNotice,
  };
}
