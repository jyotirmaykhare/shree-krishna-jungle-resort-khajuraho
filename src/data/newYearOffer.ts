export const NEW_YEAR_OFFER = {
  code: "NEWYEAR10",
  discountPercent: 10,
  title: "New Year 2027 Special",
  // Exact expiry: 1 Jan 2027, 11:59:59 PM IST (Asia/Kolkata, UTC+05:30)
  expiresAtIso: "2027-01-01T23:59:59+05:30",
  expiresAtMs: new Date("2027-01-01T23:59:59+05:30").getTime(),
  validityLabel: "Ends 1 Jan 2027, 11:59 PM IST · Direct Bookings Only",
  popupSessionKey: "skjr_ny2027_popup_seen",
  ribbonSessionKey: "skjr_ny2027_ribbon_dismissed",
  openEventName: "skjr:open-ny2027-offer",
} as const;

export function isNewYearOfferActive(nowMs: number = Date.now()): boolean {
  return nowMs <= NEW_YEAR_OFFER.expiresAtMs;
}

export interface OfferCountdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

export function getOfferTimeRemaining(nowMs: number = Date.now()): OfferCountdown {
  const diff = NEW_YEAR_OFFER.expiresAtMs - nowMs;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, expired: false };
}

export function formatOfferCountdown(c: OfferCountdown): string {
  if (c.expired) return "Offer ended";
  if (c.days > 0) return `${c.days}d ${c.hours}h ${c.minutes}m left`;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(c.hours)}:${pad(c.minutes)}:${pad(c.seconds)} left`;
}
