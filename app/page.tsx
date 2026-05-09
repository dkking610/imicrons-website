import {
  ArrowRight,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles
} from "lucide-react";
import { AnimatedCounter } from "@/components/animated-counter";
import { BrandLogo } from "@/components/brand-logo";
import { ButtonLink } from "@/components/button-link";
import { ContactForm } from "@/components/contact-form";
import { FaqAccordion } from "@/components/faq-accordion";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { HeroSection } from "@/components/hero-section";
import { Reveal } from "@/components/reveal";
import { SiteHeader } from "@/components/site-header";
import { TestimonialSlider } from "@/components/testimonial-slider";
import {
  benefits,
  location,
  phoneDisplay,
  phoneHref,
  processSteps,
  programs,
  stats,
  testimonials,
  whatsappHref
} from "@/lib/content";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <HeroSection />

        <section id="programs" className="relative overflow-hidden bg-white py-20 md:py-28">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_8%_12%,rgba(204,251,241,0.32),transparent_24%),radial-gradient(circle_at_92%_18%,rgba(199,146,43,0.08),transparent_26%)]" />
          <div className="section-shell relative">
            <SectionHeading
              eyebrow="Our Programs"
              title="Internship domains built around in-demand tech skills."
              description="Choose your path and master in-demand technologies with hands-on training."
            />

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {programs.map((program, index) => {
                const Icon = program.icon;
                return (
                  <Reveal key={program.title} delay={index * 0.025}>
                    <article className="group relative h-full overflow-hidden rounded-[1.85rem] border border-forest/10 bg-white/88 p-6 shadow-[0_12px_36px_rgba(7,20,17,0.06)] ring-1 ring-white/70 transition duration-300 hover:-translate-y-2 hover:border-teal/25 hover:bg-white hover:shadow-glow">
                      <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-teal/35 to-transparent opacity-0 transition group-hover:opacity-100" />
                      <div className="absolute -right-12 -top-12 h-28 w-28 rounded-full bg-mint/55 opacity-0 blur-sm transition duration-300 group-hover:opacity-100" />
                      <div className="relative mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-forest text-white shadow-soft transition duration-300 group-hover:scale-105 group-hover:bg-teal group-hover:rotate-3">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-xl font-black tracking-[-0.02em] text-ink">{program.title}</h3>
                      <p className="mt-3 leading-7 text-forest/65">{program.description}</p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {program.tags.map((tag) => (
                          <span key={tag} className="rounded-full bg-pearl px-3 py-1 text-xs font-black text-teal">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="about" className="relative overflow-hidden bg-forest py-20 text-white md:py-28">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(204,251,241,0.18),transparent_28%),radial-gradient(circle_at_85%_70%,rgba(199,146,43,0.16),transparent_30%),linear-gradient(135deg,rgba(255,255,255,0.04),transparent_45%)]" />
          <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(rgba(255,255,255,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.8)_1px,transparent_1px)] bg-[size:48px_48px]" />
          <div className="section-shell relative grid min-w-0 items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <div className="relative min-w-0 overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-4 shadow-glow backdrop-blur sm:p-6">
                <div className="relative grid min-h-56 place-items-center overflow-hidden rounded-[1.5rem] bg-white/92 p-5 sm:min-h-72 sm:p-8">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(15,118,110,0.12),transparent_30%),radial-gradient(circle_at_78%_74%,rgba(199,146,43,0.14),transparent_34%)]" />
                  <BrandLogo className="relative h-auto w-56 sm:w-72 md:w-80" showTagline />
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {["Practical", "Project-led", "Mentored", "Career-focused"].map((item) => (
                    <div key={item} className="rounded-2xl bg-white/10 p-3 text-sm font-black sm:p-4">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mb-4 inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-mint">
                About imicrons
              </p>
              <h2 className="font-display text-[2.25rem] font-black leading-[1.04] tracking-[-0.025em] sm:text-5xl sm:leading-[1] sm:tracking-[-0.04em] lg:text-[4.5rem] lg:leading-[0.96] lg:tracking-[-0.055em]">
                Practical training for future tech professionals.
              </h2>
              <div className="mt-6 grid gap-5 text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                <p>
                  imicrons empowers the next generation of tech professionals with industry-ready skills and
                  real-world experience. The program is built for students and graduates who want structured,
                  practical software internship training instead of theory-heavy learning.
                </p>
                <p>
                  Every learner gets hands-on exposure, project practice, portfolio guidance, and career-focused
                  support to become more confident before applying for internships and entry-level roles.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="benefits" className="relative overflow-hidden bg-pearl py-20 md:py-28">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(15,118,110,0.09),transparent_34%)]" />
          <div className="section-shell relative">
            <SectionHeading
              eyebrow="Why Choose Us"
              title="A career-focused experience, not just a course page."
              description="Get industry-ready with a comprehensive, practical training program."
            />
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <Reveal key={benefit.title} delay={index * 0.04}>
                    <article className="group h-full rounded-[1.85rem] border border-white/80 bg-white/78 p-6 shadow-[0_12px_36px_rgba(7,20,17,0.055)] ring-1 ring-forest/5 backdrop-blur transition duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-soft">
                      <div className="mb-6 flex items-center justify-between">
                        <span className="text-sm font-black text-coral">{String(index + 1).padStart(2, "0")}</span>
                        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-mint text-teal transition group-hover:scale-110">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-black tracking-[-0.02em]">{benefit.title}</h3>
                      <p className="mt-3 leading-7 text-forest/65">{benefit.description}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="process" className="bg-white py-20 md:py-28">
          <div className="section-shell">
            <SectionHeading
              eyebrow="How It Works"
              title="A clear path from registration to career readiness."
              description="Simple, guided, and focused on turning learning into real project experience."
            />
            <div className="relative grid gap-4 lg:grid-cols-4">
              <div className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-teal/30 to-transparent lg:block" />
              {processSteps.map((step, index) => (
                <Reveal key={step.title} delay={index * 0.08}>
                  <article className="relative h-full rounded-[1.85rem] border border-forest/10 bg-white p-6 shadow-[0_12px_36px_rgba(7,20,17,0.055)] transition duration-300 hover:-translate-y-2 hover:shadow-soft">
                    <span className="mb-8 grid h-14 w-14 place-items-center rounded-full bg-ink font-display text-xl font-black text-white">
                      {index + 1}
                    </span>
                    <h3 className="font-display text-xl font-black tracking-[-0.02em]">{step.title}</h3>
                    <p className="mt-3 leading-7 text-forest/65">{step.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {testimonials.length > 0 && (
          <section id="reviews" className="relative overflow-hidden bg-premium-radial py-20 md:py-28">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(15,118,110,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(15,118,110,0.035)_1px,transparent_1px)] bg-[size:44px_44px]" />
            <div className="section-shell relative grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <Reveal>
                <p className="mb-4 inline-flex rounded-full bg-white/70 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-teal">
                  Student Reviews
                </p>
                <h2 className="font-display text-[clamp(2.1rem,5vw,4rem)] font-black leading-[1] tracking-[-0.05em] text-ink">
                  What our students say
                </h2>
                <p className="mt-5 text-lg leading-8 text-forest/68">
                  Existing student stories from the current website, now presented with a cleaner interactive slider.
                </p>
                <p className="mt-4 text-sm font-bold text-forest/50">
                  Replace these entries with verified testimonials if they are placeholders.
                </p>
              </Reveal>
              <Reveal delay={0.12}>
                <TestimonialSlider />
              </Reveal>
            </div>
          </section>
        )}

        <section id="faq" className="bg-white py-20 md:py-28">
          <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal>
              <p className="mb-4 inline-flex rounded-full bg-mint/60 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-teal">
                FAQ
              </p>
              <h2 className="font-display text-[clamp(2.1rem,5vw,4rem)] font-black leading-[1] tracking-[-0.05em] text-ink">
                Quick answers before you apply.
              </h2>
              <p className="mt-5 text-lg leading-8 text-forest/68">
                These answers are based only on the existing website content.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <FaqAccordion />
            </Reveal>
          </div>
        </section>

        <section id="register" className="relative overflow-hidden bg-forest py-20 text-white md:py-28">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(204,251,241,0.18),transparent_32%),radial-gradient(circle_at_80%_10%,rgba(199,146,43,0.18),transparent_26%),linear-gradient(135deg,rgba(255,255,255,0.05),transparent_48%)]" />
          <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(rgba(255,255,255,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.8)_1px,transparent_1px)] bg-[size:46px_46px]" />
          <div className="section-shell relative grid min-w-0 items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            <Reveal>
              <p className="mb-4 inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-mint">
                Get Started
              </p>
              <h2 className="font-display text-[2.25rem] font-black leading-[1.04] tracking-[-0.025em] sm:text-5xl sm:leading-[1] sm:tracking-[-0.04em] lg:text-[4.6rem] lg:leading-[0.96] lg:tracking-[-0.055em]">
                Register now and start your software career journey.
              </h2>
              <p className="mt-6 text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                Take the first step towards your dream tech career. Submit your details and the imicrons team
                will receive your registration through WhatsApp.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <ButtonLink href={phoneHref} variant="outline" size="lg" className="w-full gap-2">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call Now
                </ButtonLink>
                <ButtonLink href={whatsappHref} variant="outline" size="lg" target="_blank" rel="noopener noreferrer" className="w-full gap-2">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Us
                </ButtonLink>
              </div>

              <div id="contact" className="mt-8 min-w-0 rounded-[1.75rem] border border-white/15 bg-white/10 p-5 backdrop-blur">
                <h3 className="font-display text-xl font-black">Contact information</h3>
                <div className="mt-4 grid gap-3 text-white/75">
                  <a href={phoneHref} className="flex min-w-0 items-center gap-3 font-bold transition hover:text-white">
                    <Phone className="h-5 w-5 text-mint" aria-hidden="true" />
                    <span>{phoneDisplay}</span>
                  </a>
                  <p className="flex min-w-0 items-center gap-3 font-bold">
                    <MapPin className="h-5 w-5 text-mint" aria-hidden="true" />
                    <span>{location}</span>
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <ContactForm />
            </Reveal>
          </div>
        </section>

        <section className="bg-white" aria-label="imicrons location map">
          <iframe
            title="Krishnankovil, Tamil Nadu map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15759.889547447396!2d77.68!3d9.35!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06cf5da21be4d1%3A0x7b8b87a8f9b8f8f8!2sKrishnankovil%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
            width="100%"
            height="380"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>

        <section className="bg-ink py-14 text-white">
          <div className="section-shell overflow-hidden rounded-[2.1rem] border border-white/10 bg-white/[0.06] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.2)] ring-1 ring-white/5 backdrop-blur md:p-8">
            <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto]">
              <div>
                <p className="mb-3 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-mint">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Final CTA
                </p>
                <h2 className="font-display text-3xl font-black tracking-[-0.04em] md:text-5xl">
                  Ready to build your portfolio with real projects?
                </h2>
                <p className="mt-4 max-w-2xl text-white/70">
                  Choose your internship domain, register through WhatsApp, and start moving toward job-ready skills.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="#register" size="lg" className="gap-2">
                  Get Quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href={phoneHref} variant="outline" size="lg">
                  Call Now
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <Reveal className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-4 inline-flex rounded-full bg-mint/60 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-teal">
        {eyebrow}
      </p>
      <h2 className="font-display text-[2.15rem] font-black leading-[1.05] tracking-[-0.025em] text-ink sm:text-5xl sm:leading-[1] sm:tracking-[-0.04em] lg:text-[4.2rem] lg:tracking-[-0.055em]">
        {title}
      </h2>
      <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-forest/68 sm:text-lg sm:leading-8">{description}</p>
    </Reveal>
  );
}

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink py-12 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(15,118,110,0.2),transparent_28%),radial-gradient(circle_at_86%_10%,rgba(199,146,43,0.12),transparent_24%)]" />
      <div className="section-shell relative grid gap-10 border-t border-white/10 pt-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex h-16 w-56 items-center">
            <BrandLogo className="h-16 w-auto" tone="dark" showTagline />
          </div>
          <p className="mt-5 max-w-sm text-white/65">
            Empowering future tech leaders with practical, job-oriented software internship training.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {stats.map((item) => (
              <span key={item.label} className="rounded-full border border-white/10 px-3 py-1 text-xs font-black text-white/70">
                <AnimatedCounter value={item.value} suffix={item.suffix} /> {item.label}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-black uppercase tracking-[0.18em] text-mint">Quick links</h2>
          <div className="grid gap-3 text-white/70">
            {[
              ["Internship Domains", "#programs"],
              ["Why Us", "#benefits"],
              ["How It Works", "#process"],
              ["FAQ", "#faq"],
              ["Register", "#register"]
            ].map(([label, href]) => (
              <a key={href} href={href} className="font-bold transition hover:text-white">
                {label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-black uppercase tracking-[0.18em] text-mint">Contact</h2>
          <div className="grid gap-3 text-white/70">
            <a href={phoneHref} className="font-bold transition hover:text-white">
              {phoneDisplay}
            </a>
            <span>{location}</span>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="font-bold transition hover:text-white">
              WhatsApp imicrons
            </a>
          </div>
        </div>
      </div>
      <div className="section-shell relative mt-10 border-t border-white/10 pt-6 text-sm text-white/45">
        <p>&copy; 2026 imicrons. All rights reserved.</p>
      </div>
    </footer>
  );
}
