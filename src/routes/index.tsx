import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowLeft, Aperture, Clapperboard, Images, Sparkles } from "lucide-react";

import heroBannerVideo from "@/data/herobannervideo.mp4";
import homeBanner2 from "@/assets/Home-banner-2.png";
import homeBanner3 from "@/assets/Home-banner-3.png";
import preWeddingHero from "@/assets/rakzs-prewedding.jpg";
import familyHero from "@/assets/rakzs-family-maternity.jpg";
import { Button } from "@/components/ui/button";
import { EventCard } from "@/components/rakzs/EventCard";
import { SectionHeader } from "@/components/rakzs/SectionHeader";
import { VideoModal } from "@/components/rakzs/VideoModal";
import { events, getEventsByServiceCategory, serviceCategories } from "@/data/events";
import { services } from "@/data/site";
import { CategoryCard } from "@/components/ui/Categorycard";
import { ProcessTimeline } from "@/data/Subpagetemplate";
import enquireImg from "@/assets/enquire.png";
import understandImg from "@/assets/understand.png";
import planImg from "@/assets/plan.png";
import captureImg from "@/assets/capture.png";
import refineDeliverImg from "@/assets/refine_deliver.png";

const heroSlides = [
  {
    media: { type: "video", src: heroBannerVideo },
    eyebrow: "Wedding Photography · Cinematic Films",
    title: (
      <>
        Wedding Photography
        <br />
        &amp; Cinematic Films
        <br />
        in Hyderabad
      </>
    ),
    description:
      "Capturing weddings, pre-wedding celebrations and meaningful moments through timeless photography and cinematic storytelling across Telangana.",
  },
  {
    media: { type: "image", src: homeBanner2 },
    eyebrow: "Every Chapter · Every Milestone",
    title: (
      <>
        Every Chapter
        <br />
        Deserves to Be
        <br />
        Remembered
      </>
    ),
    description:
      "From the first moments of life to birthdays, weddings, family celebrations and golden anniversaries, we capture the memories that make every stage of life special.",
  },
  {
    media: { type: "image", src: homeBanner3 },
    eyebrow: "Photography · Cinematic Films · Telangana",
    title: (
      <>
        Your Milestones,
        <br />
        Beautifully Told
      </>
    ),
    description:
      "Whether it’s a wedding, a family gathering or a once-in-a-lifetime celebration, our photography and cinematic films turn genuine moments into stories to revisit for years to come.",
  },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Wedding & Event Photography in Hyderabad | RAKZS Studio" },
      {
        name: "description",
        content:
          "RAKZS Studio offers wedding photography, cinematic wedding films, pre-wedding shoots, family celebrations and business photography in Hyderabad, Telangana.",
      },
      { property: "og:title", content: "Wedding & Event Photography in Hyderabad | RAKZS Studio" },
      {
        property: "og:description",
        content:
          "Wedding photography, cinematic films, pre-wedding shoots, family celebrations and business photography in Hyderabad, Telangana.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const homeProcess = {
  kicker: "Our Process",
  title: "From the first conversation\nto the memories you keep.",
  steps: [
    { title: "Enquire", text: "Tell us about your event, date and requirements." },
    { title: "Understand", text: "We learn what matters most to you and your occasion." },
    { title: "Plan", text: "We prepare the coverage around your priorities." },
    { title: "Capture", text: "We photograph and film the moments that matter." },
    {
      title: "Refine & Deliver",
      text: "We carefully edit and prepare your agreed photographs and films.",
    },
  ],
};

// one image per step (same illustrations used on the event pages)
const homeProcessImages = [enquireImg, understandImg, planImg, captureImg, refineDeliverImg];

/** Home-page service cards (approved copy). Images/links come from serviceCategories by slug. */
const serviceCards: Record<
  string,
  { eyebrow: string; title: string; description: string; cta: string }
> = {
  "wedding-engagement": {
    eyebrow: "The Big Day",
    title: "Weddings & Engagements",
    description:
      "From meaningful rituals to joyful celebrations, we capture the people and emotions that make your wedding unforgettable.",
    cta: "Explore Weddings",
  },
  "pre-wedding-couple": {
    eyebrow: "Before Forever",
    title: "Pre-Wedding & Couple Shoots",
    description:
      "Before the wedding celebrations begin, create photographs and films that tell the story of just the two of you.",
    cta: "Explore Shoots",
  },
  "family-function": {
    eyebrow: "Family Milestones",
    title: "Family Celebrations & Events",
    description:
      "From birthdays to meaningful traditions, we preserve the moments your family will love looking back on.",
    cta: "Explore Celebrations",
  },
  "corporate-business": {
    eyebrow: "The Professional Frame",
    title: "Corporate & Business Photography",
    description:
      "Professional photography and films for the people, achievements and events that represent your organisation.",
    cta: "Explore Events",
  },
  "commercial-creative": {
    eyebrow: "Brand in Focus",
    title: "Commercial, Product & Brand Photography",
    description:
      "Thoughtful photography and films that help people discover your products, services and business.",
    cta: "Explore Brand Work",
  },
};

/**
 * Client stories: add ONLY real, approved testimonials here.
 * While this list is empty the "Client Stories" section stays hidden (no invented quotes).
 */
const clientStories: { name: string; role: string; quote: string }[] = [];

function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = heroSlides[activeSlide] ?? heroSlides[0];

  const goToSlide = (index: number) => {
    const total = heroSlides.length;
    setActiveSlide(((index % total) + total) % total);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <section className="relative flex min-h-screen items-end overflow-hidden pt-24">
        {slide.media.type === "video" ? (
          <video
            className="absolute inset-0 size-full object-cover"
            autoPlay
            muted
            preload="auto"
            loop
            playsInline
            aria-hidden="true"
          >
            <source src={slide.media.src} type="video/mp4" />
          </video>
        ) : (
          <img
            src={slide.media.src}
            alt=""
            className="absolute inset-0 size-full object-cover"
            width={1920}
            height={1080}
            fetchPriority="high"
            aria-hidden="true"
          />
        )}
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 md:pb-24 lg:px-8">
          <div
            key={activeSlide}
            className="max-w-3xl animate-hero-in transition-opacity duration-700 ease-out"
          >
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.22em] text-on-media-accent">
              {slide.eyebrow}
            </p>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[0.95] text-on-media md:text-7xl">
              {slide.title}
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-on-media-muted md:text-lg">
              {slide.description}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild variant="gold" size="lg">
                <Link to="/events">
                  Explore Our Work <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outlineGold" size="lg">
                <Link to="/contact" search={{ event: undefined, service: undefined }}>
                  Let&apos;s Create Together
                </Link>
              </Button>
            </div>
          </div>
        </div>
        <div
          className="absolute bottom-7 right-5 z-20 flex items-center gap-2 md:right-8"
          aria-label="Hero carousel controls"
        >
          <Button
            variant="ghostGold"
            size="icon"
            onClick={() => goToSlide(activeSlide - 1)}
            aria-label="Previous hero slide"
          >
            <ArrowLeft className="size-5" />
          </Button>
          <div className="flex items-center gap-2 px-1" role="tablist" aria-label="Hero slides">
            {heroSlides.map((item, index) => (
              <button
                key={item.eyebrow}
                type="button"
                role="tab"
                aria-selected={activeSlide === index}
                aria-label={`Show ${item.eyebrow} slide`}
                onClick={() => goToSlide(index)}
                className={`size-2.5 rounded-full border transition-all ${activeSlide === index ? "scale-125 border-primary bg-primary" : "border-on-media/70 bg-transparent"}`}
              />
            ))}
          </div>
          <Button
            variant="ghostGold"
            size="icon"
            onClick={() => goToSlide(activeSlide + 1)}
            aria-label="Next hero slide"
          >
            <ArrowRight className="size-5" />
          </Button>
        </div>
      </section>

      <section className="section-band">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1fr_0.9fr] lg:px-8">
          <div className="reveal relative min-h-[34rem] overflow-hidden rounded-lg">
            <img
              src={preWeddingHero}
              alt="Couple photographed at golden hour"
              loading="lazy"
              width={1408}
              height={1008}
              className="absolute inset-0 size-full object-cover image-zoom"
            />
          </div>
          <div className="reveal">
            <p className="section-kicker">Inside RAKZS Studio</p>
            <h2 className="mt-4 font-display text-5xl font-semibold leading-tight md:text-6xl">
              Stories remembered by how they felt.
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground">
              The best photographs bring back more than a moment. They remind you of the people,
              laughter and emotions that made it special.
            </p>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              At RAKZS Studio, we create photography and cinematic films for weddings, family
              celebrations and businesses, with care for every story we capture.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-5 border-t border-border pt-7 text-sm text-muted-foreground">
              <span>
                <strong className="block font-display text-3xl text-primary">Still</strong>
                Photography
              </span>
              <span>
                <strong className="block font-display text-3xl text-primary">Motion</strong>
                Cinematic films
              </span>
            </div>
            <Button asChild variant="outlineGold" className="mt-8">
              <Link to="/about">
                Meet the Studio <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section-band bg-card">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeader
            eyebrow="Our Services"
            title="Every story deserves its own way of being told."
            description="From weddings and family milestones to professional events and brands, we capture what makes each story meaningful."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {serviceCategories.map((category) => (
              <CategoryCard
                key={category.slug}
                category={category}
                content={serviceCards[category.slug]}
              />
            ))}
          </div>
          <div data-reveal="up" className="mt-12 text-center">
            <Button asChild variant="gold">
              <Link to="/events">
                View All Services <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* <section className="section-band">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeader eyebrow="What We Create" title="From first frame to final cut." />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = [Aperture, Clapperboard, Images, Sparkles][index] ?? Aperture;
              return (
                <div
                  key={service.slug}
                  className="reveal rounded-lg border border-border bg-card p-7"
                >
                  <Icon className="size-7 text-primary" />
                  <h3 className="mt-8 font-display text-3xl">{service.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-muted-foreground">
                    {service.description}
                  </p>
                  <Link
                    to="/contact"
                    search={{ service: service.title, event: undefined }}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                  >
                    Enquire <ArrowRight className="size-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section> */}

      <ProcessTimeline process={homeProcess} images={homeProcessImages} />
      <VideoModal />

      {clientStories.length > 0 ? (
        <section className="section-band">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeader
              eyebrow="Client Stories"
              title="The memories are theirs. The words should be too."
              description="Real experiences, shared by the people whose stories we've captured."
            />
            <div className="grid gap-5 md:grid-cols-3">
              {clientStories.map((item) => (
                <blockquote key={item.name} className="reveal border-l border-primary bg-card p-7">
                  <p className="font-display text-2xl leading-relaxed text-foreground">
                    “{item.quote}”
                  </p>
                  <footer className="mt-7 text-sm text-primary">
                    {item.name}
                    <span className="mt-1 block text-muted-foreground">{item.role}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Parallax: image stays fixed to the viewport, content scrolls over it (clip-path keeps it inside this section on every device, incl. iOS) */}
      <section
        className="relative overflow-hidden bg-card py-24 md:py-32"
        style={{ clipPath: "inset(0)" }}
      >
        <img
          src={familyHero}
          alt="Family portrait photographed by RAKZS Studio"
          loading="lazy"
          width={1408}
          height={1008}
          className="fixed inset-0 h-screen w-full object-cover opacity-25 will-change-transform"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative mx-auto max-w-4xl px-5 text-center">
          <p
            data-reveal="up"
            className="text-[0.72rem] font-bold uppercase tracking-[0.22em] text-on-media-accent"
          >
            Begin Your Story
          </p>
          <h2
            data-reveal="up"
            className="mt-5 font-display text-5xl font-semibold text-on-media md:text-7xl"
          >
            Let&apos;s create something worth remembering.
          </h2>
          <p
            data-reveal="up"
            className="mx-auto mt-6 max-w-2xl text-base leading-8 text-on-media-muted md:text-lg"
          >
            Whether it&apos;s your wedding, a family celebration or a business project, we&apos;d
            love to hear what you&apos;re planning.
          </p>
          <Button asChild variant="gold" size="lg" className="mt-8" data-reveal="up">
            <Link to="/contact" search={{ event: undefined, service: undefined }}>
              Start an Enquiry <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
