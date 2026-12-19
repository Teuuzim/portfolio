import { HomePage } from "@/components/portfolio/home-page";
import { JsonLd } from "@/components/seo/json-ld";

export default function Home() {
  return (
    <>
      <JsonLd />
      <HomePage />
    </>
  );
}
