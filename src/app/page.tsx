import AccentPicker from '@/components/AccentPicker';
import FeatureSection from '@/components/FeatureSection';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import IconShowcase from '@/components/IconShowcase';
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

      <section className="px-0 pb-24">
        <Reveal>
          <SectionHeader
            eyebrow="Status Bar"
            title="One click, any accent."
            description="A QuickPick tool that recolors your active tab, line indicator, and status bar without leaving the keyboard."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <AccentPicker />
        </Reveal>
      </section>

      <section className="px-0 pb-24">
        <Reveal>
          <SectionHeader
            eyebrow="Icons"
            title="Every icon, matched."
            description="File icons tuned to each palette, and a UI icon set that switches between outline and solid."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <IconShowcase />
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
