"use client";

import Image from "next/image";
import type { KeyboardEvent, MouseEvent, ReactNode } from "react";
import { ActivitiesCarousel } from "./ActivitiesCarousel";
import { Container } from "./Container";

type Activity = {
  text: string;
  href?: string;
  monthYear: string;
  tag: string;
};

const activities: Activity[] = [];

const DEFAULT_ACTIVITIES: Activity[] = [
  {
    text: "**HIVE CAI Lab** is delivering a community showcase with [Dr. Dorian Peters](https://www.dorian-peters.com/) from the [Leverhulme Centre for the Future of Intelligence](https://www.lcfi.ac.uk/) at the British HCI Conference [BritCHI](https://www.britchi.uk/) on how HCI frameworks age over time.",
    href: "",
    monthYear: "Oct 2026",
    tag: "Research",
  },
  {
    text: "**Dr. Malak Sadek** delivered a session on why companies should be focusing on human-inspired AI and how this can impact trust and adoption at [Ramsac](https://www.ramsac.com/)'s AI Summit, hosted at [Dawn Capital](https://www.dawncapital.com/).",
    href: "https://www.linkedin.com/feed/foryou/?highlightedUpdateUrn=urn%3Ali%3Aactivity%3A7506031108455587840",
    monthYear: "Sept 2026",
    tag: "Outreach",
  },
  {
    text: "**Dr. Malak Sadek** contributed a chapter titled 'Social Presence and AI-Mediated Communication' to the [Palgrave Encyclopedia of Cyberpsychology](https://link.springer.com/referencework/10.1007/978-3-031-52643-5).",
    href: "https://link.springer.com/rwe/10.1007/978-3-031-52643-5_282-1#citeas",
    monthYear: "Aug 2026",
    tag: "Research",
  },
  {
    text: "**Dr. Malak Sadek** delivered a talk titled 'Human Values in AI Design' as part of [Lloyd Bank's 'Leading with AI' training program](https://www.lloydsbankinggroup.com/media/press-releases/2025/lloyds-banking-group-2025/lloyds-pioneers-ai-training.html) for senior leadership.",
    href: "https://www.linkedin.com/posts/malaksadek_leadership-aistrategy-aidesign-ugcPost-7463542806314250241-ftp0?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAACdPwK4BgYoJpjX_VYdfCWS2hzGr4rozTzI",
    monthYear: "Jun 2026",
    tag: "Outreach",
  },
  {
    text: "The HIVE CAI Lab has three forthcoming publications at the [ACM Conference for Conversational User Interfaces (CUI 2026)](https://cui.acm.org/2026/).",
    href: "",
    monthYear: "Jun 2026",
    tag: "Research",
  },
  {
    text: "**Dr. Malak Sadek** was elected as **Communications Officer** for the **British Computer Society (BCS)** Interaction Specialist Group. This is the oldest and largest group of HCI academics and professionals in Europe.",
    href: "https://www.bcs.org/membership-and-registrations/member-communities/interaction-specialist-group/",
    monthYear: "May 2026",
    tag: "Service",
  },
  {
    text: "**HIVE CAI Lab's** publication with the **Collective Innovation Lab** at Imperial College London, 'KNIT: Computational Boundary Objects for Real-Time Convergence in Interdisciplinary Teams', at CHI 2026 has earned an **Honourable Mention**.",
    href: "https://programs.sigchi.org/chi/2026/program/content/223274",
    monthYear: "Apr 2026",
    tag: "Research",
  },
  {
    text: "**Afifah Kashif** presented her work ['Governance as Methodology: Toward Anticipatory, Design-Embedded Governance for HRI'](https://sites.google.com/view/interaiworkshophri2026/accepted-papers?authuser=0) at the InterAI Workshop at the [IEEE/ACM International Conference on Human-Robot Interaction (HRI 2026)](https://humanrobotinteraction.org/2026/) in Edinburgh. This was possible thanks to travel grants from [Clare College](https://www.clare.cam.ac.uk/) and the [Centre for Human-Inspired AI (CHIA)](https://chia.cam.ac.uk/).",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7443265633196113920/",
    monthYear: "Mar 2026",
    tag: "Research",
  },
  {
    text: "**Dr. Malak Sadek** and **Dr. Dorian Peters** held a workshop titled ['Aligning Conversational AI with Human Values'](https://www.facebook.com/IPPAnet/videos/can-ai-truly-support-human-flourishing-it-starts-with-embedding-your-values-from/919555910537110/) at [the International Positive Psychology Association](https://ippanetwork.org/)'s ['AI and the Future of Wellbeing' Summit](https://ippasummit.vfairs.com/).",
    href: "https://www.linkedin.com/posts/dorian-peters_ai-and-the-future-of-wellbeing-navigating-share-7425463313771311104-ItVN?utm_source=share&utm_medium=member_desktop&rcm=ACoAACdPwK4BgYoJpjX_VYdfCWS2hzGr4rozTzI",
    monthYear: "Mar 2026",
    tag: "Outreach",
  },
  {
    text: "**Dr. Malak Sadek** and **Echo Wan** held an event at [The Cambridge Festival](https://www.festival.cam.ac.uk/) titled ['AI Facilitated Problem Solving'](https://www.festival.cam.ac.uk/events/problem-solving-more-problem-discovery-using-gamified-conversational-ai-support-collaborative) using an LLM facilitator to help members of the general public converge and solve problems together.",
    href: "https://www.linkedin.com/posts/malaksadek_yesterday-was-very-a-fulfilling-day-activity-7442605391819132928-NSO5?utm_source=share&utm_medium=member_desktop&rcm=ACoAACdPwK4BgYoJpjX_VYdfCWS2hzGr4rozTzI",
    monthYear: "Mar 2026",
    tag: "Outreach",
  },
  {
    text: "**Dr. Malak Sadek** was part of a panel titled ['Making AI Sound Human. Should We? And What Happens When We Do?'](https://www.linkedin.com/posts/european-chatbot-summit_edinburgh-activity-7429502405077004288-CJ1L?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAACdPwK4BgYoJpjX_VYdfCWS2hzGr4rozTzI) at [The European Chatbot and Conversational AI Summit](https://theeuropeanchatbot.org/) in Edinburgh.",
    href: "https://www.linkedin.com/posts/malaksadek_europeanchatbotsummit-ai-chatbots-activity-7441776598904819713-IcmB?utm_source=share&utm_medium=member_desktop&rcm=ACoAACdPwK4BgYoJpjX_VYdfCWS2hzGr4rozTzI",
    monthYear: "Feb 2026",
    tag: "Outreach",
  },
];

/**
 * Lightweight formatter for activity text.
 *
 * Supported syntax:
 * - Bold: `**some text**`
 * - Underline: `__some text__`
 * - Link: `[label](https://example.com)`
 *
 * Examples:
 * - "Dr. **Malak Sadek** presented at [The Symposium](https://example.com)"
 * - "Earned an __Honourable Mention__ at CHI 2026"
 */
function renderActivityText(text: string): ReactNode {
  // Match a markdown-style link, bold segment, or underline segment.
  const pattern =
    /(\[([^\]]+)\]\(([^)]+)\))|(\*\*([^*]+)\*\*)|(__([^_]+)__)/g;
  const nodes: ReactNode[] = [];

  let lastIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text)) !== null) {
    const matchStart =
      match.index ?? (pattern.lastIndex - (match[0]?.length ?? 0));
    if (matchStart > lastIndex) {
      nodes.push(text.slice(lastIndex, matchStart));
    }

    const fullMatch = match[0];
    const label = match[2];
    const url = match[3];
    const boldText = match[5];
    const underlineText = match[7];

    if (fullMatch.startsWith("[")) {
      // Link
      const href = url?.trim() ?? "#";
      const isInternal = href.startsWith("/");

      nodes.push(
        <a
          key={`${matchStart}-${fullMatch}`}
          href={href}
          className="underline underline-offset-4 decoration-hiveDark hover:opacity-80"
          target={isInternal ? undefined : "_blank"}
          rel={isInternal ? undefined : "noopener noreferrer"}
        >
          {label}
        </a>
      );
    } else if (fullMatch.startsWith("**")) {
      nodes.push(<strong key={`${matchStart}-${fullMatch}`}>{boldText}</strong>);
    } else {
      nodes.push(
        <span
          key={`${matchStart}-${fullMatch}`}
          className="underline underline-offset-4 decoration-hiveDark"
        >
          {underlineText}
        </span>
      );
    }

    lastIndex = matchStart + fullMatch.length;
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

function openActivityUrl(href: string) {
  window.open(href, "_blank", "noopener,noreferrer");
}

function isNestedAnchorClick(target: EventTarget | null) {
  return target instanceof Element && target.closest("a") !== null;
}

type ActivitiesSectionProps = {
  carouselImages: string[];
};

export function ActivitiesSection({ carouselImages }: ActivitiesSectionProps) {
  const items = activities.length ? activities : DEFAULT_ACTIVITIES;

  return (
    <section id="activities" className="bg-white pt-8 pb-16">
      <Container>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-hiveDark mb-10 text-center">
          Latest Activities
        </h2>

        <ActivitiesCarousel images={carouselImages} />

        <div className="w-full max-h-[33rem] overflow-y-auto pr-4 [scrollbar-gutter:stable]">
          <div className="space-y-8 w-full">
            {items.map((item, index) => {
              const rowClassName = [
                "flex items-start gap-4 rounded-sm p-2 border-[1pt] border-transparent transition-colors",
                item.href
                  ? "cursor-pointer hover:border-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                  : "",
              ].join(" ");

              const handleRowClick = (e: MouseEvent<HTMLDivElement>) => {
                if (!item.href || isNestedAnchorClick(e.target)) return;
                openActivityUrl(item.href);
              };

              const handleRowKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
                if (!item.href) return;
                if (e.key !== "Enter" && e.key !== " ") return;
                if (isNestedAnchorClick(e.target)) return;
                e.preventDefault();
                openActivityUrl(item.href);
              };

              return (
                <div
                  key={index}
                  className={rowClassName}
                  role={item.href ? "link" : undefined}
                  tabIndex={item.href ? 0 : undefined}
                  aria-label={item.href ? "Open activity in new tab" : undefined}
                  onClick={handleRowClick}
                  onKeyDown={handleRowKeyDown}
                >
                  <div className="relative h-16 w-16 shrink-0 -mt-1">
                    <Image
                      src="/img/logo-transparent.png"
                      alt=""
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <p className="text-sm md:text-base text-gray-800 leading-snug">
                      {renderActivityText(item.text)}
                    </p>
                    <p className="self-end text-right text-xs md:text-sm font-semibold text-gray-700">
                      {item.monthYear} | {item.tag}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 border-t-4 border-hiveGold w-full" />
      </Container>
    </section>
  );
}
