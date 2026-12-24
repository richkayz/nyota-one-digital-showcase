import { canTrack } from "@/lib/consent";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Globe,
  Mail,
  MessageCircle,
  Plus,
  Minus,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  packages,
  getPackage,
  calculateQuotation,
  domainAddition,
  ugx,
  type PackageId,
  type DomainType,
} from "@/config/quotations";
import { contact, pricing } from "@/config/site";
import { PackageGuide } from "./CustomerGuidance";
import { ProjectBrief, type BriefDraft } from "./ProjectBrief";

export function QuotationBuilder() {
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState(0);
  const [packageId, setPackageId] = useState<PackageId | null>(null);
  const [domain, setDomain] = useState<DomainType>("Generic domain");
  const [additional, setAdditional] = useState("0");
  const [requirements, setRequirements] = useState("");
  const [emailOnly, setEmailOnly] = useState(false);
  const [brief, setBrief] = useState("");
  const [briefDraft, setBriefDraft] = useState<BriefDraft>({
    pages: "",
    content: "",
    logo: "",
    deadline: "",
  });
  const heading = useRef<HTMLHeadingElement>(null);
  const trackedStart = useRef(false);
  const trackStart = () => {
    if (trackedStart.current) return;
    trackedStart.current = true;
    void canTrack("analytics").then((allowed) => {
      if (!allowed) return;
      window.__lovableEvents?.track?.("project.quote_started");
      window.dispatchEvent(
        new CustomEvent("nyota-conversion", { detail: { name: "quote_started" } }),
      );
    });
  };
  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (step > 0) heading.current?.focus();
  }, [step]);
  const selected = packageId ? getPackage(packageId) : null;
  const bespoke = !emailOnly && packageId === "BESPOKE";
  const count = Number(additional);
  const validCount =
    additional.trim() !== "" &&
    Number.isSafeInteger(count) &&
    count >= 0 &&
    Number.isSafeInteger(count * 50_000);
  const quote = packageId ? calculateQuotation(packageId, domain, validCount ? count : 0) : null;
  const quotationSummary = emailOnly
    ? `NyotaOne — Business email request\nStandalone business email: ${ugx(pricing.email.ugx ?? 100_000)} for the first 3 email addresses, without a website.\n${requirements}`
    : bespoke
      ? `NyotaOne — BESPOKE custom quotation request\nStarting reference: ${ugx(selected?.price ?? 400_000)} (not a fixed total).\nDesign included free. Renewal equals the individually agreed starting package price.\nPayment: 50% deposit before work starts, 50% balance before launch; amounts follow the agreed quotation.\nDomain and email quoted separately.\nEmail accounts required: ${additional}\nProject requirements: ${requirements}`
      : quote
        ? `NyotaOne quotation\nPackage: ${packageId}\nInitial website package cost (one-time): ${ugx(quote.selected.price)}\nDomain: ${domain}\nDomain additional charge (one-time): ${ugx(quote.domainCost)}\nIncluded email accounts: ${quote.selected.includedEmails}\nAdditional email accounts: ${quote.additional}\nTotal email accounts: ${quote.totalAccounts}\nAnnual rate per additional inbox: ${ugx(quote.rate)}\nOne-time project total: ${ugx(quote.projectTotal)}\nAdditional email charges (annual, separate): ${ugx(quote.annualEmails)} per year\nDesign: included free\nWebsite package renewal (annual, separate): ${ugx(quote.annualRenewal)} per year\nDeposit before work starts (50% of one-time project total): ${ugx(quote.deposit)}\nBalance before launch (50% of one-time project total): ${ugx(quote.balance)}\nAnnual charges are billed separately from the project deposit and balance.`
        : "";
  const summary = [quotationSummary, emailOnly ? "" : brief].filter(Boolean).join("\n\n");
  const labels = emailOnly
    ? ["Service", "Requirements", "Review", "Request"]
    : ["Package", "Domain", "Email", "Quotation"];
  const trackSelection = (id: PackageId) => {
    void canTrack("analytics").then((allowed) => {
      if (!allowed) return;
      window.__lovableEvents?.track?.("project.package_selected", { package: id });
      window.dispatchEvent(
        new CustomEvent("nyota-conversion", {
          detail: { name: "package_selected", properties: { package: id } },
        }),
      );
    });
  };
  const next = () => {
    if (step === 2)
      void canTrack("analytics").then((allowed) => {
        if (!allowed) return;
        window.__lovableEvents?.track?.("project.quote_completed", {
          service: emailOnly ? "email" : "website",
          package: emailOnly ? "EMAIL" : (packageId ?? "NONE"),
        });
        window.dispatchEvent(
          new CustomEvent("nyota-conversion", {
            detail: {
              name: "quote_completed",
              properties: {
                service: emailOnly ? "email" : "website",
                package: emailOnly ? "EMAIL" : (packageId ?? "NONE"),
              },
            },
          }),
        );
      });
    setStep((current) => Math.min(3, current + 1));
  };
  return (
    <section aria-label="Instant quotation" className="bg-background pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="shell">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-brand">Pricing / Built around you</p>
            <h1 className="display mt-4 text-5xl sm:text-7xl lg:text-8xl">
              Big ambition.
              <br />
              <em>Clear numbers.</em>
            </h1>
          </div>
          <div className="max-w-sm">
            <p className="text-muted-foreground">
              A professional presence starts with a clear plan. Make a few choices. See exactly what
              comes next.
            </p>
            <button
              type="button"
              onClick={() => {
                if (!emailOnly)
                  void canTrack("analytics").then((allowed) => {
                    if (!allowed) return;
                    window.__lovableEvents?.track?.("project.business_email_enquiry");
                    window.dispatchEvent(
                      new CustomEvent("nyota-conversion", {
                        detail: { name: "business_email_enquiry" },
                      }),
                    );
                  });
                setEmailOnly(!emailOnly);
                setStep(emailOnly ? 0 : 1);
              }}
              className="mt-5 min-h-11 border-b border-brand text-sm font-semibold text-brand"
            >
              {emailOnly ? "Explore website packages" : "Only need business email?"}{" "}
              <ArrowUpRight className="ml-1 inline size-4" />
            </button>
          </div>
        </div>
        <div className="quote-workspace border border-border bg-card" onClick={trackStart}>
          <nav aria-label="Quotation progress" className="border-b border-border px-4 py-5 sm:px-9">
            <ol className="grid grid-cols-4 gap-2">
              {labels.map((label, index) => (
                <li key={label}>
                  <button
                    type="button"
                    disabled={index > step}
                    onClick={() => setStep(index)}
                    aria-current={index === step ? "step" : undefined}
                    className="flex min-h-11 w-full flex-col items-center gap-2 text-[10px] font-semibold disabled:opacity-35 sm:flex-row sm:gap-3 sm:text-sm"
                  >
                    <span
                      className={`grid size-7 shrink-0 place-items-center rounded-full border sm:size-9 ${index <= step ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}
                    >
                      {index < step ? <Check className="size-4" /> : `0${index + 1}`}
                    </span>
                    {label}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
          <div className="grid lg:grid-cols-[minmax(0,1.55fr)_minmax(0,0.8fr)]">
            <div className="min-w-0 p-5 sm:p-9 lg:p-12">
              <div key={`${step}-${emailOnly}`} className="quote-enter">
                <p className="eyebrow text-brand">Step 0{step + 1} / 04</p>
                <h2
                  ref={heading}
                  tabIndex={-1}
                  className="display mt-4 text-3xl outline-hidden sm:text-4xl"
                >
                  {step === 0
                    ? "Choose your starting point."
                    : step === 1
                      ? emailOnly
                        ? "Give every message your name."
                        : "Your address on the web."
                      : step === 2
                        ? bespoke
                          ? "Tell us what you imagine."
                          : "Make room for your team."
                        : bespoke
                          ? "Let’s shape your custom project."
                          : emailOnly
                            ? "Your professional email starts here."
                            : "Your next chapter, in numbers."}
                </h2>
                {step === 0 && (
                  <PackageGuide
                    onChoose={(id) => {
                      trackSelection(id);
                      setPackageId(id);
                      setEmailOnly(false);
                      setAdditional("0");
                      next();
                    }}
                  />
                )}
                {step === 0 && (
                  <div
                    role="radiogroup"
                    aria-label="Choose your package"
                    className="mt-7 space-y-3"
                  >
                    {packages.map((item, index) => (
                      <button
                        type="button"
                        role="radio"
                        aria-checked={packageId === item.id}
                        aria-label={item.id}
                        key={item.id}
                        disabled={!ready}
                        onClick={() => {
                          setEmailOnly(false);
                          trackSelection(item.id);
                          setPackageId(item.id);
                          setAdditional("0");
                          next();
                        }}
                        className={`package-choice group grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] gap-4 border p-5 text-left transition-colors hover:border-brand hover:bg-surface sm:p-6 ${packageId === item.id ? "border-brand bg-surface" : "border-border"}`}
                      >
                        <div>
                          <p className="eyebrow text-brand">
                            0{index + 1} / {item.label}
                          </p>
                          <h3 className="mt-2 text-2xl font-bold tracking-tight">{item.id}</h3>
                          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                            {item.description}
                          </p>
                          <p className="mt-3 text-xs font-semibold">{item.benefits.join(" · ")}</p>
                        </div>
                        <div className="text-right">
                          {item.id === "BESPOKE" && (
                            <p className="text-xs text-muted-foreground">Starting from</p>
                          )}
                          <p className="text-base font-bold whitespace-nowrap sm:text-xl">
                            {ugx(item.price)}
                          </p>
                          <span className="mt-5 inline-flex size-9 items-center justify-center rounded-full border border-border group-hover:bg-primary group-hover:text-primary-foreground">
                            <ArrowUpRight className="size-4" />
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
                {step === 1 && (
                  <div className="mt-7">
                    {emailOnly ? (
                      <div className="border-y border-border py-7">
                        <Mail className="size-8 text-brand" />
                        <p className="display mt-5 text-4xl">{ugx(pricing.email.ugx ?? 100_000)}</p>
                        <p className="mt-3 font-semibold">
                          First 3 email addresses · Without a website
                        </p>
                        <p className="mt-4 text-sm text-muted-foreground">
                          Custom addresses, mailbox setup and access from supported devices. This is
                          a separate offer, not a website package allocation.
                        </p>
                      </div>
                    ) : bespoke ? (
                      <div className="border-l-2 border-brand bg-surface p-6">
                        <Globe className="size-7 text-brand" />
                        <p className="mt-4 font-semibold">The right domain for your project.</p>
                        <p className="mt-3 text-sm text-muted-foreground">
                          BESPOKE domain requirements are assessed and quoted separately. No domain
                          charge is added to a fixed total.
                        </p>
                      </div>
                    ) : (
                      <div role="radiogroup" aria-label="Choose your domain" className="space-y-4">
                        {(["Generic domain", "Uganda domain"] as const).map((option) => (
                          <button
                            key={option}
                            type="button"
                            role="radio"
                            aria-label={option}
                            aria-checked={domain === option}
                            onClick={() => {
                              setDomain(option);
                              next();
                            }}
                            className={`flex min-h-32 w-full items-start justify-between gap-4 border p-6 text-left transition-colors hover:border-brand ${domain === option ? "border-brand bg-surface" : "border-border"}`}
                          >
                            <div>
                              <Globe className="mb-4 size-6 text-brand" />
                              <p className="font-bold">{option}</p>
                              <p className="mt-2 text-sm text-muted-foreground">
                                {option === "Generic domain"
                                  ? ".com, .net, .org and similar"
                                  : ".ug, .co.ug and similar"}
                              </p>
                            </div>
                            <span className="text-sm font-bold whitespace-nowrap">
                              {option === "Generic domain"
                                ? "Included"
                                : `+ ${ugx(domainAddition)}`}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                {step === 2 && (
                  <div className="mt-7 space-y-6">
                    {emailOnly ? (
                      <>
                        <p className="text-sm text-muted-foreground">
                          The standalone offer covers your first three addresses. If you need more,
                          tell us below for a custom quotation.
                        </p>
                        <label className="block text-sm font-semibold">
                          Email requirements
                          <Textarea
                            aria-label="Email requirements"
                            value={requirements}
                            onChange={(e) => setRequirements(e.target.value)}
                            maxLength={1200}
                            className="mt-3 min-h-32"
                            placeholder="Your preferred domain, team addresses or anything we should know."
                          />
                        </label>
                      </>
                    ) : (
                      <>
                        <p className="text-sm text-muted-foreground">
                          {bespoke
                            ? "Email requirements are quoted separately for your custom project."
                            : `${selected?.includedEmails} email ${selected?.includedEmails === 1 ? "account is" : "accounts are"} included. Only additional inboxes are charged.`}
                        </p>
                        <label htmlFor="additional-emails" className="block text-sm font-semibold">
                          {bespoke ? "Email accounts required" : "Additional email accounts"}
                        </label>
                        <div className="flex max-w-xs items-center gap-3">
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            aria-label="Remove an email account"
                            disabled={!validCount || count === 0}
                            onClick={() => setAdditional(String(Math.max(0, count - 1)))}
                          >
                            <Minus />
                          </Button>
                          <Input
                            id="additional-emails"
                            type="number"
                            inputMode="numeric"
                            min="0"
                            step="1"
                            value={additional}
                            onChange={(e) => setAdditional(e.target.value)}
                            className="h-14 text-center text-xl"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            aria-label="Add an email account"
                            disabled={!validCount}
                            onClick={() => setAdditional(String(count + 1))}
                          >
                            <Plus />
                          </Button>
                        </div>
                        {!validCount && (
                          <p role="alert" className="text-sm text-destructive">
                            Enter a whole number of zero or more accounts.
                          </p>
                        )}
                        {!bespoke && (
                          <div className="border-l-2 border-brand bg-surface p-5 text-sm">
                            <p className="font-semibold">
                              {quote?.totalAccounts} total accounts · {ugx(quote?.rate ?? 50_000)}{" "}
                              per additional inbox per year
                            </p>
                            <p className="mt-3 text-muted-foreground">
                              Below 50 total accounts: UGX 50,000 each/year. At 50 or more: UGX
                              30,000 each/year. Your included accounts count towards the threshold,
                              but are never charged again.
                            </p>
                          </div>
                        )}
                        {bespoke && (
                          <label className="block text-sm font-semibold">
                            Project requirements
                            <Textarea
                              aria-label="Project requirements"
                              value={requirements}
                              onChange={(e) => setRequirements(e.target.value)}
                              maxLength={1200}
                              className="mt-3 min-h-40"
                              placeholder="Describe your idea, pages, functionality, audience and domain needs."
                            />
                            <span className="mt-2 block text-xs text-muted-foreground">
                              Tell us a little about your project to request a tailored quotation.
                            </span>
                          </label>
                        )}
                      </>
                    )}
                  </div>
                )}
                {step === 3 && (
                  <div role="region" aria-label="Your quotation" className="mt-7">
                    <p className="eyebrow text-brand">
                      NyotaOne /{" "}
                      {bespoke
                        ? "Custom quotation request"
                        : emailOnly
                          ? "Business email offer"
                          : `${packageId} quotation`}
                    </p>
                    {bespoke ? (
                      <div className="my-6 border-y border-border py-6">
                        <p className="display text-3xl">
                          Starting from {ugx(selected?.price ?? 400_000)}
                        </p>
                        <p className="mt-4 text-sm text-muted-foreground">
                          This is not a fixed quotation. Final pricing depends on your project
                          scope. Domain and email requirements are quoted separately.
                        </p>
                        <p className="mt-5 whitespace-pre-wrap text-sm">{requirements}</p>
                        <p className="mt-3 text-sm">Email accounts required: {additional}</p>
                        <p className="mt-4 text-sm text-muted-foreground">
                          Design included free. Renewal matches the individually agreed starting
                          package price. Pay 50% before work and 50% before launch; amounts are
                          confirmed in your custom quotation.
                        </p>
                      </div>
                    ) : emailOnly ? (
                      <div className="my-6 border-y border-border py-6">
                        <p className="display text-4xl">{ugx(pricing.email.ugx ?? 100_000)}</p>
                        <p className="mt-3">First 3 email addresses, without a website.</p>
                        <p className="mt-4 whitespace-pre-wrap text-sm">{requirements}</p>
                      </div>
                    ) : (
                      quote && (
                        <>
                          <dl className="mt-6 space-y-4 border-y border-border py-6 text-sm">
                            {[
                              ["Selected package", packageId],
                              ["Website package cost", ugx(quote.selected.price)],
                              ["Domain type", domain],
                              ["Domain additional charge", ugx(quote.domainCost)],
                              ["Included email accounts", String(quote.selected.includedEmails)],
                              ["Additional email accounts", String(quote.additional)],
                              ["Total email accounts", String(quote.totalAccounts)],
                              ["Annual rate per additional inbox", `${ugx(quote.rate)} / year`],
                            ].map(([label, value]) => (
                              <div key={label} className="flex justify-between gap-5">
                                <dt className="text-muted-foreground">{label}</dt>
                                <dd className="text-right font-semibold">{value}</dd>
                              </div>
                            ))}
                          </dl>
                          <div className="my-6 border-b border-border pb-6">
                            <p className="text-sm text-muted-foreground">One-time project total</p>
                            <p className="display mt-2 text-4xl sm:text-5xl">
                              {ugx(quote.projectTotal)}
                            </p>
                            <p className="mt-5 text-sm text-muted-foreground">
                              Additional email charges · Separate annual cost
                            </p>
                            <p className="mt-2 text-2xl font-semibold">
                              {ugx(quote.annualEmails)}{" "}
                              <span className="text-sm font-normal">per year</span>
                            </p>
                            <p className="mt-3 text-xs text-muted-foreground">
                              Recurring email charges are not included in the one-time project
                              total.
                            </p>
                            <div
                              className="mt-6 border-t border-border pt-6"
                              aria-label="Renewal and payment terms"
                              role="group"
                            >
                              <p className="text-sm text-muted-foreground">
                                Website package renewal · Separate annual cost
                              </p>
                              <p className="mt-2 text-2xl font-semibold">
                                {ugx(quote.annualRenewal)}{" "}
                                <span className="text-sm font-normal">per year</span>
                              </p>
                              <p className="mt-3 text-xs text-muted-foreground">
                                Design included free. Renewal keeps your website, domain and
                                included emails running. The Uganda-domain addition is a one-time
                                charge. Additional inboxes remain separate.
                              </p>
                              <dl className="mt-5 space-y-3 text-sm">
                                <div className="flex justify-between gap-4">
                                  <dt>50% deposit · Before work starts</dt>
                                  <dd className="shrink-0 font-semibold">{ugx(quote.deposit)}</dd>
                                </div>
                                <div className="flex justify-between gap-4">
                                  <dt>50% balance · Before launch</dt>
                                  <dd className="shrink-0 font-semibold">{ugx(quote.balance)}</dd>
                                </div>
                              </dl>
                              <p className="mt-3 text-xs text-muted-foreground">
                                The split applies to the one-time project total. Annual package
                                renewal and additional inbox charges are separate; no payment is
                                collected here.
                              </p>
                            </div>
                          </div>
                        </>
                      )
                    )}
                    {!emailOnly && (
                      <ProjectBrief
                        onChange={setBrief}
                        draft={briefDraft}
                        onDraftChange={setBriefDraft}
                        attached={Boolean(brief)}
                      />
                    )}
                    <div className="space-y-3">
                      <Button asChild size="xl" className="w-full">
                        <Link
                          to="/contact"
                          search={{
                            quotation: summary,
                            service: emailOnly
                              ? "Professional business email"
                              : "Website and business email",
                          }}
                        >
                          Request This Quote <ArrowRight />
                        </Link>
                      </Button>
                      <Button asChild size="xl" variant="outline" className="w-full">
                        <a
                          href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(summary)}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <MessageCircle />
                          Continue on WhatsApp
                        </a>
                      </Button>
                      <a
                        className="flex min-h-12 items-center justify-center gap-2 text-sm font-semibold text-brand"
                        href={`mailto:${contact.email}?subject=${encodeURIComponent(bespoke ? "BESPOKE custom quotation request" : "My NyotaOne quotation")}&body=${encodeURIComponent(summary)}`}
                      >
                        <Mail className="size-4" />
                        Send Enquiry by Email
                      </a>
                    </div>
                    <p className="mt-4 text-xs text-muted-foreground">
                      Nothing has been submitted. Request your quote to send an enquiry, or start a
                      conversation directly.
                    </p>
                  </div>
                )}
                <div className="mt-8 flex justify-between gap-3 border-t border-border pt-6">
                  {step > 0 ? (
                    <Button type="button" variant="ghost" onClick={() => setStep(step - 1)}>
                      <ArrowLeft />
                      {step === 3 ? "Edit selections" : "Back"}
                    </Button>
                  ) : (
                    <span />
                  )}
                  {step < 3 && (
                    <Button
                      type="button"
                      disabled={
                        !ready ||
                        (!emailOnly && !packageId) ||
                        (step === 2 &&
                          !emailOnly &&
                          (!validCount || (bespoke && requirements.trim().length < 20)))
                      }
                      onClick={next}
                    >
                      {step === 2
                        ? bespoke
                          ? "Review custom request"
                          : "Reveal my quotation"
                        : "Continue"}
                      <ArrowRight />
                    </Button>
                  )}
                </div>
              </div>
            </div>
            <div
              role="group"
              aria-label="Package preview"
              className="dark relative min-w-0 overflow-hidden bg-background p-6 text-foreground sm:p-9 lg:p-10"
            >
              <div className="quote-orbit" aria-hidden="true" />
              <div className="relative lg:sticky lg:top-28">
                <p className="eyebrow text-brand">Your presence / Your plan</p>
                <div className="my-10 flex size-16 items-center justify-center rounded-full border border-brand/40">
                  {emailOnly ? (
                    <Mail className="size-7 text-brand" />
                  ) : (
                    <Globe className="size-7 text-brand" />
                  )}
                </div>
                <h3 className="display text-4xl">
                  {emailOnly
                    ? "Every message. Your identity."
                    : (selected?.purpose ?? "A small step. A strong presence.")}
                </h3>
                <div aria-live="polite" className="mt-9 border-y border-border py-7">
                  <p className="eyebrow text-muted-foreground">
                    {emailOnly
                      ? "Standalone email"
                      : bespoke
                        ? "Starting reference only"
                        : selected
                          ? "One-time project cost"
                          : "Website packages from"}
                  </p>
                  <p className="display mt-4 text-4xl">
                    {ugx(
                      emailOnly
                        ? (pricing.email.ugx ?? 100_000)
                        : bespoke
                          ? (selected?.price ?? 400_000)
                          : (quote?.projectTotal ?? 120_000),
                    )}
                  </p>
                  {quote && !bespoke && !emailOnly && (
                    <div className="mt-6">
                      <p className="text-xs text-muted-foreground">
                        Separate additional email charge
                      </p>
                      <p className="mt-2 text-xl font-semibold">{ugx(quote.annualEmails)} / year</p>
                      <p className="mt-5 text-xs text-muted-foreground">
                        Separate website package renewal
                      </p>
                      <p className="mt-2 text-xl font-semibold">
                        {ugx(quote.annualRenewal)} / year
                      </p>
                      <p className="mt-3 text-xs text-muted-foreground">
                        Design included free · 50% deposit, 50% balance on initial project cost
                      </p>
                    </div>
                  )}
                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                    {bespoke
                      ? "No fixed total. Domain and email quoted separately."
                      : emailOnly
                        ? "First 3 addresses. No website purchase required."
                        : "Clear scope. No charges for included domains or included inboxes."}
                  </p>
                </div>
                <ul className="mt-7 space-y-4 text-sm">
                  {(emailOnly
                    ? [
                        "Custom business addresses",
                        "Mailbox setup",
                        "Access from supported devices",
                      ]
                    : (selected?.benefits ?? [
                        "Professional website design",
                        "Custom business email",
                        "A credible online identity",
                      ])
                  ).map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check className="size-4 shrink-0 text-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-10 text-xs text-muted-foreground">
                  No sign-up. No obligation. Just a clear starting point.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
