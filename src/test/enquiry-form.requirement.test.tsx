import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { EnquiryForm } from "@/components/site/EnquiryForm";

const submit = vi.fn();

vi.mock("@/lib/enquiries.functions", () => ({ submitEnquiry: () => undefined }));
vi.mock("@tanstack/react-start", () => ({
  useServerFn: () => (input: unknown) => submit(input),
}));

function renderForm() {
  const client = new QueryClient({ defaultOptions: { mutations: { retry: false } } });
  render(
    <QueryClientProvider client={client}>
      <EnquiryForm />
    </QueryClientProvider>,
  );
}

function fillRequired() {
  fireEvent.change(screen.getByLabelText("Full name"), { target: { value: "Grace Achieng" } });
  fireEvent.change(screen.getByLabelText("Email address"), {
    target: { value: "grace@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Country"), { target: { value: "Uganda" } });
  fireEvent.click(screen.getByRole("radio", { name: "New website" }));
  fireEvent.change(screen.getByLabelText("Project description"), {
    target: { value: "We need a new website for our secondary school." },
  });
}

const send = () => fireEvent.click(screen.getByRole("button", { name: "Submit Project Enquiry" }));

describe("A visitor can send a project enquiry", () => {
  beforeEach(() => submit.mockReset());

  it("A visitor arriving with a quotation can submit it without retyping their selections", async () => {
    submit.mockResolvedValue({ ok: true });
    const client = new QueryClient();
    render(
      <QueryClientProvider client={client}>
        <EnquiryForm
          initialDescription="NyotaOne quotation: LAUNCH, Uganda domain, one-time total UGX 270,000."
          initialService="Website and business email"
        />
      </QueryClientProvider>,
    );
    fireEvent.change(screen.getByLabelText("Full name"), { target: { value: "Alex Morgan" } });
    fireEvent.change(screen.getByLabelText("Email address"), {
      target: { value: "alex@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Country"), { target: { value: "Uganda" } });
    send();
    expect(await screen.findByRole("status")).toHaveTextContent("Your enquiry has been sent");
    expect(submit).toHaveBeenCalledWith({
      data: expect.objectContaining({
        description: "NyotaOne quotation: LAUNCH, Uganda domain, one-time total UGX 270,000.",
        service: "Website and business email",
      }),
    });
  });

  it("A visitor who leaves the form empty is told what is missing and nothing is sent", () => {
    renderForm();
    send();

    expect(screen.getByText("Please enter your full name.")).toBeInTheDocument();
    expect(screen.getByText("Please enter your email address.")).toBeInTheDocument();
    expect(screen.getByText("Please choose the service you need.")).toBeInTheDocument();
    expect(submit).not.toHaveBeenCalled();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("A visitor with an invalid email address cannot send the enquiry", () => {
    renderForm();
    fillRequired();
    fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "grace@" } });
    send();

    expect(screen.getByText("Please enter a valid email address.")).toBeInTheDocument();
    expect(submit).not.toHaveBeenCalled();
  });

  it("A visitor who completes the form sees the thank-you message once the enquiry is saved", async () => {
    submit.mockResolvedValue({ ok: true });
    renderForm();
    fillRequired();
    send();

    expect(await screen.findByRole("status")).toHaveTextContent("Your enquiry has been sent");
    expect(submit).toHaveBeenCalledWith({
      data: expect.objectContaining({
        fullName: "Grace Achieng",
        email: "grace@example.com",
        country: "Uganda",
        service: "New website",
      }),
    });
  });

  it("A visitor whose enquiry could not be saved sees an error and no thank-you message", async () => {
    submit.mockResolvedValue({ ok: false });
    renderForm();
    fillRequired();
    send();

    await waitFor(() =>
      expect(screen.getByText(/We couldn't send your enquiry/)).toBeInTheDocument(),
    );
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
  it("A visitor's attached project brief and separate commercial terms are submitted unchanged", async () => {
    submit.mockResolvedValue({ ok: true });
    const description =
      "NyotaOne quotation\nPackage: LAUNCH\nOne-time project total: UGX 120,000\nWebsite package renewal (annual, separate): UGX 120,000 per year\nAdditional email charges (annual, separate): UGX 100,000 per year\nDeposit before work starts: UGX 60,000\nBalance before launch: UGX 60,000\nProject brief\nPreferred pages: Home, About, Contact\nContent: Partly ready\nLogo: Logo available\nPreferred launch date: 2027-03-01 (subject to agreement)";
    render(
      <QueryClientProvider client={new QueryClient()}>
        <EnquiryForm initialDescription={description} initialService="Website and business email" />
      </QueryClientProvider>,
    );
    fireEvent.change(screen.getByLabelText("Full name"), { target: { value: "Alex Morgan" } });
    fireEvent.change(screen.getByLabelText("Email address"), {
      target: { value: "alex@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Country"), { target: { value: "Uganda" } });
    send();
    expect(await screen.findByRole("status")).toHaveTextContent("Your enquiry has been sent");
    expect(submit).toHaveBeenCalledWith({ data: expect.objectContaining({ description }) });
  });
});
