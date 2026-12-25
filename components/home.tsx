import ClassicHome from "@/components/classic/home";
import SiteHome from "@/components/site/home";
import { profile } from "@/content/profile";
import { siteUrl, type Design } from "@/lib/site";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: siteUrl,
  image: `${siteUrl}${profile.photo}`,
  sameAs: [profile.linkedin, profile.github],
  knowsLanguage: ["ar", "en"],
};

const homes = { v1: ClassicHome, v2: SiteHome };

export default function Home({ design }: { design: Design }) {
  const DesignHome = homes[design];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <DesignHome />
    </>
  );
}
