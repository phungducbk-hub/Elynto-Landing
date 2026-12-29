import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { getDictionary } from "@/content";
import { getPages } from "@/content/pages";
import type { Locale } from "@/lib/i18n";
import type { LegalDoc, LegalKey } from "@/lib/legal/docs";
import type { Block } from "@/lib/legal/markdown";
import { planOfHeading, planSignupUrl } from "@/lib/plan-signup";
import { Inline } from "./Inline";

/** One "##" section: its heading and the blocks under it. */
type Section = { heading: string; blocks: Block[] };

function sectionsOf(blocks: Block[]) {
  const lead: Block[] = [];
  const sections: Section[] = [];
  for (const block of blocks) {
    if (block.type === "h1") continue;
    if (block.type === "h2") sections.push({ heading: block.text, blocks: [] });
    else (sections.at(-1)?.blocks ?? lead).push(block);
  }
  return { lead, sections };
}

function Paragraph({ lines, className }: { lines: string[]; className?: string }) {
  return (
    <p className={className ?? "mt-3 text-base leading-relaxed text-ink-muted text-pretty"}>
      {lines.map((line, i) => (
        <span key={i}>
          {i > 0 ? <br /> : null}
          <Inline text={line} />
        </span>
      ))}
    </p>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-base leading-relaxed text-ink-muted">
          <span className="mt-[0.6875rem] size-1.5 shrink-0 rounded-full bg-brand-600" aria-hidden="true" />
          <span>
            <Inline text={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function Table({ header, rows, label }: { header: string[]; rows: string[][]; label: string }) {
  return (
    // Scrolls sideways on phones, so it takes keyboard focus to be scrollable without a mouse.
    <div role="region" aria-label={label} tabIndex={0} className="mt-4 scroll-mt-24 overflow-x-auto rounded-xl border border-line bg-surface">
      <table className="w-full min-w-[40rem] text-left text-[0.9375rem]">
        <thead className="bg-sunken text-sm text-ink-subtle">
          <tr>
            {header.map((cell, i) => (
              <th key={i} scope="col" className="px-4 py-2.5 align-bottom font-medium">
                <Inline text={cell} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-4 py-3 align-top font-medium text-ink">
                    <Inline text={cell} />
                  </th>
                ) : (
                  <td key={i} className="px-4 py-3 align-top text-ink-muted">
                    <Inline text={cell} />
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Blocks({ blocks, label }: { blocks: Block[]; label: string }) {
  return (
    <>
      {blocks.map((block, i) =>
        block.type === "p" ? (
          <Paragraph key={i} lines={block.lines} />
        ) : block.type === "ul" ? (
          <List key={i} items={block.items} />
        ) : block.type === "table" ? (
          <Table key={i} header={block.header} rows={block.rows} label={label} />
        ) : null,
      )}
    </>
  );
}

/** The "**Last updated:** <date>" line of a text: shown small, like the "Last updated" line of the other legal pages. */
function isUpdatedLine(lines: string[], updated?: string) {
  return lines.length === 1 && !!updated && lines[0].endsWith(updated) && lines[0].length < updated.length + 30;
}

/** The page frame every subpage uses: header, title band with breadcrumb, content, footer. */
function LegalShell({ lang, pageKey, doc, lead, children }: { lang: Locale; pageKey: LegalKey; doc: LegalDoc; lead: Block[]; children: ReactNode }) {
  const dict = getDictionary(lang);
  const pages = getPages(lang);
  const { subpage } = dict;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink focus:shadow-float"
      >
        {dict.a11y.skipToContent}
      </a>
      <SiteHeader lang={lang} nav={dict.nav} signupUrl={siteConfig.signupUrl} loginUrl={siteConfig.loginUrl} homePath={`/${lang}`} />
      <main id="main" tabIndex={-1} className="overflow-x-clip outline-none">
        <section className="relative overflow-hidden border-b border-line">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem] bg-[radial-gradient(55%_60%_at_80%_20%,var(--color-brand-50),transparent_70%)]"
          />
          <Container className="pt-8 pb-14 sm:pt-10 sm:pb-20">
            <nav aria-label={subpage.breadcrumbLabel}>
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-subtle">
                <li>
                  <a href={`/${lang}`} className="transition-colors hover:text-ink">
                    {subpage.home}
                  </a>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="size-3.5" />
                </li>
                {pageKey === "pricing" ? null : (
                  <>
                    <li>{dict.footer.groups.legal}</li>
                    <li aria-hidden="true">
                      <ChevronRight className="size-3.5" />
                    </li>
                  </>
                )}
                <li aria-current="page" className="font-medium text-ink-muted">
                  {doc.title}
                </li>
              </ol>
            </nav>
            <div className="mt-10 max-w-3xl">
              <h1 className="text-[2.125rem] leading-[1.12] font-bold tracking-tight text-ink text-balance sm:text-5xl sm:leading-[1.08]">
                {doc.title}
              </h1>
              {lead.map((block, i) =>
                block.type === "p" ? (
                  <Paragraph
                    key={i}
                    lines={block.lines}
                    className={
                      isUpdatedLine(block.lines, doc.updated)
                        ? "mt-6 text-sm text-ink-subtle"
                        : "mt-5 text-lg leading-relaxed text-ink-muted text-pretty sm:text-xl sm:leading-relaxed"
                    }
                  />
                ) : null,
              )}
            </div>
          </Container>
        </section>
        {children}
      </main>
      <SiteFooter
        lang={lang}
        dict={dict}
        pages={pages}
        vision={siteConfig.vision}
        signupUrl={siteConfig.signupUrl}
        loginUrl={siteConfig.loginUrl}
        current={pageKey}
      />
    </>
  );
}

const sectionId = (index: number) => `section-${index + 1}`;

/** Terms, Refund Policy and Privacy Policy: the text as written, with the site's legal-page table of contents. */
export function LegalView({ lang, pageKey, doc }: { lang: Locale; pageKey: LegalKey; doc: LegalDoc }) {
  const { lead, sections } = sectionsOf(doc.blocks);
  const onThisPage = lang === "vi" ? "Trong trang này" : "On this page";

  return (
    <LegalShell lang={lang} pageKey={pageKey} doc={doc} lead={lead}>
      <Container className="py-16 sm:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
          <nav aria-label={lang === "vi" ? "Mục lục trang" : "On this page"} className="rounded-2xl border border-line bg-surface p-5 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto">
            <p className="text-sm font-semibold text-ink">{onThisPage}</p>
            <ol className="mt-3 space-y-1">
              {sections.map((section, index) => (
                <li key={section.heading}>
                  <a href={`#${sectionId(index)}`} className="flex min-h-11 scroll-mt-24 scroll-mb-2 items-center rounded-lg py-2 text-sm leading-relaxed text-ink-muted hover:text-brand">
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <article aria-label={doc.title} className="max-w-3xl min-w-0 space-y-12">
            {sections.map((section, index) => (
              <section id={sectionId(index)} key={section.heading}>
                <h2 className="text-xl font-semibold text-ink sm:text-2xl">
                  <Inline text={section.heading} />
                </h2>
                <Blocks blocks={section.blocks} label={section.heading} />
              </section>
            ))}
          </article>
        </div>
      </Container>
    </LegalShell>
  );
}

/** Builder notes in the pricing texts: instructions, not page content. */
const NOTE_PREFIXES = ["Note under the table: ", "Dòng ghi chú dưới bảng: "];
const BUTTON_PREFIXES = ["Button on each plan:", "Nút ở mỗi gói:"];

/** Pricing: the text as written; the plan table also as cards on small screens, with a trial button per plan. */
export function PricingView({ lang, doc }: { lang: Locale; doc: LegalDoc }) {
  const { lead, sections } = sectionsOf(doc.blocks);
  const buttonNote = sections.flatMap((s) => s.blocks).find((b) => b.type === "p" && BUTTON_PREFIXES.some((p) => b.lines[0].startsWith(p)));
  const buttonLabel = (buttonNote?.type === "p" && buttonNote.lines[0].match(/\*\*([^*]+)\*\*/)?.[1]) || getDictionary(lang).nav.startTrial;

  const trialButton = (className: string, plan: string) => (
    <ButtonLink
      href={planSignupUrl(siteConfig.signupUrl, planOfHeading(plan))}
      className={className}
      dataAttrs={{ "data-track": "cta_click", "data-track-cta": "signup", "data-track-location": "pricing" }}
    >
      {buttonLabel}
    </ButtonLink>
  );

  return (
    <LegalShell lang={lang} pageKey="pricing" doc={doc} lead={lead}>
      <Container className="space-y-14 py-16 sm:space-y-16 sm:py-20">
        {sections.map((section) => (
          <section key={section.heading} aria-label={section.heading}>
            <h2 className="text-xl font-semibold text-ink sm:text-2xl">
              <Inline text={section.heading} />
            </h2>
            {section.blocks.map((block, i) => {
              if (block.type === "p" && BUTTON_PREFIXES.some((p) => block.lines[0].startsWith(p))) return null;
              if (block.type === "p") {
                const note = NOTE_PREFIXES.find((p) => block.lines[0].startsWith(p));
                return note ? (
                  <Paragraph key={i} lines={[block.lines[0].slice(note.length), ...block.lines.slice(1)]} className="mt-4 text-sm leading-relaxed text-ink-subtle text-pretty" />
                ) : (
                  <div key={i} className="max-w-3xl">
                    <Paragraph lines={block.lines} />
                  </div>
                );
              }
              if (block.type === "ul") {
                return (
                  <div key={i} className="max-w-3xl">
                    <List items={block.items} />
                  </div>
                );
              }
              if (block.type !== "table") return null;
              return <PlanTable key={i} header={block.header} rows={block.rows} trialButton={trialButton} />;
            })}
          </section>
        ))}
      </Container>
    </LegalShell>
  );
}

const RECOMMENDED = /\((recommended|đề xuất)\)/;

function PlanTable({ header, rows, trialButton }: { header: string[]; rows: string[][]; trialButton: (className: string, plan: string) => ReactNode }) {
  const plans = header.slice(1);

  return (
    <>
      {/* Wide screens: the comparison table, a trial button under each plan. */}
      <div className="mt-6 hidden overflow-hidden rounded-2xl border border-line bg-surface lg:block">
        <table className="w-full table-fixed text-left text-[0.9375rem]">
          <colgroup>
            <col className="w-[22%]" />
            {plans.map((plan) => (
              <col key={plan} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <td className="px-5 py-5" />
              {plans.map((plan) => (
                <th key={plan} scope="col" className={`px-5 py-5 align-bottom text-xl font-normal text-ink ${RECOMMENDED.test(plan) ? "bg-brand-50" : ""}`}>
                  <Inline text={plan} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line border-t border-line">
            {rows.map((row, r) => (
              <tr key={r}>
                <th scope="row" className="px-5 py-3.5 align-top text-sm font-medium text-ink-muted">
                  <Inline text={row[0]} />
                </th>
                {row.slice(1).map((cell, i) => (
                  <td key={i} className={`px-5 py-3.5 align-top text-ink ${RECOMMENDED.test(plans[i]) ? "bg-brand-50" : ""}`}>
                    <Inline text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t border-line">
            <tr>
              <td className="px-5 py-5" />
              {plans.map((plan) => (
                <td key={plan} className={`px-5 py-5 ${RECOMMENDED.test(plan) ? "bg-brand-50" : ""}`}>
                  {trialButton("w-full", plan)}
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Narrower screens: one card per plan with the same rows. */}
      <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:hidden">
        {plans.map((plan, p) => (
          <li key={plan} className={`flex flex-col rounded-2xl border bg-surface p-5 sm:p-6 ${RECOMMENDED.test(plan) ? "border-brand-600 ring-1 ring-brand-600" : "border-line"}`}>
            <h3 className="text-xl text-ink">
              <Inline text={plan} />
            </h3>
            <dl className="mt-4 divide-y divide-line">
              {rows.map((row, r) => (
                <div key={r} className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-3 py-2.5 text-[0.9375rem]">
                  <dt className="text-ink-muted">
                    <Inline text={row[0]} />
                  </dt>
                  <dd className="text-ink">
                    <Inline text={row[p + 1]} />
                  </dd>
                </div>
              ))}
            </dl>
            {trialButton("mt-5 w-full", plan)}
          </li>
        ))}
      </ul>
    </>
  );
}
