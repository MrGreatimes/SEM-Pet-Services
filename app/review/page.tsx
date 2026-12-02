import ReviewPage from "@/components/pages/ReviewPage";
import { pageMetadata } from "@/lib/pageMetadata";

// Clients reach this page from a link Sean texts them, so it's kept out of search
// results and the sitemap. The homepage's main review ask is the Google review link.
export const metadata = pageMetadata(
  "en",
  "/review",
  "Leave a Review | Strol Pet Services",
  "Tell me how your pet's dog walk, cat sitting visit or overnight stay with Strol Pet Services went. Your review helps other Seattle pet owners choose care.",
  { robots: { index: false, follow: true } }
);

export default function Page() {
  return <ReviewPage lang="en" />;
}
