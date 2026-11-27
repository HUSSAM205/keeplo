import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BookMeetingHero } from "@/components/book-meeting/BookMeetingHero";
import { MeetingSection } from "@/components/book-meeting/MeetingSection";
import { QuickMessageSection } from "@/components/book-meeting/QuickMessageSection";
import { bookMeetingMeta } from "@/content/book-meeting";
import { routes } from "@/content/navigation";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  path: routes.bookMeeting,
  title: bookMeetingMeta.title,
  description: bookMeetingMeta.description,
});

/*
 * No backend yet: neither form gets an `action`, so a valid submit sends
 * nothing. To wire them, pass Server Actions to <MeetingSection action> and
 * <QuickMessageSection action> (docs/book-a-meeting-backend.md).
 */
export default function BookMeetingPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <BookMeetingHero />
        <MeetingSection />
        <QuickMessageSection />
      </main>
      <Footer />
    </>
  );
}
