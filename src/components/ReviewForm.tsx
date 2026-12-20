"use client";

import { useState } from "react";
import type { Cafe } from "@/lib/cafes";
import { copy, type Locale } from "@/lib/i18n";

export default function ReviewForm({ cafe, locale }: { cafe: Cafe; locale: Locale }) {
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");
  const [table, setTable] = useState("");

  const text = copy[locale];
  if (rating >= 4) return <a className="button button-accent google-button" href={cafe.googleReviewUrl} target="_blank" rel="noreferrer">{text.continueGoogle} <span aria-hidden="true">↗</span></a>;

  function sendFeedback(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = `Private feedback for ${cafe.name} (${rating}/5 stars)${table ? ` — table ${table}` : ""}: ${message}`;
    window.location.href = `https://wa.me/${cafe.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }

  return <><div className="stars" role="radiogroup" aria-label={text.rateHint}>{[1, 2, 3, 4, 5].map((value) => <button key={value} type="button" role="radio" aria-checked={rating === value} aria-label={`${value} ★`} className={`star-button${value <= rating ? " selected" : ""}`} onClick={() => setRating(value)}>★</button>)}</div><p className="rating-hint" aria-live="polite">{rating ? text.labels[rating] : text.rateHint}</p>{rating > 0 && rating < 4 && <form className="feedback-form" onSubmit={sendFeedback}><label htmlFor="feedback">{text.feedbackLabel}</label><textarea id="feedback" required maxLength={1000} value={message} onChange={(event) => setMessage(event.target.value)} placeholder={text.feedbackPlaceholder}/><label htmlFor="table-number">{text.tableLabel} <span>{text.optional}</span></label><input id="table-number" inputMode="numeric" value={table} onChange={(event) => setTable(event.target.value)} placeholder="4"/><button className="button button-accent" type="submit">{text.sendFeedback} <span aria-hidden="true">↗</span></button></form>}</>;
}
