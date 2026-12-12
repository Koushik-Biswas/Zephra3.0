import { Nav } from "@/components/Nav";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SceneLoader } from "@/components/three/SceneLoader";
import { Hero } from "@/components/sections/Hero";
import { Platform } from "@/components/sections/Platform";
import { Beyond } from "@/components/sections/Beyond";
import { Challenges } from "@/components/sections/Challenges";
import { Control } from "@/components/sections/Control";
import { Faq } from "@/components/sections/Faq";
import { Close } from "@/components/sections/Close";
import { Footer } from "@/components/sections/Footer";
import { faq, site } from "@/lib/content-v9-legacy";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Zephra AI",
    applicationCategory: "BusinessApplication",
    url: site.url,
    description: site.description,
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-60 -translate-y-24 rounded-full bg-teal px-4 py-2 text-sm font-semibold text-on-teal focus:translate-y-0"
      >
        Skip to content
      </a>
      <Nav />
      {/* Fixed WebGL layer, z-1: above section backgrounds, below section content (z-2). */}
      <SceneLoader />
      <main id="main">
        <Hero />
        <Platform />
        <Beyond />
        <Challenges />
        <Control />
        <Faq />
        <Close />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SmoothScroll />
    </>
  );
}
