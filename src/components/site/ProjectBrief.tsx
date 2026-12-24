import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export type BriefDraft = { pages: string; content: string; logo: string; deadline: string };

export function ProjectBrief({
  onChange,
  draft,
  onDraftChange,
  attached,
}: {
  onChange: (summary: string) => void;
  draft: BriefDraft;
  onDraftChange: (draft: BriefDraft) => void;
  attached: boolean;
}) {
  const uid = useId();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const { pages, content, logo, deadline } = draft;
  const setPages = (value: string) => onDraftChange({ ...draft, pages: value });
  const setContent = (value: string) => onDraftChange({ ...draft, content: value });
  const setLogo = (value: string) => onDraftChange({ ...draft, logo: value });
  const setDeadline = (value: string) => onDraftChange({ ...draft, deadline: value });
  const labels = ["Pages", "Materials", "Timing", "Review"];
  const summary = `Project brief\nPreferred pages: ${pages.trim() || "To discuss"}\nContent: ${content || "To discuss"}\nLogo: ${logo || "To discuss"}\nPreferred launch date: ${deadline || "Flexible / to discuss"} (subject to agreement)`;
  const edit = () => {
    if (attached) onChange("");
  };
  return (
    <div className="my-6 border-y border-border py-6">
      <Button type="button" variant="outline" aria-expanded={open} onClick={() => setOpen(!open)}>
        Add a guided project brief
      </Button>
      <p className="mt-3 text-xs text-muted-foreground">
        Optional. Outline your needs now; share files later. Nothing is sent until you enquire.
      </p>
      {open && (
        <div role="region" aria-label="Guided project brief" className="mt-5 space-y-5">
          <p className="eyebrow text-brand" role="status">
            Brief {step + 1} / 4 · {labels[step]}
          </p>
          {step === 0 && (
            <div>
              <label htmlFor={`${uid}-pages`} className="font-semibold">
                Which pages do you have in mind?
              </label>
              <Textarea
                id={`${uid}-pages`}
                maxLength={160}
                value={pages}
                onChange={(e) => {
                  edit();
                  setPages(e.target.value);
                }}
                placeholder="For example Home, About, Services, Contact"
                className="mt-3"
              />
              <p className="mt-2 text-xs text-muted-foreground">
                A wish list, not an expansion of your selected package.
              </p>
            </div>
          )}
          {step === 1 && (
            <>
              {[
                {
                  title: "Is your content ready?",
                  options: ["Text and images ready", "Partly ready", "Not ready yet"],
                  value: content,
                  set: setContent,
                },
                {
                  title: "Do you have a logo?",
                  options: ["Logo available", "No logo yet"],
                  value: logo,
                  set: setLogo,
                },
              ].map((field) => (
                <fieldset key={field.title}>
                  <legend className="font-semibold">{field.title}</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {field.options.map((option) => (
                      <Button
                        key={option}
                        type="button"
                        variant={field.value === option ? "default" : "outline"}
                        aria-pressed={field.value === option}
                        onClick={() => {
                          edit();
                          field.set(option);
                        }}
                      >
                        {option}
                      </Button>
                    ))}
                  </div>
                </fieldset>
              ))}
            </>
          )}
          {step === 2 && (
            <div>
              <label htmlFor={`${uid}-date`} className="font-semibold">
                Preferred launch date
              </label>
              <Input
                id={`${uid}-date`}
                type="date"
                value={deadline}
                onChange={(e) => {
                  edit();
                  setDeadline(e.target.value);
                }}
                className="mt-3"
              />
              <p className="mt-3 text-sm text-muted-foreground">
                Leave blank if flexible. We agree the timeline after reviewing scope and materials.
              </p>
            </div>
          )}
          {step === 3 && (
            <>
              <p className="whitespace-pre-wrap text-sm leading-relaxed">{summary}</p>
              <Button type="button" onClick={() => onChange(summary)}>
                Attach brief to my enquiry
              </Button>
              {attached && (
                <p role="status" className="text-sm font-semibold text-brand">
                  Brief attached to Contact, WhatsApp and email. Not submitted.
                </p>
              )}
            </>
          )}
          <div className="flex justify-between gap-3">
            {step > 0 ? (
              <Button type="button" variant="ghost" onClick={() => setStep(step - 1)}>
                Previous brief step
              </Button>
            ) : (
              <span />
            )}
            {step < 3 && (
              <Button type="button" onClick={() => setStep(step + 1)}>
                Continue brief
              </Button>
            )}
          </div>
        </div>
      )}
      {attached && (
        <Button type="button" variant="ghost" className="mt-3" onClick={() => onChange("")}>
          Remove attached brief
        </Button>
      )}
    </div>
  );
}
