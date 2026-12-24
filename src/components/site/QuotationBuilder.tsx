import { ArrowRight, FileText, Mail, MessageCircle } from "lucide-react";
import { useEffect, useId, useState, type FormEvent } from "react";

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
        className="flex flex-wrap gap-2"
      >
        {options.map((option, index) => (
          <label
            key={option}
            htmlFor={`${id}-${index}`}
            className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-input bg-background px-4 py-3 text-sm has-[[data-state=checked]]:border-brand has-[[data-state=checked]]:bg-surface"
          >
            <RadioGroupItem id={`${id}-${index}`} value={option} />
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
  };

  return (
    <section id="quotation" aria-label="Instant quotation" className="scroll-mt-24 bg-surface">
      <div className="shell py-14 lg:py-20">
        <p className="eyebrow text-brand">No call. No waiting.</p>
        <h2 className="display mt-4 text-4xl sm:text-6xl">
          Your project. <em>Your quotation.</em>
        </h2>
        <p className="mt-5 max-w-xl text-lg text-muted-foreground">
          A few choices and your project details — no contact information needed.
        </p>
        <p
          role="note"
          className="mt-4 max-w-2xl rounded-xl border border-border bg-card p-4 text-sm leading-relaxed text-muted-foreground"
        >
          One annual package. Website design included free, three pages, WhatsApp contact, a domain
          and one custom email address. UGX 120,000 per year with .com, .org or .info, or UGX
          250,000 per year with a Uganda domain. The same subscription applies every year.
        </p>
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
          <form aria-label="Quotation selections" onSubmit={generate} className="space-y-7">
            <Choices
              title="Choose your service"
              options={quotationOptions.services}
              value={service}
              onChange={update(setService)}
            />
            {website ? (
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
                  <div className="border-y border-border py-5">
                    <p className="font-semibold">Annual three-page starter</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      Free website design for Home, Contact and About. WhatsApp contact, one year of
                      domain registration and one custom email address in one annual subscription.
                      Basic online presence only — no advanced features.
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
                      <div className="grid gap-2 sm:grid-cols-2">
                        {quotationOptions.features.map((feature, index) => (
                          <label
                            key={feature}
                            htmlFor={`${id}-feature-${index}`}
                            className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-input bg-background px-4 py-3 text-sm"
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
            <Button type="submit" size="xl" disabled={!ready} className="w-full sm:w-auto">
              Generate my quotation <ArrowRight aria-hidden="true" />
            </Button>
          </form>

          <div
            className="rounded-3xl border border-border bg-card p-6 shadow-lift sm:p-8"
            aria-live="polite"
          >
            {generated ? (
              <div role="region" aria-label="Your quotation">
                <p className="eyebrow text-brand">
                  NyotaOne · {standardPackage ? "Annual starter quotation" : "Quotation draft"}
                </p>
                <h3 className="display mt-4 text-3xl">{service}</h3>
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
                  {standardPackage ? "Annual subscription total" : "Starting price reference"}
                </p>
                <p className="display mt-2 text-4xl sm:text-5xl">{amount ?? "Not yet confirmed"}</p>
                {website && <p className="mt-2 text-sm font-semibold text-brand">per year</p>}
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{caveat}</p>
                <p className="mt-3 text-sm font-semibold">{status}</p>
                <div className="mt-7 flex flex-col gap-3">
                  <Button asChild size="xl">
                    <a
                      href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`I'd like to continue with this project scope.\n\n${summary}`)}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle aria-hidden="true" />
                      {standardPackage ? "Proceed with this quotation" : "Continue with this scope"}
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
                  Only these buttons open a conversation. Nothing has been submitted or booked.
                </p>
              </div>
            ) : (
              <div className="py-8">
                <FileText className="size-10 text-brand" aria-hidden="true" />
                <h3 className="display mt-6 text-3xl">Clarity in a few clicks.</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Choose your service and domain, then generate your detailed starter quotation
                  here. Custom scopes receive a draft until their prices are confirmed.
                </p>
                <p className="mt-6 border-t border-border pt-5 text-sm text-muted-foreground">
                  Only confirmed prices are shown. Unpriced extras are clearly identified.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
