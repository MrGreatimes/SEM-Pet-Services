import PrivacyPage from "@/components/pages/PrivacyPage";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata(
  "es",
  "/privacy",
  "Política de privacidad | Strol Pet Services",
  "Cómo Strol Pet Services, cuidado de mascotas en Seattle, recopila, usa y protege la información que usted comparte en sus formularios y reservaciones."
);

export default function Page() {
  return <PrivacyPage lang="es" />;
}
