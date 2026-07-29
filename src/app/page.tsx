import FeatureSection from '@/components/FeatureSection';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import InstallSection from '@/components/InstallSection';
import Reveal from '@/components/Reveal';
import SectionHeader from '@/components/SectionHeader';
import ThemePreviewer from '@/components/ThemePreviewer';

export default function Home() {
  return (
    <div className="grain relative min-h-screen">
      <Hero />

      <section className="px-0 pb-24">
        <Reveal>
          <ThemePreviewer />
        </Reveal>
      </section>

      <section className="px-0 pb-24">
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

      <section className="px-0 pb-28">
        <Reveal>
          <SectionHeader eyebrow="Setup" title="Installed in under a minute." />
        </Reveal>
        <Reveal delay={0.1}>
          <InstallSection />
        </Reveal>
      </section>

      <Footer />
    </div>
  );
}
