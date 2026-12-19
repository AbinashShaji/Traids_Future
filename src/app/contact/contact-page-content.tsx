/**
 * FILE: src/app/contact/contact-page-content.tsx
 *
 * Contact and consultation booking page with clean line borders and plain-English copy.
 * - Removed pill badges and bracket tags.
 * - Clean hairline dividers and high-contrast light layout.
 * - Simple, accessible language for business owners.
 */
"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, Phone, Clock, Calendar, Check, ArrowRight } from "lucide-react";
import { GlobalLayout } from "../../components/global-layout";
import { Container } from "../../components/container";
import { FormInput } from "../../components/form-input";
import { FormTextarea } from "../../components/form-textarea";
import { Button } from "../../components/button";
import { FAQItem } from "../../components/faq-item";
import { Reveal } from "../../components/reveal";
import { WordReveal } from "../../components/word-reveal";
import { toast } from "sonner";
import { settings } from "../../mock/settings";
import { type FAQ } from "@/mock/faq";

export const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  phone: z.string().min(6, { message: "Please enter a valid phone number." }),
  email: z.union([z.string().email({ message: "Please enter a valid email address." }), z.literal("")]).optional(),
  businessName: z.string().optional(),
  message: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

interface ContactPageContentProps {
  faqs: FAQ[];
}

export function ContactPageContent({ faqs }: ContactPageContentProps) {
  const searchParams = useSearchParams();
  const interest = searchParams.get("interest");
  const [activeFaq, setActiveFaq] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      businessName: "",
      message: interest ? `Interested in: ${interest}. ` : "",
    },
  });

  React.useEffect(() => {
    if (interest) {
      setValue("message", `Interested in solution: ${interest}. `);
    }
  }, [interest, setValue]);

  const onSubmit = async (data: ContactFormValues) => {
    const subject = encodeURIComponent(`Consultation Enquiry: ${data.name}${data.businessName ? ` (${data.businessName})` : ""}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\n` +
      `Phone: ${data.phone}\n` +
      `Email: ${data.email || "Not provided"}\n` +
      `Business: ${data.businessName || "Not provided"}\n` +
      `Message: ${data.message || "Consultation enquiry"}\n`
    );
    if (typeof window !== "undefined") {
      const mailtoLink = document.createElement("a");
      mailtoLink.href = `mailto:${settings.email}?subject=${subject}&body=${body}`;
      mailtoLink.click();
    }
    toast.info("Opening your email client to send your message directly to our team.", {
      duration: 6000,
    });
  };

  const toggleFaq = (id: string) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  return (
    <GlobalLayout>
      {/* 1. CONSULTATION BOOKING HERO & FORM */}
      <section className="pt-8 sm:pt-12 md:pt-16 lg:pt-20 pb-16 sm:pb-20 md:pb-24 lg:pb-28 border-b border-white/[0.08] bg-[#000000] text-white relative overflow-hidden">
        {/* Subtle Electric-Blue Ambient Radial Lighting */}
        <div
          className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] md:w-[820px] h-[500px] sm:h-[700px] md:h-[820px] bg-[radial-gradient(circle,rgba(6,75,255,0.16)_0%,rgba(0,183,255,0.05)_45%,transparent_72%)] rounded-full blur-[90px] z-0 pointer-events-none"
          aria-hidden="true"
        />

        <Container className="relative z-10 px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Context & Direct Channels (5 cols) */}
            <Reveal variant="slideLeft" className="lg:col-span-5 flex flex-col gap-8">
              <div className="flex flex-col gap-3">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#00B7FF]">
                  Consultation &amp; Inquiries
                </p>
                <h1 className="text-[2.25rem] min-[380px]:text-[2.75rem] min-[440px]:text-[3.25rem] sm:text-5xl md:text-6xl lg:text-[3.75rem] xl:text-[4.25rem] font-bold tracking-tighter text-white leading-[1.02]">
                  <WordReveal as="span" text="Let's talk " delayOffset={0} className="block sm:inline" />
                  <WordReveal as="span" text="about what's " delayOffset={160} className="block sm:inline text-[#D4D4D8]" />
                  <WordReveal as="span" text="next." delayOffset={400} className="block sm:inline text-[#1677FF]" />
                </h1>
                <p className="text-[#D4D4D8] text-sm sm:text-base md:text-lg leading-relaxed mt-2 font-normal">
                  Tell us about your business, what you want to improve and what you&apos;re planning. We&apos;ll help you explore the right next steps.
                </p>
              </div>

              {/* Scope Checklist (Clean Lines) */}
              <div className="border-t border-b border-white/[0.1] py-6">
                <span className="text-xs text-[#00B7FF] uppercase tracking-wider block font-bold mb-4">
                  What we will explore together:
                </span>
                <ul className="space-y-3.5">
                  {[
                    "Understand your business, audience, and growth objectives.",
                    "Identify the right combination of marketing and digital services.",
                    "Provide a clear, transparent scope, timeline, and next steps.",
                  ].map((item, idx) => (
                    <li key={idx} className="text-sm text-[#D4D4D8] flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#064BFF]/20 border border-[#142B59] text-[#00B7FF] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span className="leading-snug font-medium text-white">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct Channels */}
              <div className="flex flex-col gap-4">
                <span className="text-xs text-[#a1a1aa] uppercase tracking-wider block font-semibold">
                  Or reach out directly:
                </span>
                <a
                  href={`mailto:${settings.email}`}
                  className="text-sm font-semibold text-white hover:text-[#00B7FF] transition-colors flex items-center gap-3 group"
                >
                  <div className="w-9 h-9 rounded-full bg-[#000000] border border-[#142B59]/80 flex items-center justify-center text-[#1677FF] group-hover:border-[#1677FF] group-hover:bg-[#064BFF]/15 group-hover:text-[#00B7FF] transition-colors">
                    <Mail className="w-4 h-4 stroke-[2]" />
                  </div>
                  <span>{settings.email}</span>
                </a>

                {settings.phone && (
                  <a
                    href={settings.phoneHref}
                    className="text-sm font-semibold text-white hover:text-[#00B7FF] transition-colors flex items-center gap-3 group"
                  >
                    <div className="w-9 h-9 rounded-full bg-[#000000] border border-[#142B59]/80 flex items-center justify-center text-[#1677FF] group-hover:border-[#1677FF] group-hover:bg-[#064BFF]/15 group-hover:text-[#00B7FF] transition-colors">
                      <Phone className="w-4 h-4 stroke-[2]" />
                    </div>
                    <span>{settings.phone}</span>
                  </a>
                )}

                <div className="flex items-center gap-3 text-xs text-[#a1a1aa] pt-1">
                  <Clock className="w-4 h-4 text-[#1677FF] shrink-0 stroke-[2]" />
                  <span>{settings.businessHours}</span>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Form (7 cols) */}
            <Reveal variant="slideRight" delay={1} className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-white/[0.1] lg:pl-12 pt-8 lg:pt-0">
              <div className="flex flex-col gap-2 mb-8">
                <div className="flex items-center gap-2.5">
                  <Calendar className="w-5 h-5 text-[#1677FF]" />
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                    Send us your details
                  </h2>
                </div>
                <p className="text-sm text-[#D4D4D8]">
                  We typically reply within one business day with clear, practical guidance.
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <FormInput
                  label="Full name"
                  type="text"
                  placeholder="Your Name"
                  error={errors.name?.message}
                  {...register("name")}
                />

                <FormInput
                  label="Phone or WhatsApp number"
                  type="text"
                  placeholder="+91 00000 00000"
                  error={errors.phone?.message}
                  {...register("phone")}
                />

                <FormInput
                  label="Email address (optional)"
                  type="email"
                  placeholder="name@company.com"
                  error={errors.email?.message}
                  {...register("email")}
                />

                <FormInput
                  label="Business / Brand name (optional)"
                  type="text"
                  placeholder="Your Business Name"
                  {...register("businessName")}
                />

                <FormTextarea
                  label="What can we help you with? (optional)"
                  placeholder="Tell us about your business, target audience, or what you want to achieve..."
                  {...register("message")}
                />

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full py-4"
                  >
                    <span>{isSubmitting ? "Sending..." : "Send Message & Request Consultation"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                  <p className="text-xs text-[#a1a1aa] text-center pt-3">
                    By submitting this form, you agree that Triads Future may contact you about your enquiry. No spam, ever.
                  </p>
                </div>
              </form>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 2. FAQ SECTION */}
      <section id="faq" className="relative py-20 md:py-32 bg-[#000000] text-white scroll-mt-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-[8%] w-[460px] h-[260px] rounded-full bg-[radial-gradient(ellipse,rgba(6,75,255,0.08)_0%,transparent_72%)] blur-3xl z-0"
        />
        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal variant="slideLeft" className="lg:col-span-5 flex flex-col gap-4">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#00B7FF]">
                Common Questions
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
                Frequently Asked Questions
              </h2>
              <p className="text-[#D4D4D8] text-base leading-relaxed">
                Clear answers about our services, engagement process, timelines, deliverables, and reporting.
              </p>
            </Reveal>

            <Reveal variant="slideRight" delay={1} className="lg:col-span-7 space-y-4">
              {faqs.map((faq) => (
                <FAQItem
                  key={faq.id}
                  faq={faq}
                  isOpen={activeFaq === faq.id}
                  onToggle={() => toggleFaq(faq.id)}
                />
              ))}
            </Reveal>
          </div>
        </Container>
      </section>
    </GlobalLayout>
  );
}
