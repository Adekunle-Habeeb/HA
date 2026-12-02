"use client";
import { event } from "@/lib/event";

export default function AddToCalendar() {
  const go = () => {
    const s = new Date(event.startsAt), e = new Date(s.getTime() + 4 * 3600e3);
    const z = (d: Date) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "BEGIN:VEVENT", "UID:nikaah-2026@halimah-awwal",
      `DTSTAMP:${z(new Date())}`, `DTSTART:${z(s)}`, `DTEND:${z(e)}`,
      `SUMMARY:Waleematun Nikaah: ${event.bride} & ${event.groom}`,
      `LOCATION:${event.venue}\\, ${event.address}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "waleematun-nikaah.ics";
    a.click();
  };
  return <button className="btn" onClick={go}>Add to calendar</button>;
}
