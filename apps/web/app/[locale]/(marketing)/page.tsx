import Link from 'next/link';

import {
  ArrowRightIcon,
  CheckCircle2,
  Clock,
  FileLock2,
  Gavel,
  Layers,
  ScrollText,
  ShieldCheck,
  UserCheck,
  Workflow,
} from 'lucide-react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@kit/ui/accordion';
import {
  BentoGrid,
  BentoGridItem,
  HoverEffect,
  InfiniteMovingCards,
  Spotlight,
  Timeline,
} from '@kit/ui/aceternity';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@kit/ui/card';
import { CtaButton, Hero, Pill, SecondaryHero } from '@kit/ui/marketing';
import { Trans } from '@kit/ui/trans';

function Home() {
  return (
    <div className="flex flex-col gap-y-24 py-14 md:gap-y-32">
      <HeroSection />
      <RegulatoryAnchors />
      <ProblemSection />
      <SolutionSection />
      <HowItWorksSection />
      <DifferentiationSection />
      <IntegrationsSection />
      <TrustStackSection />
      <FounderSection />
      <PricingTeaserSection />
      <FaqSection />
      <FinalCtaSection />
    </div>
  );
}

export default Home;

function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <Spotlight
        className="-top-40 left-0 md:-top-20 md:left-60"
        fill="var(--brand)"
      />
      <div className="relative z-10">
        <Hero
          pill={
            <Pill label={<Trans i18nKey="marketing.landing.pill.label" />}>
              <span>
                <Trans i18nKey="marketing.landing.pill.text" />
              </span>
            </Pill>
          }
          title={
            <span className="text-secondary-foreground">
              <Trans i18nKey="marketing.landing.hero.headline" />
            </span>
          }
          subtitle={
            <span>
              <Trans i18nKey="marketing.landing.hero.subhead" />
            </span>
          }
          cta={<PrimaryHeroCtas />}
        />
        <p className="text-muted-foreground mt-6 text-center text-sm">
          <Trans i18nKey="marketing.landing.hero.trustMicroline" />
        </p>
      </div>
    </section>
  );
}

function PrimaryHeroCtas() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <CtaButton
        className="h-11 text-sm"
        render={
          <Link href="/contact">
            <span className="flex items-center gap-x-1.5">
              <Trans i18nKey="marketing.landing.hero.ctaPrimary" />
              <ArrowRightIcon className="h-4 w-4" />
            </span>
          </Link>
        }
      />
      <CtaButton
        variant="outline"
        className="h-11 text-sm"
        render={
          <Link href="/contact">
            <Trans i18nKey="marketing.landing.hero.ctaSecondary" />
          </Link>
        }
      />
    </div>
  );
}

function RegulatoryAnchors() {
  const anchors = [
    {
      key: 'marketing.landing.anchors.item1',
      label: 'Regulatório',
      source: 'Reforma Tributária · IBS/CBS · split payment',
      icon: <Gavel className="text-brand h-5 w-5" />,
    },
    // {
    //   key: 'marketing.landing.anchors.item2',
    //   label: 'Residência de dados',
    //   source: 'LGPD · Dados no Brasil',
    //   icon: <FileLock2 className="text-brand h-5 w-5" />,
    // },
    {
      key: 'marketing.landing.anchors.item3',
      label: 'Expertise fundadora',
      source: '15 anos em compliance enterprise',
      icon: <UserCheck className="text-brand h-5 w-5" />,
    },
  ];

  const items = anchors.map((anchor) => ({
    quote: (
      <div className="flex items-start gap-3">
        {anchor.icon}
        <p className="text-foreground/90 text-sm leading-snug">
          <Trans i18nKey={anchor.key} />
        </p>
      </div>
    ),
    name: anchor.label,
    title: anchor.source,
  }));

  return (
    <section className="container mx-auto">
      <div className="mb-8 text-center">
        <p className="text-brand text-xs font-semibold tracking-widest uppercase">
          <Trans i18nKey="marketing.landing.anchors.eyebrow" />
        </p>
        <p className="text-muted-foreground mt-2 text-sm font-medium">
          <Trans i18nKey="marketing.landing.anchors.heading" />
        </p>
      </div>
      <InfiniteMovingCards
        items={items}
        direction="left"
        speed="slow"
        className="mx-auto"
      />
    </section>
  );
}

function ProblemSection() {
  const cards: Array<{ titleKey: string; amountKey: string; bodyKey: string }> =
    [
      {
        titleKey: 'marketing.landing.problem.card1Title',
        amountKey: 'marketing.landing.problem.card1Amount',
        bodyKey: 'marketing.landing.problem.card1Body',
      },
      {
        titleKey: 'marketing.landing.problem.card2Title',
        amountKey: 'marketing.landing.problem.card2Amount',
        bodyKey: 'marketing.landing.problem.card2Body',
      },
      {
        titleKey: 'marketing.landing.problem.card3Title',
        amountKey: 'marketing.landing.problem.card3Amount',
        bodyKey: 'marketing.landing.problem.card3Body',
      },
    ];

  return (
    <section className="container mx-auto">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-brand mb-4 text-xs font-semibold tracking-widest uppercase">
          <Trans i18nKey="marketing.landing.problem.eyebrow" />
        </p>
        <h2 className="text-3xl font-normal tracking-tight md:text-4xl xl:text-5xl">
          <Trans i18nKey="marketing.landing.problem.heading" />
        </h2>
        <p className="text-muted-foreground mt-5 text-lg">
          <Trans i18nKey="marketing.landing.problem.body" />
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {cards.map((card) => (
          <Card key={card.titleKey} className="bg-card">
            <CardHeader>
              <CardDescription className="text-brand text-xs font-semibold tracking-widest uppercase">
                <Trans i18nKey={card.titleKey} />
              </CardDescription>
              <CardTitle className="text-2xl font-medium">
                <Trans i18nKey={card.amountKey} />
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground text-sm">
              <Trans i18nKey={card.bodyKey} />
            </CardContent>
          </Card>
        ))}
      </div>

      <p className="text-muted-foreground mt-6 text-center text-xs">
        <Trans i18nKey="marketing.landing.problem.sources" />
      </p>
    </section>
  );
}

function SolutionSection() {
  const pillars: Array<{
    icon: React.ReactNode;
    labelKey: string;
    titleKey: string;
    bodyKey: string;
    bullets: string[];
    className?: string;
  }> = [
    {
      icon: <ShieldCheck className="text-brand h-5 w-5" />,
      labelKey: 'marketing.landing.solution.pillar1Label',
      titleKey: 'marketing.landing.solution.pillar1Title',
      bodyKey: 'marketing.landing.solution.pillar1Body',
      bullets: [
        'marketing.landing.solution.pillar1Bullet1',
        'marketing.landing.solution.pillar1Bullet2',
        'marketing.landing.solution.pillar1Bullet3',
      ],
      className: 'md:col-span-2',
    },
    {
      icon: <Layers className="text-brand h-5 w-5" />,
      labelKey: 'marketing.landing.solution.pillar2Label',
      titleKey: 'marketing.landing.solution.pillar2Title',
      bodyKey: 'marketing.landing.solution.pillar2Body',
      bullets: [
        'marketing.landing.solution.pillar2Bullet1',
        'marketing.landing.solution.pillar2Bullet2',
        'marketing.landing.solution.pillar2Bullet3',
      ],
    },
    {
      icon: <Workflow className="text-brand h-5 w-5" />,
      labelKey: 'marketing.landing.solution.pillar3Label',
      titleKey: 'marketing.landing.solution.pillar3Title',
      bodyKey: 'marketing.landing.solution.pillar3Body',
      bullets: [
        'marketing.landing.solution.pillar3Bullet1',
        'marketing.landing.solution.pillar3Bullet2',
        'marketing.landing.solution.pillar3Bullet3',
      ],
      className: 'md:col-span-3',
    },
  ];

  return (
    <section className="container mx-auto">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-brand mb-4 text-xs font-semibold tracking-widest uppercase">
          <Trans i18nKey="marketing.landing.solution.eyebrow" />
        </p>
        <h2 className="text-3xl font-normal tracking-tight md:text-4xl xl:text-5xl">
          <Trans i18nKey="marketing.landing.solution.heading" />
        </h2>
        <p className="text-muted-foreground mt-5 text-lg">
          <Trans i18nKey="marketing.landing.solution.subhead" />
        </p>
      </div>

      <BentoGrid className="mt-12 md:auto-rows-[22rem]">
        {pillars.map((pillar) => (
          <BentoGridItem
            key={pillar.labelKey}
            className={pillar.className}
            header={
              <div className="bg-brand-muted flex h-10 w-10 items-center justify-center rounded-lg">
                {pillar.icon}
              </div>
            }
            title={
              <div className="flex flex-col gap-2">
                <span className="text-brand text-xs font-semibold tracking-widest uppercase">
                  <Trans i18nKey={pillar.labelKey} />
                </span>
                <span className="text-foreground text-xl font-medium">
                  <Trans i18nKey={pillar.titleKey} />
                </span>
              </div>
            }
            description={
              <div className="flex flex-col gap-3">
                <p className="text-muted-foreground text-sm">
                  <Trans i18nKey={pillar.bodyKey} />
                </p>
                <ul className="flex flex-col gap-2">
                  {pillar.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="text-foreground/90 flex items-start gap-2 text-sm"
                    >
                      <CheckCircle2 className="text-brand mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>
                        <Trans i18nKey={bullet} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            }
          />
        ))}
      </BentoGrid>
    </section>
  );
}

function HowItWorksSection() {
  const steps: Array<{
    titleKey: string;
    bodyKey: string;
  }> = [
    {
      titleKey: 'marketing.landing.howItWorks.step1Title',
      bodyKey: 'marketing.landing.howItWorks.step1Body',
    },
    {
      titleKey: 'marketing.landing.howItWorks.step2Title',
      bodyKey: 'marketing.landing.howItWorks.step2Body',
    },
    {
      titleKey: 'marketing.landing.howItWorks.step3Title',
      bodyKey: 'marketing.landing.howItWorks.step3Body',
    },
  ];

  const data = steps.map((step) => ({
    title: <Trans i18nKey={step.titleKey} />,
    content: (
      <div className="bg-card ring-foreground/10 rounded-xl p-5 ring-1">
        <p className="text-muted-foreground text-sm md:text-base">
          <Trans i18nKey={step.bodyKey} />
        </p>
      </div>
    ),
  }));

  return (
    <section className="container mx-auto">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-brand mb-4 text-xs font-semibold tracking-widest uppercase">
          <Trans i18nKey="marketing.landing.howItWorks.eyebrow" />
        </p>
        <h2 className="text-3xl font-normal tracking-tight md:text-4xl">
          <Trans i18nKey="marketing.landing.howItWorks.heading" />
        </h2>
      </div>
      <Timeline data={data} />
    </section>
  );
}

function DifferentiationSection() {
  const tiles = [
    {
      labelKey: 'marketing.landing.differentiation.tile1Label',
      titleKey: 'marketing.landing.differentiation.tile1Body',
    },
    {
      labelKey: 'marketing.landing.differentiation.tile2Label',
      titleKey: 'marketing.landing.differentiation.tile2Body',
    },
    {
      labelKey: 'marketing.landing.differentiation.tile3Label',
      titleKey: 'marketing.landing.differentiation.tile3Body',
    },
  ];

  const items = tiles.map((tile) => ({
    eyebrow: <Trans i18nKey={tile.labelKey} />,
    title: <span className="sr-only">{tile.labelKey}</span>,
    description: <Trans i18nKey={tile.titleKey} />,
  }));

  return (
    <section className="container mx-auto">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-brand mb-4 text-xs font-semibold tracking-widest uppercase">
          <Trans i18nKey="marketing.landing.differentiation.eyebrow" />
        </p>
        <h2 className="text-3xl font-normal tracking-tight md:text-4xl">
          <Trans i18nKey="marketing.landing.differentiation.heading" />
        </h2>
      </div>
      <HoverEffect items={items} className="mt-6" />
    </section>
  );
}

function IntegrationsSection() {
  const brands: Array<{
    logo: string;
    alt: string;
  }> = [
    { logo: '/brands/totvs.svg', alt: 'TOTVS Protheus' },
    { logo: '/brands/sap.svg', alt: 'SAP' },
    { logo: '/brands/oracle.svg', alt: 'Oracle' },
    { logo: '/brands/microsoft.svg', alt: 'Microsoft Dynamics 365' },
  ];

  return (
    <section className="container mx-auto">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-brand mb-4 text-xs font-semibold tracking-widest uppercase">
          <Trans i18nKey="marketing.landing.integrations.eyebrow" />
        </p>
        <h2 className="text-3xl font-normal tracking-tight md:text-4xl">
          <Trans i18nKey="marketing.landing.integrations.heading" />
        </h2>
        <p className="text-muted-foreground mt-5 text-base md:text-lg">
          <Trans i18nKey="marketing.landing.integrations.body" />
        </p>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
        {brands.map((brand) => (
          <div
            key={brand.alt}
            className="group bg-card ring-foreground/10 hover:ring-brand/30 flex items-center justify-center rounded-xl px-6 py-10 ring-1 transition-colors"
          >
            <div className="flex h-10 items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={brand.logo}
                alt={brand.alt}
                className="h-full w-auto max-w-[140px] opacity-70 grayscale transition-all duration-200 group-hover:opacity-100 group-hover:grayscale-0 dark:invert"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function TrustStackSection() {
  const signals = [
    {
      icon: <FileLock2 className="h-5 w-5" />,
      titleKey: 'marketing.landing.trust.item1Title',
      bodyKey: 'marketing.landing.trust.item1Body',
    },
    {
      icon: <Clock className="h-5 w-5" />,
      titleKey: 'marketing.landing.trust.item2Title',
      bodyKey: 'marketing.landing.trust.item2Body',
    },
    {
      icon: <ScrollText className="h-5 w-5" />,
      titleKey: 'marketing.landing.trust.item3Title',
      bodyKey: 'marketing.landing.trust.item3Body',
    },
    {
      icon: <UserCheck className="h-5 w-5" />,
      titleKey: 'marketing.landing.trust.item4Title',
      bodyKey: 'marketing.landing.trust.item4Body',
    },
  ];

  return (
    <section className="container mx-auto">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-brand mb-4 text-xs font-semibold tracking-widest uppercase">
          <Trans i18nKey="marketing.landing.trust.eyebrow" />
        </p>
        <h2 className="text-3xl font-normal tracking-tight md:text-4xl">
          <Trans i18nKey="marketing.landing.trust.heading" />
        </h2>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {signals.map((signal) => (
          <div
            key={signal.titleKey}
            className="bg-muted/40 flex flex-col gap-3 rounded-xl border p-5"
          >
            <div className="bg-brand-muted text-brand flex h-9 w-9 items-center justify-center rounded-lg">
              {signal.icon}
            </div>
            <h3 className="text-foreground text-base font-medium">
              <Trans i18nKey={signal.titleKey} />
            </h3>
            <p className="text-muted-foreground text-sm">
              <Trans i18nKey={signal.bodyKey} />
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FounderSection() {
  const bullets = [
    'marketing.landing.founder.bullet1',
    'marketing.landing.founder.bullet2',
    'marketing.landing.founder.bullet3',
  ];

  return (
    <section className="container mx-auto">
      <div className="bg-card ring-foreground/10 mx-auto flex max-w-5xl flex-col gap-8 rounded-2xl p-8 ring-1 md:flex-row md:p-12">
        <div className="md:w-1/3">
          <div className="bg-brand-muted text-brand flex h-12 w-12 items-center justify-center rounded-lg">
            <UserCheck className="h-6 w-6" />
          </div>
          <p className="text-brand mt-6 text-xs font-semibold tracking-widest uppercase">
            <Trans i18nKey="marketing.landing.founder.eyebrow" />
          </p>
          <h2 className="mt-3 text-3xl font-normal tracking-tight md:text-4xl">
            <Trans i18nKey="marketing.landing.founder.heading" />
          </h2>
        </div>
        <div className="flex flex-col gap-5 md:w-2/3">
          <p className="text-muted-foreground text-base leading-relaxed md:text-lg">
            <Trans i18nKey="marketing.landing.founder.body" />
          </p>
          <ul className="flex flex-col gap-3">
            {bullets.map((key) => (
              <li
                key={key}
                className="text-foreground/90 flex items-start gap-2 text-sm"
              >
                <CheckCircle2 className="text-brand mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  <Trans i18nKey={key} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function PricingTeaserSection() {
  return (
    <section className="container mx-auto">
      <div className="bg-card ring-foreground/10 mx-auto flex max-w-4xl flex-col items-center gap-6 rounded-2xl p-8 text-center ring-1 md:p-12">
        <SecondaryHero
          heading={<Trans i18nKey="marketing.landing.pricingTeaser.heading" />}
          subheading={<Trans i18nKey="marketing.landing.pricingTeaser.body" />}
        />
        <CtaButton
          className="h-11 text-sm"
          render={
            <Link href="/contact">
              <span className="flex items-center gap-x-1.5">
                <Trans i18nKey="marketing.landing.pricingTeaser.cta" />
                <ArrowRightIcon className="h-4 w-4" />
              </span>
            </Link>
          }
        />
      </div>
    </section>
  );
}

function FaqSection() {
  const items = [
    {
      value: 'q1',
      questionKey: 'marketing.landing.faq.q1Question',
      answerKey: 'marketing.landing.faq.q1Answer',
    },
    {
      value: 'q2',
      questionKey: 'marketing.landing.faq.q2Question',
      answerKey: 'marketing.landing.faq.q2Answer',
    },
    {
      value: 'q3',
      questionKey: 'marketing.landing.faq.q3Question',
      answerKey: 'marketing.landing.faq.q3Answer',
    },
    {
      value: 'q4',
      questionKey: 'marketing.landing.faq.q4Question',
      answerKey: 'marketing.landing.faq.q4Answer',
    },
    {
      value: 'q5',
      questionKey: 'marketing.landing.faq.q5Question',
      answerKey: 'marketing.landing.faq.q5Answer',
    },
    {
      value: 'q6',
      questionKey: 'marketing.landing.faq.q6Question',
      answerKey: 'marketing.landing.faq.q6Answer',
    },
  ];

  return (
    <section className="container mx-auto">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-3xl font-normal tracking-tight md:text-4xl">
          <Trans i18nKey="marketing.landing.faq.heading" />
        </h2>

        <Accordion className="mt-10">
          {items.map((item) => (
            <AccordionItem key={item.value} value={item.value}>
              <AccordionTrigger className="py-4 text-base font-medium">
                <Trans i18nKey={item.questionKey} />
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                <Trans i18nKey={item.answerKey} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function FinalCtaSection() {
  return (
    <section className="container mx-auto">
      <div className="bg-primary text-primary-foreground mx-auto flex max-w-4xl flex-col items-center gap-5 rounded-2xl p-10 text-center md:p-14">
        <p className="text-primary-foreground/80 text-xs font-semibold tracking-widest uppercase">
          <Trans i18nKey="marketing.landing.finalCta.eyebrow" />
        </p>
        <h2 className="text-3xl font-medium tracking-tight md:text-4xl">
          <Trans i18nKey="marketing.landing.finalCta.heading" />
        </h2>
        <p className="text-primary-foreground/90 max-w-2xl text-base">
          <Trans i18nKey="marketing.landing.finalCta.body" />
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <CtaButton
            variant="secondary"
            className="h-11 text-sm"
            render={
              <Link href="/contact">
                <span className="flex items-center gap-x-1.5">
                  <Trans i18nKey="marketing.landing.finalCta.ctaPrimary" />
                  <ArrowRightIcon className="h-4 w-4" />
                </span>
              </Link>
            }
          />
          <CtaButton
            variant="outline"
            className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 h-11 bg-transparent text-sm"
            render={
              <Link href="/contact">
                <Trans i18nKey="marketing.landing.finalCta.ctaSecondary" />
              </Link>
            }
          />
        </div>
      </div>
    </section>
  );
}
