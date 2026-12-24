import { Link } from "@tanstack/react-router";
import { PageHero, CtaBand } from "./Bits";
import { Breadcrumbs } from "./Breadcrumbs";
import { insights, type Insight } from "@/config/insights";
export function InsightsContent() {
  return (
    <>
      <Breadcrumbs current="Insights" />
      <PageHero
        label="Insights / Better decisions"
        title={
          <>
            Clarity before <em>your next chapter.</em>
          </>
        }
        intro="Practical guides for Ugandan business owners choosing a website, planning their budget and building a professional digital presence."
      />
      <section className="shell pb-20">
        <h2 className="sr-only">Website and email guides</h2>
        <ol className="border-t border-border">
          {insights.map((article, index) => (
            <li
              key={article.slug}
              className="grid gap-5 border-b border-border py-8 sm:grid-cols-[4rem_minmax(0,1fr)] lg:py-10"
            >
              <span className="display text-3xl text-brand" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="eyebrow text-brand">{article.category}</p>
                <h3 className="display mt-3 text-3xl sm:text-4xl">
                  <Link
                    to="/insights/$slug"
                    params={{ slug: article.slug }}
                    className="transition-colors hover:text-brand"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
                  {article.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <CtaBand button="Explore Website Packages" />
    </>
  );
}
export function InsightContent({ article }: { article: Insight }) {
  return (
    <>
      <Breadcrumbs current={article.title} insights />
      <article className="shell pt-12 pb-20">
        <header className="max-w-4xl">
          <p className="eyebrow text-brand">{article.category} / By NyotaOne</p>
          <h1 className="display mt-6 text-4xl sm:text-6xl lg:text-7xl">{article.title}</h1>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {article.description}
          </p>
        </header>
        <div className="mt-14 max-w-3xl space-y-12">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="display text-3xl sm:text-4xl">{section.heading}</h2>
              <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {section.checklist && (
                  <ul className="list-disc space-y-2 pl-5">
                    {section.checklist.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
          <nav aria-label="Explore services and next steps" className="border-t border-border pt-8">
            <h2 className="display text-3xl">Turn the guide into your next step.</h2>
            <ul className="mt-5 space-y-3 font-semibold text-brand">
              <li>
                <Link to="/website-design" className="underline underline-offset-4">
                  Explore website design in Uganda
                </Link>
              </li>
              <li>
                <Link to="/business-email" className="underline underline-offset-4">
                  Get professional business email
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="underline underline-offset-4">
                  Calculate your website quotation
                </Link>
              </li>
              <li>
                <Link to="/contact" className="underline underline-offset-4">
                  Contact NyotaOne
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </article>
      <CtaBand />
    </>
  );
}
