"use client";

import Image from "next/image";
import { SITE } from "@/lib/site";

export default function Background() {
  return (
    <section id="background" className="section-shell section-space">
      <div className="background-block">
        <div>
          <p className="eyebrow">04 / Academic &amp; teaching background</p>
          <h2 className="display">
            A foundation in chemistry.
            <br />
            <em>A practice of sharing it.</em>
          </h2>
          <p>
            Research builds on undergraduate materials projects and classroom
            experience teaching chemistry and science.
          </p>
          <figure className="milestone-figure">
            <a
              href="/images/certificate-presentation.jpg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open the full certificate presentation photograph (new tab)"
            >
              <picture>
                <source
                  srcSet="/images/optimized/certificate-presentation.avif"
                  type="image/avif"
                />
                <source
                  srcSet="/images/optimized/certificate-presentation.webp"
                  type="image/webp"
                />
                <Image
                  src="/images/certificate-presentation.jpg"
                  alt="Muhammad Kamran Ashraf receiving a certificate of participation from a faculty member, with a second faculty member standing beside them"
                  width={2560}
                  height={2197}
                  sizes="(max-width: 760px) 90vw, 36vw"
                  className="milestone-image"
                />
              </picture>
            </a>
            <figcaption>
              <span className="eyebrow">Milestone</span>
              Certificate of participation, LaTeX training workshop on writing
              research papers and theses. PASTIC.
            </figcaption>
          </figure>
        </div>
        <ol className="timeline">
          {SITE.path.map((item) => (
            <li key={item.title}>
              <span className="timeline-years">{item.years}</span>
              <div>
                <h4>{item.title}</h4>
                <p>{item.where}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="document-callout">
        <div>
          <p className="eyebrow">Supporting documents</p>
          <h3>Academic records &amp; research enquiries</h3>
          <p>
            Transcripts, degree records, teaching letters, and further research
            details can be requested for admissions, employment, or
            collaboration. Requests are reviewed individually.
          </p>
        </div>
        <button
          className="btn btn-ghost"
          onClick={() =>
            window.dispatchEvent(
              new CustomEvent("request-documents", { detail: "cv-extended" }),
            )
          }
        >
          Request documents <span aria-hidden="true">↗</span>
        </button>
      </div>
    </section>
  );
}
