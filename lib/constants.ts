// Centralized event constants for the app
// The `events` array can be imported and consumed by components like `EventCard`.
// Image paths reference assets under `/public/images`.

export type EventItem = {
  title: string;
  image: string; // path under /public
  slug: string;
  location: string;
  date: string; // display-friendly date (e.g., "Nov 20, 2025")
  time: string; // display-friendly time (e.g., "9:00 AM – 5:00 PM")
};

export const events: EventItem[] = [
  {
    title: "Google Cloud Next '25",
    image: "/images/event1.png",
    slug: "google-cloud-next-2025",
    location: "Las Vegas, NV, USA",
    date: "Apr 8–10, 2025",
    time: "9:00 AM – 6:00 PM",
  },
  {
    title: "Microsoft Build 2026",
    image: "/images/event2.png",
    slug: "microsoft-build-2026",
    location: "Seattle, WA, USA + Online",
    date: "May 19–21, 2026",
    time: "8:30 AM – 5:30 PM",
  },
  {
    title: "AWS re:Invent 2025",
    image: "/images/event3.png",
    slug: "aws-reinvent-2025",
    location: "Las Vegas, NV, USA",
    date: "Dec 1–5, 2025",
    time: "9:00 AM – 6:00 PM",
  },
  {
    title: "React Summit 2026",
    image: "/images/event4.png",
    slug: "react-summit-2026",
    location: "Amsterdam, Netherlands + Online",
    date: "Jun 12, 2026",
    time: "9:00 AM – 5:00 PM",
  },
  {
    title: "HackMIT 2025",
    image: "/images/event5.png",
    slug: "hackmit-2025",
    location: "Cambridge, MA, USA",
    date: "Sep 20–21, 2025",
    time: "24-hour hackathon",
  },
  {
    title: "Next.js Conf 2025",
    image: "/images/event6.png",
    slug: "nextjs-conf-2025",
    location: "San Francisco, CA, USA + Online",
    date: "Oct 7, 2025",
    time: "10:00 AM – 4:00 PM",
  },
  {
    title: "Open Source Summit Europe 2026",
    image: "/images/event-full.png",
    slug: "open-source-summit-europe-2026",
    location: "Vienna, Austria",
    date: "Sep 16–18, 2026",
    time: "9:00 AM – 6:00 PM",
  },
];
