"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Cafe } from "@/lib/cafes";
import { copy, localeNames, locales, type Locale } from "@/lib/i18n";
import ReviewForm from "@/components/ReviewForm";

export default function ReviewExperience({ cafe }: { cafe: Cafe }) {
  const [locale, setLocale] = useState<Locale>("en");
  const text = copy[locale];
  useEffect(() => {
    const selectedLocale = new URLSearchParams(window.location.search).get("lang");
    if (selectedLocale && locales.includes(selectedLocale as Locale)) setLocale(selectedLocale as Locale);
  }, []);
  function changeLocale(nextLocale: Locale) {
    setLocale(nextLocale);
    const url = new URL(window.location.href);
    if (nextLocale === "en") url.searchParams.delete("lang");
    else url.searchParams.set("lang", nextLocale);
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  }
  return <main className="review-page" dir={locale === "ar" || locale === "darija" ? "rtl" : "ltr"} style={{ "--accent": cafe.accentColor } as React.CSSProperties}>
    <div className="review-top"><Link className="back-link" href={`/menu/${cafe.slug}${locale === "en" ? "" : `?lang=${locale}`}`}>← {text.back}</Link><select className="language-select" aria-label={text.label} value={locale} onChange={(event) => changeLocale(event.target.value as Locale)}>{locales.map((option) => <option key={option} value={option}>{localeNames[option]}</option>)}</select></div>
    <div className="review-card"><div className="review-mark">{cafe.logo}</div><p className="eyebrow">{text.reviewEyebrow} {cafe.name.toUpperCase()}</p><h1>{text.howVisit}<br/><em>{text.visit}</em></h1><p className="review-intro">{text.reviewIntro}</p><ReviewForm cafe={cafe} locale={locale}/></div>
  </main>;
}
