"use client";
/* eslint @next/next/no-img-element: "off" -- remote photos stay unoptimized for static export and load lazily. */

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Cafe, MenuItem } from "@/lib/cafes";
import { categoryNames, copy as translations, localeNames, locales, localizedItem, taglines, type Locale } from "@/lib/i18n";

export default function MenuExperience({ cafe }: { cafe: Cafe }) {
  const [wifiOpen, setWifiOpen] = useState(false);
  const [table, setTable] = useState("");
  const [copied, setCopied] = useState("");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [locale, setLocale] = useState<Locale>("en");
  const text = translations[locale];

  useEffect(() => {
    setTable(new URLSearchParams(window.location.search).get("table") ?? "");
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

  async function copy(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      window.setTimeout(() => setCopied(""), 1600);
    } catch {
      setCopied("Copy unavailable");
    }
  }

  return <main className="page-shell" dir={locale === "ar" || locale === "darija" ? "rtl" : "ltr"} style={{ "--accent": cafe.accentColor } as React.CSSProperties}>
    <header className="topbar"><Link className="brand" href={`/menu/${cafe.slug}`}><span className="brand-mark">{cafe.logo}</span><span>{cafe.name}</span></Link><div className="top-tools">{table && <span className="table-pill">{text.table} {table}</span>}<label className="language-label"><span className="sr-only">{text.label}</span><select className="language-select" value={locale} onChange={(event) => changeLocale(event.target.value as Locale)}>{locales.map((option) => <option key={option} value={option}>{localeNames[option]}</option>)}</select></label></div></header>
    <section className="hero"><div><p className="eyebrow">{locale === "en" ? "A NEIGHBORHOOD TABLE" : text.reviewEyebrow}</p><h1>{taglines[locale].split(",")[0]},<br/><em>{taglines[locale].split(",").slice(1).join(",").trim() || cafe.tagline}</em></h1><p className="tagline">{text.menuIntro.split("\n")[0]}</p></div><div className="action-row"><button className="action-button" onClick={() => setWifiOpen(true)}><span className="action-icon">◉</span> {text.wifi}</button><a className="action-button" href={cafe.instagramUrl} target="_blank" rel="noreferrer"><span className="action-icon">◎</span> {text.instagram}</a><Link className="action-button" href={`/menu/${cafe.slug}/review?lang=${locale}`}><span className="action-icon">♡</span> {text.review}</Link></div></section>
    <section className="menu-heading"><div><p className="eyebrow">{text.menuEyebrow}</p><h2>{text.menuTitle} <em>{text.shared}</em></h2></div><p>{text.menuIntro.split("\n").map((line) => <span key={line}>{line}<br/></span>)}</p></section>
    <nav className="category-nav" aria-label="Menu categories">{cafe.categories.map((category, index) => <a key={category.name} href={`#category-${index}`}>{categoryNames[category.name]?.[locale] ?? category.name}</a>)}</nav>
    {cafe.categories.map((category, index) => <section className="category-section" id={`category-${index}`} key={category.name}><div className="category-title"><h2>{categoryNames[category.name]?.[locale] ?? category.name}</h2><span>{String(category.items.length).padStart(2, "0")} {text.items}</span></div><div className="menu-list menu-grid">{category.items.map((item) => { const translated = localizedItem(item, locale); return <button className="menu-card" key={item.name} onClick={() => setSelectedItem(item)} aria-label={`${text.viewDetails}: ${translated.name}`}><span className="menu-card-image"><img src={item.image} alt="" loading="lazy"/><span className="card-view">{text.viewDetails} ↗</span></span><span className="menu-card-copy"><span className="menu-card-title"><strong>{translated.name}</strong><span className="item-price">{item.price} DH</span></span>{item.badge && <span className="item-badge card-badge">{item.badge}</span>}<span className="menu-card-description">{translated.description}</span></span></button>; })}</div></section>)}
    <p className="menu-footer">{text.allergyNote}</p>
    <aside className="review-cta"><p>{text.reviewPrompt}</p><Link className="button button-dark" href={`/menu/${cafe.slug}/review?lang=${locale}`}>{text.leaveReview} <span aria-hidden="true">↗</span></Link></aside>
    <footer className="menu-footer">{text.goodCompany} · {cafe.name}</footer>
    {wifiOpen && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setWifiOpen(false); }}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="wifi-title"><div className="modal-top"><span className="eyebrow">{text.connected}</span><button className="close-button" onClick={() => setWifiOpen(false)} aria-label={text.close}>×</button></div><h2 id="wifi-title">{text.stay}</h2><div className="wifi-row"><div><small>{text.network}</small><strong>{cafe.wifi.network}</strong></div><button className="copy-button" onClick={() => copy(cafe.wifi.network, "Network copied")}>{copied === "Network copied" ? text.copied : text.copy}</button></div><div className="wifi-row"><div><small>{text.password}</small><strong>{cafe.wifi.password}</strong></div><button className="copy-button" onClick={() => copy(cafe.wifi.password, "Password copied")}>{copied === "Password copied" ? text.copied : text.copy}</button></div></section></div>}
    {selectedItem && (() => { const translated = localizedItem(selectedItem, locale); return <div className="modal-backdrop item-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedItem(null); }}><section className="modal item-modal" role="dialog" aria-modal="true" aria-labelledby="item-title"><button className="close-button item-close" onClick={() => setSelectedItem(null)} aria-label={text.close}>×</button><img className="item-modal-image" src={selectedItem.image} alt={translated.name}/><div className="item-modal-body"><p className="eyebrow">{text.fromMenu}</p><div className="item-modal-title"><h2 id="item-title">{translated.name}</h2><strong>{selectedItem.price} DH</strong></div>{selectedItem.badge && <span className="item-badge">{selectedItem.badge}</span>}<p className="item-modal-description">{translated.description}</p><div className="ingredients"><h3>{text.madeWith}</h3><ul>{translated.ingredients.map((ingredient) => <li key={ingredient}>{ingredient}</li>)}</ul></div><p className="allergy-disclaimer">{text.allergies}</p></div></section></div>; })()}
  </main>;
}
