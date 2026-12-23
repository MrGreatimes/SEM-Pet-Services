import HomePage from "@/components/pages/HomePage";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata(
  "en",
  "/",
  "Strol Pet Services | Dog Walking & Pet Sitting in Seattle",
  "Behavior-trained, licensed and insured pet sitting and dog walking in Ballard and nearby North Seattle neighborhoods. Book a complimentary meet & greet today."
);

export default function Page() {
  return <HomePage lang="en" />;
}
