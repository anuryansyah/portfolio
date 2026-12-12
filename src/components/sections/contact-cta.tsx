"use client";

import * as React from "react";
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  MessageCircle,
} from "lucide-react";
import { GeometricConfetti } from "@/components/motion/geometric-confetti";
import {
  BlockWipeHeading,
  MechanicalStamp,
  PillStamp,
} from "@/components/motion/mechanical-reveal";
import { toast } from "@/components/ui/sonner";
import { PROFILE_DATA, type ProfileData } from "@/data/profile";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface ContactCtaProps {
  profile?: ProfileData;
}

export function ContactCta({ profile = PROFILE_DATA }: ContactCtaProps) {
  const { dict, t } = useLanguage();
  const [copied, setCopied] = React.useState(false);
  const [confettiBurst, setConfettiBurst] = React.useState(0);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = profile.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    setConfettiBurst((n) => n + 1);
    toast.success(dict.contact.copyToast, { duration: 2000 });
    window.setTimeout(() => setCopied(false), 2200);
  };

  const socialButtons = [
    {
      label: "GitHub",
      href: profile.githubUrl,
      icon: Github,
      style: "bg-brand-github text-white",
    },
    {
      label: "LinkedIn",
      href: profile.linkedinUrl,
      icon: Linkedin,
      style: "bg-brand-linkedin text-white",
    },
    {
      label: "WhatsApp",
      href: profile.whatsappUrl,
      icon: MessageCircle,
      style: "bg-brand-whatsapp text-black",
    },
    {
      label: dict.contact.downloadCv,
      href: profile.cvPdfUrl,
      icon: Download,
      style: "bg-primary text-primary-foreground",
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative flex w-full flex-col items-center overflow-clip bg-primary bg-pattern-hatch px-5 py-14 md:px-10 md:py-20 lg:px-16 lg:py-[104px]"
    >
      {/* Center CTA Card (Penutup Halaman — Tanpa Footer Terpisah) */}
      <MechanicalStamp className="relative z-10 flex w-full max-w-[1080px] flex-col items-center gap-5 border-2 border-border bg-card px-5 pb-6 pt-8 text-center shadow-brutal-xl md:px-10 md:py-12 lg:gap-7 lg:p-14 lg:shadow-brutal-2xl">
        {/* Corner Tag */}
        <PillStamp
          rotate={-2}
          className="absolute -top-[15px] left-4 border-2 border-border bg-secondary px-3 py-1 text-secondary-foreground shadow-brutal-pill lg:-top-5 lg:left-10 lg:px-4 lg:py-1.5 lg:shadow-brutal"
        >
          <span className="block font-mono text-[10px] font-black uppercase leading-none tracking-[0.14em] lg:text-xs">
            {dict.contact.pill}
          </span>
        </PillStamp>

        {/* Giant Heading & Lead */}
        <BlockWipeHeading>
          <h2
            id="contact-heading"
            className="max-w-[820px] font-sans text-3xl font-black leading-[1.06] tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[58px] lg:leading-[1.03]"
          >
            {t(profile.contactHeadline)}
          </h2>
        </BlockWipeHeading>
        <p className="max-w-[580px] font-sans text-sm font-medium leading-[1.55] text-muted-foreground sm:text-base lg:text-lg lg:leading-[1.6]">
          {t(profile.contactLead)}
        </p>

        {/* One-Click Copy Email Bar */}
        <div className="flex w-full max-w-[660px] flex-col items-center gap-2.5 border-2 border-border bg-background p-3 shadow-brutal sm:w-auto sm:flex-row sm:gap-4 sm:py-3 sm:pl-6 sm:pr-3 sm:shadow-brutal-lg">
          <span className="break-all font-sans text-[13px] font-black text-foreground sm:text-lg lg:text-[22px]">
            {profile.email}
          </span>

          <button
            type="button"
            onClick={handleCopyEmail}
            className={cn(
              "relative inline-flex w-full cursor-pointer items-center justify-center gap-2 border-2 border-border px-5 py-2.5 font-mono text-xs font-black uppercase tracking-[0.08em] shadow-brutal-pill transition-all active:translate-x-[3px] active:translate-y-[3px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:w-auto sm:py-3",
              copied
                ? "bg-success text-success-foreground"
                : "bg-secondary text-secondary-foreground hover:brightness-95"
            )}
          >
            <GeometricConfetti burstKey={confettiBurst} />
            {copied ? (
              <Check className="size-3.5 sm:size-4" strokeWidth={2.75} />
            ) : (
              <Copy className="size-3.5 sm:size-4" strokeWidth={2.5} />
            )}
            <span>{copied ? dict.contact.copied : dict.contact.copy}</span>
          </button>
        </div>

        {/* 4 Brand Social & CV Buttons */}
        <div className="grid w-full grid-cols-2 gap-2.5 pt-1 sm:flex sm:w-auto sm:flex-wrap sm:justify-center sm:gap-3.5 sm:pt-2">
          {socialButtons.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex items-center justify-center gap-2 border-2 border-border px-3 py-2.5 font-sans text-xs font-black uppercase tracking-[0.06em] shadow-brutal-pill transition-all hover:brightness-95 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-5 sm:py-3 sm:shadow-brutal",
                  item.style
                )}
              >
                <Icon className="size-3.5 shrink-0 sm:size-4" strokeWidth={2.5} />
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>
      </MechanicalStamp>
    </section>
  );
}
