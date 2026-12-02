import PrivacyPage from "@/components/pages/PrivacyPage";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata(
  "en",
  "/privacy",
  "Privacy Policy | Strol Pet Services",
  "How Strol Pet Services, a Seattle pet sitter and dog walker, collects, uses and protects what you share through its contact, booking and review forms."
);

export default function Page() {
  return <PrivacyPage lang="en" />;
}
