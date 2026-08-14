import { useState } from "react";
import { getProfile } from "@/data/profile";
import { useLanguage } from "@/i18n/LanguageContext";

export function ProfilePhoto() {
  const { lang } = useLanguage();
  const profile = getProfile(lang);
  const [failed, setFailed] = useState(false);
  const initials = profile.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <div className="relative hover-lift">
      <div className="absolute -inset-3 -z-10 rounded-sm border border-ledger/25 dark:border-ledger-light/20" />
      <div className="relative aspect-[3/5] w-full overflow-hidden rounded-sm border border-ink/10 bg-ink/[0.03] dark:border-paper/10 dark:bg-paper/[0.04]">
        {!failed ? (
          <img
            src={profile.photo}
            alt={profile.name}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover grayscale-[15%] transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full border border-ledger/40 font-display text-2xl text-ledger dark:border-ledger-light/40 dark:text-ledger-light">
              {initials}
            </span>
            <p className="font-mono text-[11px] uppercase tracking-wide text-ink/40 dark:text-paper/40">
              Add photo at public{profile.photo}
            </p>
          </div>
        )}
      </div>
      <div className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-sm bg-ledger/10 dark:bg-ledger-light/10" />
    </div>
  );
}
