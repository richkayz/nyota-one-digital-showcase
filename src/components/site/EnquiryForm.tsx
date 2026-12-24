import { canTrack } from "@/lib/consent";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, CircleAlert, CircleCheck, Loader2 } from "lucide-react";
import { useId, useState, type FormEvent, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contact } from "@/config/site";
import { submitEnquiry } from "@/lib/enquiries.functions";
import {
  emptyEnquiry,
  enquirySchema,
  serviceOptions,
  type EnquiryInput,
} from "@/lib/enquiry-schema";
import { cn } from "@/lib/utils";

type Field = keyof EnquiryInput;
type Errors = Partial<Record<Field, string>>;

const fieldClass =
  "h-13 rounded-xl border-input bg-background px-4 text-base shadow-none focus-visible:ring-2 md:text-base";

function FieldShell({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error: string | undefined;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="flex items-baseline justify-between gap-3 text-sm font-semibold"
      >
        {label}
        {optional && <span className="text-xs font-normal text-muted-foreground">Optional</span>}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

/** Project enquiry form. Shows success only after the enquiry has been saved. */
export function EnquiryForm({
  initialDescription = "",
  initialService = "",
}: {
  initialDescription?: string;
  initialService?: string;
}) {
  const uid = useId();
  const [values, setValues] = useState<EnquiryInput>({
    ...emptyEnquiry,
    description: initialDescription,
    service: (serviceOptions as readonly string[]).includes(initialService) ? initialService : "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const submit = useServerFn(submitEnquiry);

  const mutation = useMutation({
    mutationFn: (data: EnquiryInput) => submit({ data }),
    onSuccess: (result) => {
      if (result.ok) {
        void canTrack("analytics").then((allowed) => {
          if (allowed) window.__lovableEvents?.track?.("project.enquiry_submitted");
        });
        setSent(true);
        setValues(emptyEnquiry);
      }
    },
  });
  const failed = mutation.isError || (mutation.isSuccess && !mutation.data.ok);

  const set = (field: Field, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors(({ [field]: _removed, ...rest }) => rest);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mutation.isPending) return;
    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as Field | undefined;
        if (field && !next[field]) next[field] = issue.message;
      }
      setErrors(next);
      mutation.reset();
      const first = (Object.keys(emptyEnquiry) as Field[]).find((field) => next[field]);
      if (first) document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    setErrors({});
    mutation.mutate(parsed.data);
  };

  if (sent) {
    return (
      <div role="status" className="rounded-3xl border border-brand bg-background p-8 sm:p-12">
        <CircleCheck className="size-10 text-brand" aria-hidden="true" />
        <h2 className="display mt-6 text-4xl">Thank you. Your enquiry has been sent.</h2>
        <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
          We've received your project details and will reply to the email address you gave us.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-8 h-12 px-5"
          onClick={() => {
            setSent(false);
            mutation.reset();
          }}
        >
          Send another enquiry
        </Button>
      </div>
    );
  }

  const input = (
    field: Exclude<Field, "service" | "description" | "website">,
    label: string,
    props: { type?: string; autoComplete?: string; placeholder?: string; optional?: boolean },
  ) => {
    const id = `${uid}-${field}`;
    const { optional, ...rest } = props;
    return (
      <FieldShell id={id} label={label} error={errors[field]} {...(optional ? { optional } : {})}>
        <Input
          id={id}
          name={field}
          value={values[field]}
          onChange={(event) => set(field, event.target.value)}
          aria-invalid={errors[field] ? true : undefined}
          aria-describedby={errors[field] ? `${id}-error` : undefined}
          className={cn(fieldClass, errors[field] && "border-destructive")}
          {...rest}
        />
      </FieldShell>
    );
  };

  const errorCount = Object.keys(errors).length;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-7" aria-label="Project enquiry">
      {initialDescription && (
        <div className="border-l-2 border-brand bg-surface p-5 text-sm">
          <p className="font-semibold">Your quotation is attached below.</p>
          <p className="mt-2 text-muted-foreground">
            Add your contact details. You don’t need to explain your selections again.
          </p>
        </div>
      )}
      <div className="grid gap-7 sm:grid-cols-2">
        {input("fullName", "Full name", { autoComplete: "name" })}
        {input("organisation", "Business or organisation", {
          autoComplete: "organization",
          optional: true,
        })}
        {input("email", "Email address", { type: "email", autoComplete: "email" })}
        {input("whatsapp", "WhatsApp number", {
          type: "tel",
          autoComplete: "tel",
          placeholder: "+256 700 000000",
          optional: true,
        })}
        {input("country", "Country", { autoComplete: "country-name" })}
        {input("budget", "Estimated budget", {
          placeholder: "For example UGX 2,000,000",
          optional: true,
        })}
      </div>

      <fieldset>
        <legend className="text-sm font-semibold">Service required</legend>
        <div
          role="radiogroup"
          aria-label="Service required"
          aria-describedby={errors.service ? `${uid}-service-error` : undefined}
          className="mt-3 flex flex-wrap gap-2"
        >
          {serviceOptions.map((option, index) => {
            const selected = values.service === option;
            return (
              <button
                key={option}
                type="button"
                role="radio"
                id={index === 0 ? `${uid}-service` : undefined}
                aria-checked={selected}
                onClick={() => set("service", option)}
                className={cn(
                  "min-h-12 cursor-pointer rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-hidden",
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-input bg-background hover:border-foreground",
                )}
              >
                {option}
              </button>
            );
          })}
        </div>
        {errors.service && (
          <p id={`${uid}-service-error`} className="mt-2 text-sm font-medium text-destructive">
            {errors.service}
          </p>
        )}
      </fieldset>

      <FieldShell id={`${uid}-description`} label="Project description" error={errors.description}>
        <Textarea
          id={`${uid}-description`}
          name="description"
          rows={6}
          value={values.description}
          onChange={(event) => set("description", event.target.value)}
          placeholder="What are you building, who is it for and when do you need it?"
          aria-invalid={errors.description ? true : undefined}
          aria-describedby={errors.description ? `${uid}-description-error` : undefined}
          className={cn(
            fieldClass,
            "h-auto min-h-40 rounded-2xl py-3",
            errors.description && "border-destructive",
          )}
        />
      </FieldShell>

      {/* Hidden from people; bots tend to fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          Website
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) => set("website", event.target.value)}
          />
        </label>
      </div>

      {errorCount > 0 && (
        <p role="alert" className="flex items-start gap-3 text-sm font-medium text-destructive">
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          Please check the highlighted {errorCount === 1 ? "field" : "fields"} and try again.
        </p>
      )}
      {failed && (
        <p
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-destructive p-4 text-sm font-medium text-destructive"
        >
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>
            We couldn't send your enquiry. Please try again, or email us at{" "}
            <a href={`mailto:${contact.email}`} className="underline">
              {contact.email}
            </a>
            .
          </span>
        </p>
      )}

      <Button
        type="submit"
        size="xl"
        disabled={mutation.isPending}
        className="w-full max-[380px]:px-5 max-[380px]:text-sm sm:w-auto"
      >
        {mutation.isPending ? (
          <>
            <Loader2 className="animate-spin" aria-hidden="true" />
            Sending your enquiry…
          </>
        ) : (
          <>
            Submit Project Enquiry
            <ArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-1" />
          </>
        )}
      </Button>
    </form>
  );
}
