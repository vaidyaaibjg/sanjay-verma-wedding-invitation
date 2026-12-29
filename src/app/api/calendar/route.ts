import { NextResponse } from "next/server";

export async function GET() {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Sanjay and Krisha Wedding//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:wedding-sanjay-krisha-2027@invite",
    "DTSTAMP:20261220T000000Z",
    "DTSTART:20270129T123000Z",
    "DTEND:20270129T183000Z",
    "SUMMARY:Wedding of Sanjay & Krisha",
    "DESCRIPTION:Programme: Sera Bandhi 6:00 PM onwards, Baraat 6:30 PM onwards, Varmala and Reception 8:00 PM onwards. Hosted by Mr. Anil Verma & Mrs. Mona Verma.",
    "LOCATION:Hyatt Ista, Pune, Adjacent to Aga Khan Palace, Kalyani Nagar, Pune 411 006",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  return new NextResponse(ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="Sanjay-Krisha-Wedding.ics"',
    },
  });
}
