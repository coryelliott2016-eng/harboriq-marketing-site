import { usePageMeta } from "@/hooks/use-page-meta";
import { SiteLayout } from "@/components/layout/site-layout";
import { Link } from "wouter";
import { Compass, Anchor, ShieldCheck, BadgeCheck, Wrench, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import founderImage from "@/assets/founder-portrait.jpg";
import dockImage from "@/assets/founder-on-water.jpg";

export default function About() {
  usePageMeta({
    title: "About",
    description: "Meet HarborIQ founder Cory Elliott and explore the marine-service workflow thesis behind HarborIQ, Inc., a Florida corporation.",
    path: "/about",
  });

  return (
    <SiteLayout>
      <section className="bg-brand-900 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-wide text-amber-400">About</span>
          <h1 className="mt-4 text-xl font-display font-bold text-white">
            A founder-led focus on marine-service coordination
          </h1>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr,320px] lg:items-start">
            <div className="prose prose-sm max-w-none dark:prose-invert">
              <p className="text-base text-muted-foreground">
                Cory Elliott is the founder of HarborIQ, Inc., a Florida corporation. HarborIQ is
                developing software for mobile marine mechanics, boatyards, and marinas, with a
                focus on vessel-specific history, field coordination, and customer communication.
              </p>
              <p className="text-base text-muted-foreground mt-4">
                The thesis is that connected records can help teams spend less time reconstructing
                the context of a job. That needs validation with intended users, not assumptions
                about measured outcomes or customer adoption.
              </p>
              <p className="text-base text-muted-foreground mt-4">
                The intended product scope includes CRM, explainable dispatch, Stripe-based invoicing,
                marina and slip management, an offline field app, and a customer portal. Marketing-site
                availability does not verify SaaS production readiness.
              </p>
              <p className="text-base text-muted-foreground mt-4">
                The mission is straightforward: give marine service businesses of any size — from a
                solo mobile mechanic to a multi-slip marina — one system that actually understands
                how their work is structured.
              </p>
            </div>
            <div className="rounded-xl border border-card-border overflow-hidden">
              <img
                src={founderImage}
                alt="Cory Elliott, founder of HarborIQ"
                width={1200}
                height={1500}
                loading="lazy"
                decoding="async"
                className="w-full object-cover"
                data-testid="img-founder-portrait"
              />
            </div>
          </div>

          {/* Marine workflow thesis */}
          <div
            id="off-the-hook"
            className="mt-16 scroll-mt-20 overflow-hidden rounded-xl border border-white/10 bg-brand-950"
          >
            <div>
              <div className="relative h-48 sm:h-64">
                <img
                  src={dockImage}
                  alt="Founder Cory Elliott at the helm on the water near Sarasota, Florida"
                  width={921}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_18%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/30 to-transparent" />
              </div>
              <div className="p-6 sm:p-10">
                <span className="text-xs font-semibold uppercase tracking-wide text-amber-400">
                  Born at the dock
                </span>
                <h2 className="mt-4 text-xl font-display font-bold text-white">
                  Keep the job connected from dock to desk
                </h2>
                <p className="mt-4 text-base text-white/70">
                  A marine-service job can involve vessel history, findings recorded at the dock,
                  parts, estimates, and follow-up. When those details are spread across notebooks
                  and message threads, handoffs can become harder to follow.
                </p>
                <p className="mt-4 text-base text-white/70">
                  HarborIQ is intended to connect vessel records with work orders, scheduling,
                  and invoicing. The aim is a shared view of the job for the office, technicians,
                  and customer, rather than another isolated record.
                </p>
                <p className="mt-4 text-base text-white/70">
                  Pilot evaluation should test that thesis against real requirements. Contact Cory
                  to discuss current scope, release evidence, and evaluation priorities.
                </p>
                <ul className="mt-6 flex flex-wrap gap-2" data-testid="list-off-the-hook-chips">
                  {[
                    { icon: BadgeCheck, label: "Founder-led product thesis" },
                    { icon: Wrench, label: "Mobile marine repair" },
                    { icon: MapPin, label: "Sarasota, FL" },
                  ].map((chip) => (
                    <li
                      key={chip.label}
                      className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300"
                    >
                      <chip.icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {chip.label}
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  variant="outline"
                  className="mt-8 bg-white/5 text-white border-white/20 hover:bg-white/10"
                  data-testid="button-about-mobile-mechanics"
                >
                  <Link href="/solutions/mobile-mechanics">
                    See it for mobile mechanics <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-3">
            <ValueCard icon={Compass} title="Marine-specific" body="Built around vessels, slips, and dock realities — not adapted from generic field service software." />
            <ValueCard icon={Anchor} title="Connected scope" body="Intended CRM, dispatch, invoicing, marina, field app, and portal workflows — ask about current availability." />
            <ValueCard icon={ShieldCheck} title="Evidence before promises" body="Review the stated security architecture alongside release-specific verification, not as a certification or guarantee." />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function ValueCard({ icon: Icon, title, body }: { icon: typeof Compass; title: string; body: string }) {
  return (
    <div className="rounded-lg border border-card-border bg-card p-6">
      <Icon className="h-6 w-6 text-teal-700" aria-hidden="true" />
      <h3 className="mt-3 text-base font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{body}</p>
    </div>
  );
}
