import HomePage from "@/components/pages/HomePage";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata(
  "es",
  "/",
  "Strol Pet Services | Paseo de perros y cuidado de mascotas en Seattle",
  "Cuidado de mascotas y paseo de perros en Ballard y el norte de Seattle, con formación en manejo de conducta, licencia y seguro. Atención en español."
);

export default function Page() {
  return <HomePage lang="es" />;
}
