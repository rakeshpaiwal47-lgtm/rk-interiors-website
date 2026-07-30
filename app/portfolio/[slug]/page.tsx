import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";
import { Download, Eyebrow } from "@/components/sections";
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export default async function Project({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return notFound();
  return (
    <>
      <section className="page-hero">
        <Eyebrow>
          {p.type} · {p.location}
        </Eyebrow>
        <h1 className="display">{p.title}</h1>
        <p className="lead">{p.description}</p>
      </section>
      <section className="section" style={{ paddingTop: 45 }}>
        <Image
          src={p.image}
          alt={p.title}
          width={1800}
          height={1000}
          priority
          style={{
            width: "100%",
            height: "min(70vw,700px)",
            objectFit: "cover",
          }}
        />
        <div className="content-grid" style={{ marginTop: 55 }}>
          <div>
            <Eyebrow>Project notes</Eyebrow>
            <p className="lead">
              The project draws on a restrained palette of natural stone, warm
              timber and hand-finished plaster. It leaves room for the owners'
              art, collections and everyday changes.
            </p>
          </div>
          <div className="card">
            <h3>Details</h3>
            <p>
              Location — {p.location}
              <br />
              Completed — {p.year}
              <br />
              Scope — Interior architecture, furnishings &amp; styling
            </p>
            <Download type="portfolio" />
          </div>
        </div>
      </section>
      <section className="section band">
        <Eyebrow>See the transformation</Eyebrow>
        <h2 className="display">
          Before, and <em>beautifully after.</em>
        </h2>
        <Link
          href="/before-after"
          className="text-link"
          style={{ color: "#fff", marginTop: 30 }}
        >
          Explore the slider ↗
        </Link>
      </section>
    </>
  );
}
