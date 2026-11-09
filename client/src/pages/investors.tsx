import { useEffect } from "react";
import { usePageMeta } from "@/hooks/use-page-meta";
import { track } from "@/lib/analytics";
import founderPortrait from "@/assets/founder-portrait.jpg";
import { SiteLayout } from "@/components/layout/site-layout";
import { LeadForm } from "@/components/site/lead-form";
import { LogoLockup } from "@/components/site/logo";
import { Mail } from "lucide-react";

const productScope = [
  { title: "Customer and vessel records", body: "Connect customer details, vessel history, estimates, and work orders so teams can follow a job from inquiry through service." },
  { title: "Field coordination", body: "Explainable dispatch scoring, scheduling, and an offline-capable field app are intended to support work across docks and yards." },
  { title: "Billing and customer communication", body: "The scope includes Stripe-based invoicing and payments, a customer portal, and marina slip, mooring, and dry-stack workflows." },
];

const milestones = [
  { title: "Validate the core workflow", body: "Demonstrate a persisted customer-to-vessel-to-work-order-to-invoice workflow, including recovery from failures, on an identified release commit." },
  { title: "Verify operational safeguards", body: "Exercise two-tenant isolation and role permissions, payment webhook safety, delivered email, backup restoration, and monitoring before making readiness claims." },
  { title: "Learn through scoped pilots", body: "Agree pilot scope and acceptance criteria with participants, then use consented evidence to evaluate usability, adoption, and willingness to pay. No pilot dates or outcomes are promised here." },
];

const risks = [
  { title: "Adoption and market fit", body: "The thesis still needs validation with intended customers. Migration effort, training, seasonality, and existing tools may affect adoption; no market-size estimate or competitor comparison is offered as proof." },
  { title: "Execution and reliability", body: "Offline synchronization, tenant isolation, billing, and marina scheduling require release-specific verification. The marketing site is not evidence that these workflows are production-ready." },
  { title: "Commercial and operating assumptions", body: "Pricing, payment economics, support costs, and the pace of development remain assumptions to test. Founder-led execution also creates capacity and continuity risks." },
];

/** Smooth-scrolls to an in-page section id without touching the URL hash. */
function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Investors() {
  usePageMeta({
    title: "Investors",
    description: "Explore HarborIQ's marine-service thesis, intended product scope, release evidence, milestones, and risks. Contact founder Cory Elliott for investor inquiries.",
    path: "/investors",
  });

  useEffect(() => {
    track("investor_page_view", { path: "/investors" });
  }, []);

  return (
    <SiteLayout>
      <section className="bg-brand-900 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-wide text-amber-400">Investors · Company overview</span>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1fr,auto] lg:items-start">
            <div>
              <h1 className="max-w-3xl text-xl font-display font-bold leading-snug text-white">
                A marine-service workflow thesis, with evidence before promises.
              </h1>
              <p className="mt-6 max-w-2xl text-base text-white/70">
                HarborIQ, Inc., a Florida corporation, is developing software around the needs of
                marine-service teams. This page outlines the intended product, the questions still
                to validate, and the milestones that should inform an investor conversation.
              </p>
            </div>
            <LogoLockup className="hidden h-32 w-auto shrink-0 lg:block" />
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => {
                track("investor_cta_click", { target: "request-deck", location: "investors_hero" });
                scrollToId("request-deck");
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-amber-500 px-5 text-sm font-semibold text-brand-950 transition-colors hover:bg-amber-400"
              data-testid="button-hero-request-deck"
            >
              Make an investor inquiry
            </button>
            <button
              type="button"
              onClick={() => scrollToId("product-status")}
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/20 px-5 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
            >
              Review release status
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Problem and intended customers" title="Keep the vessel, the job, and the customer connected" />
          <p className="mt-6 max-w-3xl text-base text-muted-foreground">
            Marine-service work can span vessel-specific history, changing dockside schedules,
            parts, estimates, and customer updates. When these records are spread across paper,
            spreadsheets, and messages, teams have to reconstruct context before they can act.
          </p>
          <p className="mt-4 max-w-3xl text-base text-muted-foreground">
            HarborIQ is intended for mobile marine mechanics, boatyards, marinas, and service
            departments at marine dealers. The founder-led thesis is that a shared, marine-specific
            workflow can reduce that fragmentation. This is a product hypothesis, not a measured
            efficiency claim or a statement that existing tools cannot serve these businesses.
          </p>
        </div>
      </section>

      <section className="bg-muted/40 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Product scope" title="From service inquiry to follow-through" />
          <Cards items={productScope} />
          <p className="mt-6 text-sm text-muted-foreground">
            These are intended capabilities, not a production acceptance checklist. Interface
            previews use sample data and are not customer accounts or evidence of live adoption.
          </p>
        </div>
      </section>

      <section id="product-status" className="scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Release status" title="Marketing-site availability is not SaaS readiness" />
          <p className="mt-6 max-w-3xl text-base text-muted-foreground">
            The public marketing site presents the product and accepts inquiries when its services
            are configured. Its availability does not verify SaaS production readiness. We do not
            claim general availability or a completed production end-to-end test.
          </p>
          <p className="mt-4 max-w-3xl text-base text-muted-foreground">
            Release-specific evidence is needed for persisted workflows, access control, billing,
            email delivery, and recovery. No platform completion percentage or test count is
            published here. Customer counts, paying-customer status, and current revenue are not
            established by the evidence available for this page; no conclusion about them is implied.
          </p>
        </div>
      </section>

      <section className="bg-muted/40 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Planned business model" title="Subscriptions, with payment workflows to validate" />
          <p className="mt-6 max-w-3xl text-base text-muted-foreground">
            The proposed model is tiered software subscriptions for different team sizes, with
            integrated payment workflows as part of the product scope. The pricing page contains
            draft early-access pricing, subject to change. Payment monetization, margins, and
            customer economics need validation; no incremental ARR benchmark or revenue forecast
            is asserted.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Milestones" title="What should be demonstrated next" />
          <Cards items={milestones} />
        </div>
      </section>

      <section className="bg-muted/40 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Risks and open questions" title="The work that remains to validate the thesis" />
          <Cards items={risks} />
        </div>
      </section>

      <section id="founder" className="scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Founder" title="Cory Elliott — Founder" />
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr,340px] lg:items-start">
            <p className="text-base text-muted-foreground">
              Cory Elliott is the founder of HarborIQ. The founder-led focus is marine-service
              coordination: keeping vessel records, field work, and customer communication in one
              workflow. Contact Cory to discuss the thesis, current evidence, and development priorities.
            </p>
            <div className="overflow-hidden rounded-xl border border-white/10 bg-brand-900">
              <img
                src={founderPortrait}
                alt="Cory Elliott, founder of HarborIQ"
                width={1200}
                height={1500}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-top"
                data-testid="img-investors-founder"
              />
              <div className="p-6 sm:p-8">
                <p className="text-sm font-semibold text-white">Cory Elliott</p>
                <p className="mt-1 text-sm text-white/60">Founder · HarborIQ, Inc.</p>
                <a href="mailto:Cory@HarborIQ.com" className="mt-5 flex items-center gap-2 text-sm text-white/75 hover:text-white" data-testid="link-founder-email">
                  <Mail className="h-4 w-4 text-amber-400" aria-hidden="true" /> Cory@HarborIQ.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="request-deck" className="scroll-mt-20 bg-brand-950 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr,460px] lg:items-start">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wide text-amber-400">Investor inquiries</span>
              <h2 className="mt-4 text-xl font-display font-bold text-white">Start a diligence conversation</h2>
              <p className="mt-4 max-w-lg text-base text-white/70">
                Ask Cory about available product materials, release evidence, and planned milestones.
                This page does not announce an active fundraising round or publish funding terms.
              </p>
              <p className="mt-4 max-w-lg text-sm text-white/70" data-testid="text-round-details">
                Nothing on this page is an offer to sell, or a solicitation of an offer to buy, any security.
              </p>
              <a href="mailto:Cory@HarborIQ.com" className="mt-8 flex items-center gap-2 text-sm text-white/80 hover:text-white" data-testid="link-cta-email">
                <Mail className="h-4 w-4 text-amber-400" aria-hidden="true" /> Cory@HarborIQ.com
              </a>
            </div>
            <div className="rounded-xl border border-card-border bg-card p-6 sm:p-8">
              <LeadForm
                source="investors_page"
                compact
                defaultTeamSize="enterprise"
                hideTeamSize
                title="Investor inquiry"
                description="Send your details and questions for direct follow-up."
                submitLabel="Send inquiry"
                businessLabel="Firm or organization"
                businessPlaceholder="Harbor Lane Capital"
                footnote="Investor inquiries only. We'll reach out directly — no mailing list."
              />
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Cards({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className="mt-10 grid gap-6 md:grid-cols-3">
      {items.map((item) => (
        <div key={item.title} className="rounded-lg border border-card-border bg-card p-6">
          <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
        </div>
      ))}
    </div>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="max-w-2xl">
      <span className="text-xs font-semibold uppercase tracking-wide text-teal-700">{eyebrow}</span>
      <h2 className="mt-3 text-xl font-display font-bold text-foreground">{title}</h2>
    </div>
  );
}
