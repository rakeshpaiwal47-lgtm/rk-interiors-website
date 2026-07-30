import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowDownRight } from "lucide-react";
import {
  ProjectGrid,
  Eyebrow,
  ReviewStrip,
  Testimonials,
} from "@/components/sections";
import { services } from "@/lib/data";
export default function Home() {
  return (
    <>
      <section className="hero">
        <Image
          src="/images/rk-hero.png"
          alt="Warm contemporary RK-INTERIORS living room"
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-content">
          <Eyebrow>RK-INTERIORS · Ahmedabad, Gujarat</Eyebrow>
          <h1 className="display">
            RK-INTERIORS
            <br />
            <em>Luxury Living Spaces.</em>
          </h1>
          <p className="lead">
            We design modern homes with detailed space planning, premium 3D visualization, working drawings, and budget-friendly execution.
          </p>
          <div className="hero-buttons">
  <Link className="primary-btn" href="#work">
    View Our Portfolio
  </Link>

  <Link
    className="secondary-btn"
    href="https://wa.me/918529722409?text=Hi%20RK-INTERIORS,%20I%20want%20a%20free%20consultation."
    target="_blank"
  >
    Book Free Consultation
  </Link>
</div>
        </div>
      </section>
      <section id="work" className="section">
        <div className="split">
          <div>
            <Eyebrow>What we do</Eyebrow>
            <h2 className="display">
              Interiors with a sense
              <br />
              of <em>belonging.</em>
            </h2>
          </div>
          <div className="lead">
            We create layered, lasting environments where architecture,
            materials and everyday rituals meet.
            <br />
            <br />
            <Link className="text-link" href="/services">
              Our services <ArrowDownRight size={16} />
            </Link>
          </div>
        </div>
        <div className="service-list">
          {services.slice(0, 3).map(([n, t, d]) => (
            <article key={n}>
              <span>{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="band section">
        <Eyebrow>The RK way</Eyebrow>
        <h2 className="display">
          Good design starts
          <br />
          with <em>listening.</em>
        </h2>
        <p className="lead">
          Every detail has a reason to be there. We begin with how you move,
          gather, rest and work — then make the familiar feel extraordinary.
        </p>
        <Link href="/about" className="round-arrow">
          <ArrowDownRight />
        </Link>
      </section>
      <section className="section">
        <div className="split">
          <Eyebrow>Selected work</Eyebrow>
          <Link className="text-link" href="/portfolio">
            View all projects <ArrowDownRight size={16} />
          </Link>
        </div>
        <ProjectGrid limit={3} />
      </section>
      <Testimonials />
      <ReviewStrip />
    </>
  );
}
