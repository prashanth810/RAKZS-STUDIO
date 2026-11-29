import { createFileRoute } from "@tanstack/react-router";
import { Globe, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

import corporateHero from "@/assets/rakzs-corporate.jpg";
import { PageHero } from "@/components/rakzs/PageHero";
import { studioContact } from "@/data/site";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — RAKZS STUDIO" },
      {
        name: "description",
        content:
          "How RAKZS STUDIO collects, uses, stores and protects your information, including enquiries, photographs, videos, cookies and your privacy rights.",
      },
      { property: "og:title", content: "Privacy Policy — RAKZS STUDIO" },
      {
        property: "og:description",
        content: "Our approach to enquiry information, image usage, cookies and client privacy.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPolicyPage,
});

// ✏️ Update these two dates whenever you publish a change
const EFFECTIVE_DATE = "29 November 2026";
const LAST_UPDATED = "29 November 2026";
const POLICY_DATE_ISO = "2026-11-29";

/* ------------------------------------------------------------------
   Large-screen sizing (TVs, projectors, 2K / 4K monitors)
   Desktop (below 1920px) is unchanged. Bigger screens scale up at
   1920px, 2560px and 3200px.
------------------------------------------------------------------ */
const WRAP =
  "mx-auto max-w-7xl px-5 min-[1024px]:px-8 min-[1920px]:max-w-[1640px] min-[1920px]:px-12 min-[2560px]:max-w-[2200px] min-[2560px]:px-16 min-[3200px]:max-w-[2900px]";

const LAYOUT =
  "grid gap-10 min-[1024px]:grid-cols-[17rem_1fr] min-[1024px]:gap-14 min-[1920px]:grid-cols-[22rem_1fr] min-[1920px]:gap-16 min-[2560px]:grid-cols-[30rem_1fr] min-[2560px]:gap-24 min-[3200px]:grid-cols-[40rem_1fr]";

const BODY_TEXT = "max-w-[78ch] text-[clamp(1rem,1.1vw,2rem)] leading-[1.8]";

const CARD =
  "scroll-mt-28 rounded-lg border border-border bg-card p-6 shadow-cinematic min-[768px]:p-9 min-[1920px]:p-12 min-[2560px]:scroll-mt-40 min-[2560px]:rounded-2xl min-[2560px]:p-16 min-[3200px]:p-24";

type Block =
  { type: "p"; text: string } | { type: "h"; text: string } | { type: "list"; items: string[] };

type Section = { id: string; title: string; blocks: Block[]; contact?: boolean };

const sections: Section[] = [
  {
    id: "introduction",
    title: "Introduction",
    blocks: [
      { type: "p", text: "Welcome to RAKZS STUDIO." },
      {
        type: "p",
        text: "At RAKZS STUDIO, we respect your privacy and are committed to protecting the personal information you share with us.",
      },
      {
        type: "p",
        text: "This Privacy Policy explains how we collect, use, store, process and protect your information when you visit our website, submit an enquiry, contact us through WhatsApp or engage our photography, cinematography and related services.",
      },
      {
        type: "p",
        text: "By using our website or submitting an enquiry, you acknowledge that you have read this Privacy Policy.",
      },
    ],
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    blocks: [
      {
        type: "p",
        text: "We may collect the following categories of information depending on how you interact with us.",
      },
      { type: "h", text: "A. Personal Information" },
      { type: "p", text: "When you submit an enquiry or contact us, we may collect:" },
      {
        type: "list",
        items: [
          "Full name",
          "Mobile number",
          "Email address, if provided",
          "Event or service type",
          "Event date",
          "Event location",
          "Selected photography or videography services",
          "Additional event requirements and messages",
        ],
      },
      { type: "h", text: "B. Event-Related Information" },
      { type: "p", text: "To understand and provide the requested services, we may collect:" },
      {
        type: "list",
        items: [
          "Event details and schedules",
          "Number of functions or event days",
          "Venue and location information",
          "Photography and videography preferences",
          "Special requests and other project-related information",
        ],
      },
      { type: "h", text: "C. Website and Technical Information" },
      {
        type: "p",
        text: "When you visit our website, certain technical information may be collected depending on the website configuration and tools being used. This may include:",
      },
      {
        type: "list",
        items: [
          "IP address",
          "Browser type and version",
          "Device information",
          "Pages visited",
          "Website interaction and usage information",
          "Cookies and similar technologies, where enabled",
        ],
      },
    ],
  },
  {
    id: "how-we-use-your-information",
    title: "How We Use Your Information",
    blocks: [
      {
        type: "p",
        text: "We use the information collected for legitimate business and service-related purposes, including:",
      },
      {
        type: "list",
        items: [
          "Responding to enquiries and customer requests.",
          "Checking event dates and service availability.",
          "Preparing customised quotations and packages.",
          "Communicating about photography and videography requirements.",
          "Coordinating bookings and event arrangements.",
          "Providing the services requested by customers.",
          "Managing payments, invoices and business records where applicable.",
          "Improving our website, customer experience and services.",
          "Responding to customer concerns and support requests.",
          "Meeting applicable legal and regulatory obligations.",
        ],
      },
      {
        type: "p",
        text: "We only seek information that is reasonably necessary for the relevant purpose.",
      },
    ],
  },
  {
    id: "communication",
    title: "Communication Through WhatsApp, Phone and Email",
    blocks: [
      {
        type: "p",
        text: "Customers may contact RAKZS STUDIO through WhatsApp, telephone calls, email or website enquiry forms.",
      },
      {
        type: "p",
        text: "When you choose to communicate through these services, the information you share may be processed by the respective service providers under their own privacy policies and terms.",
      },
      { type: "p", text: "We use these communication channels to:" },
      {
        type: "list",
        items: [
          "Respond to your enquiries.",
          "Discuss service requirements.",
          "Share quotations and relevant information.",
          "Coordinate event details.",
          "Provide booking-related updates.",
        ],
      },
      {
        type: "p",
        text: "Please avoid sharing unnecessary sensitive personal information through these communication channels.",
      },
    ],
  },
  {
    id: "photography-and-images",
    title: "Photography, Videography and Personal Images",
    blocks: [
      {
        type: "p",
        text: "Photography and videography services may involve capturing identifiable photographs and videos of customers, family members, guests and other individuals attending an event.",
      },
      {
        type: "p",
        text: "RAKZS STUDIO handles such material responsibly and uses it for the purposes agreed with the customer and as permitted by applicable law.",
      },
      { type: "h", text: "Portfolio and Promotional Usage" },
      {
        type: "p",
        text: "We may wish to showcase selected photographs, videos and completed projects through:",
      },
      {
        type: "list",
        items: [
          "Our official website.",
          "Instagram, Facebook and other social media platforms.",
          "Digital portfolios.",
          "Promotional materials and advertisements.",
          "Business presentations and marketing campaigns.",
        ],
      },
      {
        type: "p",
        text: "We will seek appropriate permission before using identifiable client photographs or videos for portfolio display or promotional purposes.",
      },
      {
        type: "p",
        text: "Agreeing to photography or videography services does not automatically mean agreeing to promotional publication.",
      },
      {
        type: "p",
        text: "Where permission is provided, the agreed usage and any applicable restrictions will be respected.",
      },
      {
        type: "p",
        text: "If you have questions or concerns about material already published with your permission, please contact us.",
      },
    ],
  },
  {
    id: "sharing-of-information",
    title: "Sharing of Information",
    blocks: [
      {
        type: "p",
        text: "RAKZS STUDIO does not sell customers' personal information to third parties.",
      },
      {
        type: "p",
        text: "We may share relevant information with trusted service providers when necessary to operate our business and deliver requested services. These may include:",
      },
      {
        type: "list",
        items: [
          "Website hosting and technical service providers.",
          "Website form and communication service providers.",
          "WhatsApp and email service providers.",
          "Payment service providers, where applicable.",
          "Professional photographers, videographers and editors working on your project.",
          "Other service partners involved in fulfilling your booking.",
          "Legal or regulatory authorities when disclosure is required by applicable law.",
        ],
      },
      {
        type: "p",
        text: "We aim to share only the information reasonably necessary for the relevant purpose.",
      },
      {
        type: "p",
        text: "Service providers may process information under their own applicable privacy terms and contractual obligations.",
      },
    ],
  },
  {
    id: "data-storage-and-retention",
    title: "Data Storage and Retention",
    blocks: [
      {
        type: "p",
        text: "We retain personal information only for as long as reasonably necessary for the purposes for which it was collected, including:",
      },
      {
        type: "list",
        items: [
          "Responding to customer enquiries.",
          "Managing confirmed bookings.",
          "Completing photography and videography projects.",
          "Maintaining relevant business and financial records.",
          "Resolving disputes.",
          "Meeting legal and regulatory requirements.",
        ],
      },
      {
        type: "p",
        text: "Photographs, videos and project files may be retained according to the agreed service arrangements, delivery requirements and applicable retention obligations.",
      },
      {
        type: "p",
        text: "When information is no longer required, we will take reasonable steps to delete it or otherwise dispose of it securely, subject to applicable legal requirements.",
      },
    ],
  },
  {
    id: "data-security",
    title: "Data Security",
    blocks: [
      {
        type: "p",
        text: "We take reasonable technical and organisational measures to protect the personal information entrusted to us against unauthorised access, misuse, alteration, disclosure or loss.",
      },
      {
        type: "p",
        text: "However, no method of electronic transmission or storage can be guaranteed to be completely secure.",
      },
      {
        type: "p",
        text: "We encourage customers to use appropriate care when sharing personal information through online platforms and communication services.",
      },
    ],
  },
  {
    id: "cookies",
    title: "Cookies and Website Technologies",
    blocks: [
      {
        type: "p",
        text: "Our website may use cookies or similar technologies to support website functionality, improve user experience and understand website performance. Depending on the tools configured, these technologies may help us:",
      },
      {
        type: "list",
        items: [
          "Remember website preferences.",
          "Understand website usage.",
          "Measure website performance.",
          "Improve website functionality.",
          "Evaluate marketing effectiveness, where applicable.",
        ],
      },
      {
        type: "p",
        text: "Where consent is required, applicable cookies and tracking technologies will be enabled only in accordance with the relevant consent requirements.",
      },
      {
        type: "p",
        text: "You may also manage cookies through your browser settings. Disabling certain cookies may affect some website functionality.",
      },
    ],
  },
  {
    id: "third-party-services",
    title: "Third-Party Websites and Services",
    blocks: [
      {
        type: "p",
        text: "Our website may contain links to external websites or services, including social media platforms, Google Maps and WhatsApp.",
      },
      {
        type: "p",
        text: "These external services operate independently and have their own privacy policies and terms.",
      },
      {
        type: "p",
        text: "RAKZS STUDIO is not responsible for the privacy practices or content of third-party websites.",
      },
      {
        type: "p",
        text: "We recommend reviewing their privacy policies before sharing personal information with them.",
      },
    ],
  },
  {
    id: "your-rights",
    title: "Your Privacy Rights and Choices",
    blocks: [
      { type: "p", text: "Subject to applicable laws, you may contact us to:" },
      {
        type: "list",
        items: [
          "Request information about the personal data we hold about you.",
          "Request correction of inaccurate or incomplete information.",
          "Request deletion of personal information where applicable.",
          "Withdraw consent where processing is based on consent.",
          "Raise concerns about how your information is handled.",
          "Request that we address a privacy-related complaint.",
        ],
      },
      {
        type: "p",
        text: "Certain information may need to be retained where required by law or necessary for legitimate contractual and business obligations.",
      },
      {
        type: "p",
        text: "Requests will be reviewed and handled in accordance with applicable legal requirements.",
      },
    ],
  },
  {
    id: "childrens-privacy",
    title: "Children's Privacy",
    blocks: [
      {
        type: "p",
        text: "Our website and services are not intended to collect personal information directly from children without appropriate involvement and authorisation from a parent or lawful guardian.",
      },
      { type: "p", text: "Photography and videography at family events may include children." },
      {
        type: "p",
        text: "Where necessary, appropriate permission must be obtained from the parent or lawful guardian for relevant photography, videography and any promotional use of identifiable images.",
      },
    ],
  },
  {
    id: "changes",
    title: "Changes to This Privacy Policy",
    blocks: [
      {
        type: "p",
        text: "RAKZS STUDIO may update this Privacy Policy from time to time to reflect changes in our services, website functionality, business practices or applicable legal requirements.",
      },
      {
        type: "p",
        text: "Any revised version will be published on this page with an updated revision date.",
      },
      { type: "p", text: "We encourage visitors and customers to review this page periodically." },
    ],
  },
  {
    id: "contact-us",
    title: "Contact Us",
    contact: true,
    blocks: [
      {
        type: "p",
        text: "If you have any questions, concerns, requests or complaints regarding this Privacy Policy or the handling of your personal information, please contact us.",
      },
    ],
  },
];

function renderBlock(block: Block, i: number) {
  if (block.type === "h") {
    return (
      <h3
        key={i}
        className="mt-8 font-display text-xl font-semibold text-foreground min-[1920px]:text-2xl min-[2560px]:mt-14 min-[2560px]:text-4xl min-[3200px]:text-5xl"
      >
        {block.text}
      </h3>
    );
  }
  if (block.type === "list") {
    return (
      <ul key={i} className="mt-4 grid gap-2.5 min-[2560px]:mt-6 min-[2560px]:gap-4">
        {block.items.map((item) => (
          <li
            key={item}
            className={`flex gap-3 text-muted-foreground min-[2560px]:gap-5 ${BODY_TEXT}`}
          >
            {/* dot size + position follow the text size automatically */}
            <span
              aria-hidden="true"
              className="mt-[0.7em] size-[0.4em] shrink-0 rounded-full bg-primary"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <p key={i} className={`mt-4 text-muted-foreground first:mt-0 min-[2560px]:mt-6 ${BODY_TEXT}`}>
      {block.text}
    </p>
  );
}

function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Privacy Policy"
        title="Your trust, handled with care."
        description="How RAKZS STUDIO collects, uses, stores and protects your information, from the first enquiry to the final delivery."
        image={corporateHero}
      />

      <section
        id="policy-content"
        className="section-band scroll-mt-20 min-[1920px]:scroll-mt-28 min-[2560px]:scroll-mt-32"
      >
        <div className={WRAP}>
          {/* <div className="mb-8 flex flex-col gap-5 rounded-lg border border-border bg-card p-5 shadow-cinematic min-[640px]:flex-row min-[640px]:items-center min-[640px]:justify-between min-[640px]:p-7 min-[1920px]:mb-12 min-[1920px]:gap-8 min-[1920px]:p-9 min-[2560px]:mb-16 min-[2560px]:rounded-2xl min-[2560px]:p-12 min-[3200px]:p-14">
            <div className="flex items-start gap-4 min-[1920px]:gap-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary text-primary min-[1920px]:size-14 min-[2560px]:size-16">
                <ShieldCheck
                  className="size-5 min-[1920px]:size-6 min-[2560px]:size-8"
                  aria-hidden="true"
                />
              </span>
              <div>
                <p className="font-display text-lg font-semibold text-foreground min-[1920px]:text-2xl min-[2560px]:text-3xl">
                  Your privacy matters
                </p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground min-[1920px]:mt-2 min-[1920px]:text-lg min-[2560px]:text-xl">
                  Review how we handle your information and photography.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 border-t border-border pt-4 min-[640px]:border-l min-[640px]:border-t-0 min-[640px]:pl-6 min-[640px]:pt-0 min-[1920px]:gap-8 min-[1920px]:pl-9 min-[2560px]:gap-12 min-[2560px]:pl-12">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground min-[1920px]:text-sm min-[2560px]:text-base">
                  Effective date
                </p>
                <time
                  dateTime={POLICY_DATE_ISO}
                  className="mt-1 block text-sm font-medium text-foreground min-[1920px]:mt-2 min-[1920px]:text-lg min-[2560px]:text-xl"
                >
                  {EFFECTIVE_DATE}
                </time>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground min-[1920px]:text-sm min-[2560px]:text-base">
                  Last updated
                </p>
                <time
                  dateTime={POLICY_DATE_ISO}
                  className="mt-1 block text-sm font-medium text-foreground min-[1920px]:mt-2 min-[1920px]:text-lg min-[2560px]:text-xl"
                >
                  {LAST_UPDATED}
                </time>
              </div>
            </div>
          </div> */}

          <div className={`${LAYOUT} min-w-0`}>
            {/* Table of contents */}
            <aside className="min-[1024px]:sticky min-[1024px]:top-28 min-[1024px]:self-start min-[2560px]:top-40">
              <nav
                aria-label="Privacy policy sections"
                className="rounded-lg border border-border bg-card p-5 min-[1920px]:p-7 min-[2560px]:rounded-2xl min-[2560px]:p-10 min-[3200px]:p-14"
              >
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.22em] text-primary min-[1920px]:text-lg min-[2560px]:text-xl min-[3200px]:text-2xl">
                  On this page
                </p>
                <ol className="mt-4 grid gap-1 min-[640px]:grid-cols-2 min-[640px]:gap-x-4 min-[1024px]:grid-cols-1 min-[1024px]:max-h-[60vh] min-[1024px]:overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden min-[1920px]:mt-6 min-[2560px]:mt-8 min-[2560px]:gap-3">
                  {sections.map((section, index) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="flex min-h-11 items-center gap-3 rounded-md px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 min-[1920px]:gap-4 min-[1920px]:py-2 min-[1920px]:text-xl min-[2560px]:gap-6 min-[2560px]:px-4 min-[2560px]:py-3 min-[2560px]:text-2xl min-[3200px]:text-3xl"
                      >
                        <span className="font-display text-primary">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{section.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            {/* Sections */}
            <div className="grid min-w-0 gap-5 min-[1920px]:gap-8 min-[2560px]:gap-12">
              {sections.map((section, index) => (
                <article key={section.id} id={section.id} className={`${CARD} min-w-0`}>
                  <header className="flex min-w-0 items-start gap-4 border-b border-border pb-5 min-[2560px]:gap-8 min-[2560px]:pb-9">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-primary/40 bg-secondary font-display text-lg text-primary min-[1920px]:size-14 min-[1920px]:text-xl min-[2560px]:size-20 min-[2560px]:text-3xl min-[3200px]:size-28 min-[3200px]:text-5xl">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="min-w-0 pt-1 font-display text-2xl font-semibold leading-snug text-foreground min-[768px]:text-3xl min-[1920px]:text-4xl min-[2560px]:pt-3 min-[2560px]:text-5xl min-[3200px]:text-6xl">
                      {section.title}
                    </h2>
                  </header>

                  <div className="mt-6 min-[2560px]:mt-10">{section.blocks.map(renderBlock)}</div>

                  {section.contact ? (
                    <div className="mt-8 grid gap-5 rounded-lg border border-border bg-secondary/60 p-6 min-[1920px]:p-9 min-[2560px]:mt-14 min-[2560px]:gap-9 min-[2560px]:rounded-2xl min-[2560px]:p-14">
                      <p className="font-display text-xl font-semibold text-foreground min-[1920px]:text-2xl min-[2560px]:text-4xl min-[3200px]:text-6xl">
                        RAKZS STUDIO
                      </p>
                      <div className="grid gap-4 text-sm text-muted-foreground min-[1920px]:text-lg min-[2560px]:gap-7 min-[2560px]:text-3xl min-[3200px]:text-4xl">
                        <span className="flex gap-3 min-[2560px]:gap-6">
                          <Mail
                            className="mt-[0.2em] size-4 shrink-0 text-primary min-[1920px]:size-5 min-[2560px]:size-9 min-[3200px]:size-12"
                            aria-hidden="true"
                          />
                          <a
                            href={`mailto:${studioContact.email}?subject=Privacy%20Request`}
                            className="break-all transition-colors hover:text-primary"
                          >
                            {studioContact.email}
                          </a>
                        </span>
                        <span className="flex gap-3 min-[2560px]:gap-6">
                          <Globe
                            className="mt-[0.2em] size-4 shrink-0 text-primary min-[1920px]:size-5 min-[2560px]:size-9 min-[3200px]:size-12"
                            aria-hidden="true"
                          />
                          <a
                            href="https://rakzs-studio.vercel.app/"
                            target="_blank"
                            rel="noreferrer"
                            className="break-all transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            rakzs-studio.vercel.app
                          </a>
                        </span>
                        <span className="flex gap-3 min-[2560px]:gap-6">
                          <Phone
                            className="mt-[0.2em] size-4 shrink-0 text-primary min-[1920px]:size-5 min-[2560px]:size-9 min-[3200px]:size-12"
                            aria-hidden="true"
                          />
                          <a
                            href={`tel:${studioContact.phone.replace(/[^\d+]/g, "")}`}
                            className="transition-colors hover:text-primary"
                          >
                            {studioContact.phone}
                          </a>
                        </span>
                        <span className="flex gap-3 min-[2560px]:gap-6">
                          <MapPin
                            className="mt-[0.2em] size-4 shrink-0 text-primary min-[1920px]:size-5 min-[2560px]:size-9 min-[3200px]:size-12"
                            aria-hidden="true"
                          />
                          <span className="break-words">{studioContact.location}</span>
                        </span>
                      </div>
                      <div className="border-t border-border pt-5 min-[2560px]:pt-9">
                        <p className="font-semibold text-foreground min-[1920px]:text-lg min-[2560px]:text-3xl min-[3200px]:text-4xl">
                          Privacy Enquiries
                        </p>
                        <p className="mt-2 text-sm leading-7 text-muted-foreground min-[1920px]:text-lg min-[2560px]:mt-4 min-[2560px]:text-2xl min-[2560px]:leading-[1.8] min-[3200px]:text-3xl">
                          Please mention{" "}
                          <strong className="text-foreground">"Privacy Request"</strong> in the
                          subject or at the beginning of your communication so our team can identify
                          and review your request.
                        </p>
                      </div>
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
