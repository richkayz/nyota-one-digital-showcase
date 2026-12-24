import { ArrowLeft, ArrowRight, Check, Globe, Mail, MessageCircle, Sparkles } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { quotationOptions, websitePackage } from "@/config/quotations";
import { contact, pricing } from "@/config/site";
import { formatUgx } from "@/lib/format-price";

function Choices({
  title,
  options,
  value,
  onChange,
}: {
  title: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-semibold">{title}</legend>
      <RadioGroup
        aria-label={title}
        value={value}
        onValueChange={onChange}
        className="grid gap-3 sm:grid-cols-2"
      >
        {options.map((option, index) => (
          <label
            key={option}
            htmlFor={`${id}-${index}`}
            className="quote-choice group flex min-h-20 cursor-pointer items-center gap-4 rounded-2xl border border-border bg-card px-5 py-5 text-sm font-semibold transition-all duration-300 hover:border-brand hover:shadow-lift has-[[data-state=checked]]:border-brand has-[[data-state=checked]]:bg-surface"
          >
            <RadioGroupItem
              id={`${id}-${index}`}
              value={option}
              onClick={() => {
                if (option === value) onChange(option);
              }}
            />
            {option}
          </label>
        ))}
      </RadioGroup>
    </fieldset>
  );
}

export function QuotationBuilder() {
  const id = useId();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [service, setService] = useState("Website Design & Development");
  const [websiteType, setWebsiteType] = useState("Basic online presence");
  const [domain, setDomain] = useState(".com");
  const [pages, setPages] = useState(websitePackage.pages);
  const [features, setFeatures] = useState<string[]>([]);
  const [emailCount, setEmailCount] = useState("3 email addresses");
  const [generated, setGenerated] = useState(false);
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (step > 0) heading.current?.focus();
  }, [step]);
  const website = service === "Website Design & Development";
  const standardPackage =
    website &&
    pages === websitePackage.pages &&
    features.length === 0 &&
    websiteType === "Basic online presence";
  const websitePrice =
    domain === "Uganda domain"
      ? { ...pricing.websites, ugx: websitePackage.ugandaStarterUgx }
      : pricing.websites;
  const amount = formatUgx(website ? websitePrice : pricing.email);
  const details = website
    ? [
        websiteType,
        pages,
        `Domain name: ${domain}`,
        ...(standardPackage ? websitePackage.inclusions : []),
        ...features,
      ]
    : [emailCount, "Business mailbox setup and email configuration", "Without a website"];
  const caveat = website
    ? standardPackage
      ? websitePackage.terms
      : "Custom pages and selected features are not priced here. Advanced features are not included in the basic starter; this reference price is not the total for your custom website."
    : emailCount === "More than 3 email addresses"
      ? "UGX 100,000 covers the first 3 email addresses only. Additional addresses are not priced here."
      : "UGX 100,000 is the starting price for the first 3 email addresses, not a per-address rate. No billing period has been specified.";
  const status = standardPackage
    ? "Same subscription every year. No separate website design fee."
    : "Exact total unavailable. This draft cannot be accepted as a payable quotation.";
  const summary = `NyotaOne — ${standardPackage ? "Annual starter quotation" : "Quotation draft"}\n${service}\n${details.join("\n")}\n${standardPackage ? "Annual subscription total" : "Starting price reference"}: ${amount ?? "price not confirmed"}${website ? " per year" : ""}\n${caveat}\n${status}`;
  const update = (setter: (value: string) => void) => (value: string) => {
    setter(value);
    setGenerated(false);
  };
  const generate = (event: FormEvent) => {
    event.preventDefault();
    setGenerated(true);
    setStep(2);
  };

  const goBack = (next: number) => {
    setGenerated(false);
    setStep(next);
  };

  return (
    <section
      id="quotation"
      aria-label="Instant quotation"
      className="halo overflow-hidden bg-background pt-28 pb-16 lg:pt-36 lg:pb-24"
    >
      <div className="shell">
        <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-brand">Pricing · Made personal</p>
            <h1 className="display mt-4 text-5xl sm:text-7xl">
              A few choices.
              <br />
              <em>A clear price.</em>
            </h1>
          </div>
          <p className="max-w-sm text-muted-foreground">
            Build your digital presence, one simple step at a time. No call, no waiting, no contact
            details needed.
          </p>
        </div>
        <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-lift lg:rounded-[2.5rem]">
          <nav
            aria-label="Quotation progress"
            className="border-b border-border px-5 py-6 sm:px-10"
          >
            <ol className="flex items-center justify-between gap-2">
              {["Service", "Your scope", "Quotation"].map((label, index) => (
                <li key={label} className="flex flex-1 items-center gap-2 sm:gap-4">
                  <button
                    type="button"
                    disabled={index > step}
                    onClick={() => index < step && goBack(index)}
                    aria-current={index === step ? "step" : undefined}
                    className="flex min-h-11 items-center gap-2 text-xs font-semibold disabled:opacity-40 sm:gap-3 sm:text-sm"
                  >
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full border sm:size-10 ${index <= step ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}
                    >
                      {index < step ? (
                        <Check className="size-4" aria-hidden="true" />
                      ) : (
                        `0${index + 1}`
                      )}
                    </span>
                    {label}
                  </button>
                  {index < 2 && (
                    <span
                      aria-hidden="true"
                      className={`h-px flex-1 ${index < step ? "bg-brand" : "bg-border"}`}
                    />
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <div className="grid lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.85fr)]">
            <div className="p-5 sm:p-10 lg:p-12">
              <div key={step} className="quote-enter">
                <p className="eyebrow text-brand">Step 0{step + 1} of 03</p>
                <h2
                  ref={heading}
                  tabIndex={-1}
                  className="display mt-3 text-3xl outline-none sm:text-4xl"
                >
                  {step === 0
                    ? "What would you like to create?"
                    : step === 1
                      ? "Make it yours."
                      : "Your next chapter starts here."}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {step === 0
                    ? "Choose a service to begin. We'll take you to the next step."
                    : step === 1
                      ? "Select your scope, then reveal your detailed quotation."
                      : "Your choices, inclusions and price — together in one place."}
                </p>
                {step < 2 ? (
                  <form
                    aria-label="Quotation selections"
                    onSubmit={
                      step === 0
                        ? (event) => {
                            event.preventDefault();
                            setStep(1);
                          }
                        : generate
                    }
                    className="mt-8 space-y-7"
                  >
                    {step === 0 ? (
                      <Choices
                        title="Choose your service"
                        options={quotationOptions.services}
                        value={service}
                        onChange={(value) => {
                          update(setService)(value);
                          setStep(1);
                        }}
                      />
                    ) : website ? (
                      <>
                        <Choices
                          title="Website type"
                          options={quotationOptions.websiteTypes}
                          value={websiteType}
                          onChange={(value) => {
                            setWebsiteType(value);
                            setPages(websitePackage.pages);
                            setFeatures([]);
                            setGenerated(false);
                          }}
                        />
                        <Choices
                          title="Package option"
                          options={quotationOptions.domains}
                          value={domain}
                          onChange={update(setDomain)}
                        />
                        {websiteType === "Basic online presence" ? (
                          <div className="rounded-2xl bg-surface p-5">
                            <p className="flex items-center gap-2 font-semibold">
                              <Sparkles className="size-4 text-brand" aria-hidden="true" />
                              Annual three-page starter
                            </p>
                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                              Free website design for Home, Contact and About. WhatsApp contact, one
                              year of domain registration and one custom email address in one annual
                              subscription. Basic online presence only — no advanced features.
                            </p>
                          </div>
                        ) : (
                          <>
                            <Choices
                              title="Number of pages"
                              options={quotationOptions.pages}
                              value={pages}
                              onChange={update(setPages)}
                            />
                            <fieldset>
                              <legend className="mb-3 text-sm font-semibold">
                                Custom features (not included in starter)
                              </legend>
                              <div className="grid gap-3 sm:grid-cols-2">
                                {quotationOptions.features.map((feature, index) => (
                                  <label
                                    key={feature}
                                    htmlFor={`${id}-feature-${index}`}
                                    className="flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border border-border bg-background px-4 py-3 text-sm has-[[data-state=checked]]:border-brand"
                                  >
                                    <Checkbox
                                      id={`${id}-feature-${index}`}
                                      checked={features.includes(feature)}
                                      onCheckedChange={(checked) => {
                                        setFeatures((current) =>
                                          checked === true
                                            ? [...current, feature]
                                            : current.filter((item) => item !== feature),
                                        );
                                        setGenerated(false);
                                      }}
                                    />
                                    {feature}
                                  </label>
                                ))}
                              </div>
                            </fieldset>
                          </>
                        )}
                      </>
                    ) : (
                      <Choices
                        title="Team email addresses"
                        options={quotationOptions.emailCounts}
                        value={emailCount}
                        onChange={update(setEmailCount)}
                      />
                    )}
                    <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-between">
                      {step === 1 && (
                        <Button type="button" variant="ghost" size="xl" onClick={() => goBack(0)}>
                          <ArrowLeft aria-hidden="true" />
                          Back
                        </Button>
                      )}
                      <Button type="submit" size="xl" disabled={!ready} className="sm:ml-auto">
                        {step === 0 ? "Continue" : "Generate my quotation"}
                        <ArrowRight aria-hidden="true" />
                      </Button>
                    </div>
                  </form>
                ) : (
                  generated && (
                    <div className="mt-8">
                      <div role="region" aria-label="Your quotation">
                        <p className="eyebrow text-brand">
                          NyotaOne ·{" "}
                          {standardPackage ? "Annual starter quotation" : "Quotation draft"}
                        </p>
                        <h3 className="display mt-4 text-3xl sm:text-4xl">{service}</h3>
                        <ul className="mt-6 space-y-3 border-y border-border py-6">
                          {details.map((detail) => (
                            <li key={detail} className="flex gap-3 text-sm">
                              <span aria-hidden="true" className="text-brand">
                                ✓
                              </span>
                              {detail}
                            </li>
                          ))}
                        </ul>
                        <p className="mt-6 text-sm font-semibold text-muted-foreground">
                          {standardPackage
                            ? "Annual subscription total"
                            : "Starting price reference"}
                        </p>
                        <p className="display mt-2 text-4xl sm:text-5xl">
                          {amount ?? "Not yet confirmed"}
                        </p>
                        {website && (
                          <p className="mt-2 text-sm font-semibold text-brand">per year</p>
                        )}
                        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                          {caveat}
                        </p>
                        <p className="mt-3 text-sm font-semibold">{status}</p>
                        <div className="mt-7 flex flex-col gap-3">
                          <Button asChild size="xl">
                            <a
                              href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`I'd like to continue with this project scope.\n\n${summary}`)}`}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <MessageCircle aria-hidden="true" />
                              {standardPackage
                                ? "Proceed with this quotation"
                                : "Continue with this scope"}
                            </a>
                          </Button>
                          <Button asChild variant="outline" size="xl">
                            <a
                              href={`mailto:${contact.email}?subject=${encodeURIComponent("My NyotaOne quotation")}&body=${encodeURIComponent(summary)}`}
                            >
                              <Mail aria-hidden="true" />
                              Continue by email
                            </a>
                          </Button>
                        </div>
                        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                          Only these buttons open a conversation. Nothing has been submitted or
                          booked.
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        className="mt-5"
                        onClick={() => goBack(1)}
                      >
                        <ArrowLeft aria-hidden="true" />
                        Edit selections
                      </Button>
                    </div>
                  )
                )}
              </div>
            </div>
            <aside
              aria-label="Package preview"
              className="dark relative overflow-hidden bg-background p-6 text-foreground sm:p-10 lg:p-12"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -bottom-20 size-80 rounded-full border border-gold/20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -bottom-10 size-60 rounded-full border border-gold/20"
              />
              <div className="relative lg:sticky lg:top-28">
                <div className="flex items-center justify-between">
                  <p className="eyebrow text-brand">Your digital beginning</p>
                  <Sparkles className="size-5 text-brand" aria-hidden="true" />
                </div>
                <div className="my-8 grid size-16 place-items-center rounded-2xl border border-border bg-surface">
                  {website ? (
                    <Globe className="size-8 text-brand" aria-hidden="true" />
                  ) : (
                    <Mail className="size-8 text-brand" aria-hidden="true" />
                  )}
                </div>
                <h3 className="display text-3xl">
                  {website ? "Small start." : "Your business."}
                  <br />
                  <em>{website ? "Beautiful presence." : "A professional address."}</em>
                </h3>
                <div aria-live="polite" className="mt-8 border-y border-border py-6">
                  <p className="text-xs text-muted-foreground">
                    {standardPackage ? "Annual starter package" : "Starting price reference"}
                  </p>
                  <p className="display mt-3 text-4xl sm:text-5xl">{amount}</p>
                  {website && <p className="mt-2 text-sm text-brand">per year</p>}
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {website
                      ? standardPackage
                        ? "Design included free. The same subscription every year."
                        : "Custom scope needs a confirmed price. This is not your payable total."
                      : "For the first 3 email addresses, without a website. Additional addresses need a confirmed price."}
                  </p>
                </div>
                <ul className="mt-6 space-y-4 text-sm">
                  {(website
                    ? standardPackage
                      ? [
                          "Home, Contact & About",
                          "WhatsApp contact",
                          "One custom email address",
                          `Package: ${domain}`,
                        ]
                      : [websiteType, pages, `Package: ${domain}`, ...features]
                    : [
                        emailCount,
                        "Business mailbox setup",
                        "Email configuration",
                        "Without a website",
                      ]
                  ).map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="size-4 shrink-0 text-brand" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-9 text-xs leading-relaxed text-muted-foreground">
                  {step === 2
                    ? "Nothing has been submitted. You're in control of the next step."
                    : "No sign-up. No obligation. Just clarity."}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
