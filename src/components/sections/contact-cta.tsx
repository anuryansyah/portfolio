"use client";

import * as React from "react";
import { Check, Copy, Send } from "lucide-react";
import { GeometricConfetti } from "@/components/motion/geometric-confetti";
import {
  BlockWipeHeading,
  MechanicalStamp,
  PillStamp,
} from "@/components/motion/mechanical-reveal";
import { ScrambleText } from "@/components/motion/scramble-text";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/sonner";
import { PROFILE_DATA, type ProfileData } from "@/data/profile";
import { getSocialLinks } from "@/lib/design-maps";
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

  const socialButtons = getSocialLinks(
    profile,
    t(profile.cvPdfUrl),
    dict.contact.downloadCv
  );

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
            <ScrambleText text={dict.contact.pill} />
          </span>
        </PillStamp>

        {/* Giant Heading & Lead */}
        <BlockWipeHeading>
          <h2
            id="contact-heading"
            className="max-w-[820px] font-sans text-3xl font-black leading-[1.06] tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[58px] lg:leading-[1.03]"
          >
            <ScrambleText text={t(profile.contactHeadline)} />
          </h2>
        </BlockWipeHeading>
        <p className="max-w-[580px] font-sans text-sm font-medium leading-[1.55] text-muted-foreground sm:text-base lg:text-lg lg:leading-[1.6]">
          {t(profile.contactLead)}
        </p>

        {/* Email Bar + Social Row — lebar disamakan (shared width wrapper) */}
        <div className="flex w-full flex-col items-stretch gap-5 sm:w-fit lg:gap-7">
          {/* One-Click Copy Email Bar */}
          <div className="flex w-full flex-col items-center gap-2.5 border-2 border-border bg-background p-3 shadow-brutal sm:flex-row sm:justify-between sm:gap-4 sm:py-3 sm:pl-6 sm:pr-3 sm:shadow-brutal-lg">
            <span className="break-all font-sans text-[13px] font-black text-foreground sm:text-lg lg:text-[22px]">
              {profile.email}
            </span>

            <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
              <Button
                asChild
                variant="default"
                size="icon"
                className="size-10 cursor-pointer shadow-brutal-pill hover:brightness-95 active:translate-x-[3px] active:translate-y-[3px] sm:size-12 [&_svg]:size-4 sm:[&_svg]:size-5"
              >
                <a
                  href={`mailto:${profile.email}`}
                  aria-label={`Email ${profile.email}`}
                  title={`Email ${profile.email}`}
                >
                  <Send strokeWidth={2.5} />
                </a>
              </Button>

              <Button
                type="button"
                variant={copied ? "success" : "secondary"}
                size="icon"
                onClick={handleCopyEmail}
                aria-label={copied ? dict.contact.copied : dict.contact.copy}
                title={copied ? dict.contact.copied : dict.contact.copy}
                className={cn(
                  "relative size-10 cursor-pointer shadow-brutal-pill active:translate-x-[3px] active:translate-y-[3px] sm:size-12 [&_svg]:size-4 sm:[&_svg]:size-5",
                  !copied && "hover:brightness-95"
                )}
              >
                <GeometricConfetti burstKey={confettiBurst} />
                {copied ? (
                  <Check strokeWidth={2.75} />
                ) : (
                  <Copy strokeWidth={2.5} />
                )}
              </Button>
            </div>
          </div>

          {/* 4 Brand Social & CV Buttons */}
          <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:gap-3.5">
            {socialButtons.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.label}
                  asChild
                  className={cn(
                    "h-auto px-3 py-2.5 font-sans text-xs font-black uppercase tracking-[0.06em] shadow-brutal-pill hover:brightness-95 active:translate-x-[3px] active:translate-y-[3px] sm:flex-1 sm:px-5 sm:py-3 sm:shadow-brutal [&_svg]:size-3.5 sm:[&_svg]:size-4",
                    item.style
                  )}
                >
                  <a
                    href={item.href}
                    download={item.download ? true : undefined}
                    target={item.download ? undefined : "_blank"}
                    rel={item.download ? undefined : "noopener noreferrer"}
                  >
                    <Icon strokeWidth={2.5} />
                    <span>{item.label}</span>
                  </a>
                </Button>
              );
            })}
          </div>
        </div>
      </MechanicalStamp>
    </section>
  );
}
