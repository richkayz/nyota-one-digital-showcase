import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { commonQuestions, projectJourney } from "@/config/customer-guidance";
import { getPackage, ugx, type PackageId } from "@/config/quotations";

export function PackageGuide({ onChoose }: { onChoose: (id: PackageId) => void }) {
  const [open, setOpen] = useState(false);
  const [goal, setGoal] = useState("");
  const [updates, setUpdates] = useState("");
  const recommended =
    goal === "Custom functionality, a blog or a larger project"
      ? "BESPOKE"
      : updates === "Occasional updates"
        ? "GROWTH"
        : "LAUNCH";
  const item = getPackage(recommended);
  return (
    <div className="mb-8 border-y border-border py-6">
      <Button type="button" variant="outline" aria-expanded={open} onClick={() => setOpen(!open)}>
        Help me choose a package
      </Button>
      {open && (
        <div role="region" aria-label="Package guidance" className="mt-6 space-y-6">
          <p className="text-sm text-muted-foreground">
            Two simple questions. A useful starting point, not a commitment.
          </p>
          <fieldset>
            <legend className="font-semibold">What does your business need?</legend>
            <div className="mt-3 flex flex-col gap-2">
              {[
                "A business presence to explain what we do",
                "Custom functionality, a blog or a larger project",
              ].map((option) => (
                <Button
                  key={option}
                  type="button"
                  variant={goal === option ? "default" : "outline"}
                  aria-pressed={goal === option}
                  className="h-auto min-h-12 justify-start whitespace-normal text-left"
                  onClick={() => {
                    setGoal(option);
                    setUpdates("");
                  }}
                >
                  {option}
                </Button>
              ))}
            </div>
          </fieldset>
          {goal && goal !== "Custom functionality, a blog or a larger project" && (
            <fieldset>
              <legend className="font-semibold">How often will your content change?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {["Rarely", "Occasional updates"].map((option) => (
                  <Button
                    key={option}
                    type="button"
                    variant={updates === option ? "default" : "outline"}
                    aria-pressed={updates === option}
                    onClick={() => setUpdates(option)}
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </fieldset>
          )}
          {goal && (updates || recommended === "BESPOKE") && (
            <div role="status" className="border-l-2 border-brand bg-surface p-5">
              <p className="eyebrow text-brand">Your recommended starting point</p>
              <h3 className="mt-3 text-2xl font-bold">{recommended}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
              <p className="mt-3 font-semibold">
                {recommended === "BESPOKE" ? "Starting from " : ""}
                {ugx(item.price)}
              </p>
              <Button type="button" className="mt-4" onClick={() => onChoose(recommended)}>
                Use {recommended} <ArrowRight />
              </Button>
              <p className="mt-3 text-xs text-muted-foreground">
                You can still choose a different package. Domain and email choices come next.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function CustomerNextSteps() {
  return (
    <section aria-labelledby="next-steps-title" className="shell py-16 lg:py-24">
      <p className="eyebrow text-brand">From first choice to launch</p>
      <h2 id="next-steps-title" className="display mt-4 text-4xl sm:text-5xl">
        What happens <em>next?</em>
      </h2>
      <ol className="mt-8 grid gap-7 md:grid-cols-2">
        {projectJourney.map((item, index) => (
          <li key={item.title} className="border-t border-border pt-5">
            <p className="eyebrow text-brand">0{index + 1}</p>
            <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {item.detail}
            </p>
          </li>
        ))}
      </ol>
      <div className="mt-16 max-w-3xl">
        <p className="eyebrow text-brand">Before you enquire</p>
        <h2 className="display mt-4 text-4xl sm:text-5xl">
          Good questions. <em>Clear answers.</em>
        </h2>
        <Accordion type="single" collapsible className="mt-7">
          {commonQuestions.map((item, index) => (
            <AccordionItem value={String(index)} key={item.question}>
              <AccordionTrigger className="min-h-14 text-base">{item.question}</AccordionTrigger>
              <AccordionContent className="leading-relaxed text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
