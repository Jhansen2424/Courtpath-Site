import type { ReactNode } from "react";
import type { Faq } from "@/lib/faq";
import { CA_HUB_PATH, caCourt, type CaCourtSlug } from "@/lib/californiaCourts";
import Checklist from "./Checklist";
import {
  CaseTypeGrid,
  CostSection,
  CourtpathBand,
  GuideFrame,
  GuideHero,
  JumpNav,
  OtherCourts,
  PaperGroups,
  QuirkGrid,
  Questions,
  ResubmitCallout,
  Section,
  SectionNote,
  SourceList,
  TrapGrid,
  numberSources,
  type CaseType,
  type FeeLine,
  type KeyNumber,
  type Note,
  type PaperGroup,
  type Quirk,
  type Trap,
} from "./ui";

/** Everything one county's guide says. Each rule carries the court's own source; the checklist restates them. */
export type CourtGuideData = {
  slug: CaCourtSlug;
  /** The H1: "E-filing in San Diego Superior Court". */
  heading: string;
  /** One punchy line under the H1. */
  tagline: string;
  /** The direct answer for searchers and AI answers; also the Article description. */
  answer: string;
  numbers: KeyNumber[];
  caseTypes: CaseType[];
  caseNote?: Note;
  traps: Trap[];
  trapsNote?: Note;
  paperIntro?: ReactNode;
  paper: PaperGroup[];
  checklist: string[];
  quirks: Quirk[];
  fees: FeeLine[];
  feesNote?: Note;
  faqs: Faq[];
  /** Which of this court's case types Courtpath files, as a sentence. */
  coverage: string;
};

export default function CourtGuide({ g }: { g: CourtGuideData }) {
  const court = caCourt(g.slug);
  const { list, index } = numberSources([...g.numbers, ...g.caseTypes, g.caseNote, ...g.traps, g.trapsNote, ...g.paper, ...g.quirks, ...g.fees, g.feesNote]);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "California e-filing", path: CA_HUB_PATH },
    { name: court.county, path: court.path },
  ];
  const where = court.county === "Orange" ? "Orange County" : court.county;

  return (
    <GuideFrame path={court.path} heading={g.heading} answer={g.answer} faqs={g.faqs} breadcrumbs={breadcrumbs}>
      <GuideHero
        breadcrumbs={breadcrumbs}
        heading={g.heading}
        tagline={g.tagline}
        answer={g.answer}
        sheetTitle={where}
        numbers={g.numbers}
        index={index}
        sourceCount={list.length}
      />
      <JumpNav
        links={[
          { href: "#systems", label: "Which system" },
          { href: "#traps", label: "Rejection traps" },
          { href: "#paper", label: "Paper only" },
          { href: "#checklist", label: "Checklist" },
          { href: "#local", label: "Local rules" },
          { href: "#costs", label: "Costs" },
          { href: "#questions", label: "Questions" },
        ]}
      />

      <Section
        id="systems"
        kicker="Which system"
        title="Where each case type gets filed"
        intro={`${court.shortName} doesn’t run every case type through the same door. Check the case type before you pick a provider.`}
      >
        <CaseTypeGrid caseTypes={g.caseTypes} index={index} />
        <SectionNote note={g.caseNote} index={index} />
      </Section>

      <Section
        id="traps"
        kicker="Rejection traps"
        title="What sends filings back"
        intro="The mistakes the court calls out in its own rules and FAQs, and how to stay clear of them."
        muted
      >
        <TrapGrid traps={g.traps} index={index} />
        <SectionNote note={g.trapsNote} index={index} />
        <ResubmitCallout />
      </Section>

      <Section id="paper" kicker="Paper only" title="Don’t e-file these" intro={g.paperIntro}>
        <PaperGroups groups={g.paper} index={index} />
      </Section>

      <Section
        id="checklist"
        kicker="Before you hit submit"
        title="The pre-flight check"
        intro={`Run through it before every ${where} filing. It restates the rules above; tick as you go.`}
        muted
      >
        <Checklist items={g.checklist} court={court.shortName} />
      </Section>

      <Section id="local" kicker={`Only in ${where}`} title="Local rules worth knowing">
        <QuirkGrid quirks={g.quirks} index={index} />
      </Section>

      <CostSection where={where} fees={g.fees} note={g.feesNote} index={index} />

      <CourtpathBand coverage={g.coverage} />
      <Questions faqs={g.faqs} />
      <OtherCourts current={g.slug} />
      <SourceList sources={list} />
    </GuideFrame>
  );
}
