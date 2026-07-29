import CursorGlow from '@/components/CursorGlow';
import FAQSection from '@/components/FAQSection';
import FeatureSection from '@/components/FeatureSection';
import Footer from '@/components/Footer';
import HeaderNavbar from '@/components/HeaderNavbar';
import Hero from '@/components/Hero';
import InstallSection from '@/components/InstallSection';
import Reveal from '@/components/Reveal';
import SectionHeader from '@/components/SectionHeader';
import SocialProofSection from '@/components/SocialProofSection';
import ThemePreviewer from '@/components/ThemePreviewer';

export default function Home() {
  return (
    <div className="grain relative min-h-screen">
      <CursorGlow />
      <HeaderNavbar />

      <Hero />

      <section id="preview" className="px-0 pb-24 scroll-mt-28">
        <Reveal>
          <ThemePreviewer />
        </Reveal>
      </section>

      <section id="features" className="px-0 pb-24 scroll-mt-28">
        <Reveal>
          <SectionHeader
            eyebrow="Features & Capabilities"
            title="Engineered for performance & focus."
            description="Designed from the ground up to reduce visual noise, optimize contrast ratios, and give you complete aesthetic control over your IDE."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <FeatureSection />
        </Reveal>
      </section>

      <section id="social-proof" className="px-0 pb-28 scroll-mt-28">
        <Reveal>
          <SectionHeader
            eyebrow="Social Proof & Metrics"
            title="Trusted by engineers at scale."
            description="Built for developers who spend hours in their editor and demand pristine visual ergonomics."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <SocialProofSection />
        </Reveal>
      </section>

      <section id="install" className="px-0 pb-28 scroll-mt-28">
        <Reveal>
          <SectionHeader eyebrow="Setup" title="Installed in under a minute." />
        </Reveal>
        <Reveal delay={0.1}>
          <InstallSection />
        </Reveal>
      </section>

      <section id="faq" className="px-0 pb-28 scroll-mt-28">
        <Reveal>
          <SectionHeader
            eyebrow="Frequently Asked Questions"
            title="Everything you need to know."
            description="Got questions about installation, font pairings, or token customizations? We've got answers."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <FAQSection />
        </Reveal>
      </section>

      <Footer />
    </div>
  );
}
