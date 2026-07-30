"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, ChevronDown, Star } from "lucide-react";
import { useState } from "react";
import { faqs, projects, testimonials } from "@/lib/data";
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}
export function ProjectGrid({ limit = 4 }: { limit?: number }) {
  return (
    <div className="project-grid">
      {projects.slice(0, limit).map((p, i) => (
        <Link
          href={`/portfolio/${p.slug}`}
          className={`project project-${i}`}
          key={p.slug}
        >
          <div className="project-image">
            <Image
              src={p.image}
              alt={p.title}
              fill
              sizes="(max-width: 760px) 100vw, 55vw"
            />
            <span>{p.type}</span>
          </div>
          <div className="project-meta">
            <h3>{p.title}</h3>
            <p>
              {p.location} · {p.year}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
export function Testimonials() {
  const [active, setActive] = useState(0);
  return (
    <section className="testimonials section">
      <Eyebrow>Kind words</Eyebrow>
      <div className="quote">{testimonials[active][0]}</div>
      <p>{testimonials[active][1]}</p>
      <div className="dots">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={active === i ? "active" : ""}
            aria-label={`Testimonial ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
export function FAQ() {
  const [active, setActive] = useState<number | null>(0);
  return (
    <div className="faq">
      {faqs.map(([q, a], i) => (
        <article key={q}>
          <button onClick={() => setActive(active === i ? null : i)}>
            <span>{q}</span>
            <ChevronDown className={active === i ? "flip" : ""} />
          </button>
          {active === i && <p>{a}</p>}
        </article>
      ))}
    </div>
  );
}
export function ReviewStrip() {
  return (
    <section className="review-strip">
      <div>
        <span className="stars">★★★★★</span>
        <strong>4.9 / 5</strong>
        <p>Based on 46 Google reviews</p>
      </div>
      <a href="https://google.com" target="_blank">
        Read our reviews <ArrowRight size={16} />
      </a>
    </section>
  );
}
export function Download({ type }: { type: "portfolio" | "profile" }) {
  const label = type === "portfolio" ? "Portfolio" : "Company Profile";
  return (
    <a className="download" href={`/downloads/rk-${type}.pdf`} download>
      <ArrowDownRight size={18} />
      <span>
        Download {label}
        <small>PDF · 12 MB</small>
      </span>
    </a>
  );
}
