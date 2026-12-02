import RatesPage from "@/components/pages/RatesPage";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata(
  "en",
  "/rates",
  "Rates & Policies | Strol Pet Services",
  "Rates for dog walking, overnight pet sitting, cat sitting and off-leash dog park trips in Ballard and North Seattle, plus deposit and cancellation terms."
);

export default function Page() {
  return <RatesPage lang="en" />;
}
