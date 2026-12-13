import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { Footer } from "@/components/studio/Footer";
import { Nav } from "@/components/studio/Nav";
import { Logo } from "@/components/studio/ui";
import { cityAssets, cityProject } from "@/content/doom-studio";
import { contactLinks, navItems, site } from "@/lib/content";
import { SITE_NAME, SITE_ORIGIN } from "@/lib/site";
import {
  CityCover,
  DrawingComparison,
  Pictograms,
  TimeOfDay,
} from "./CityControls";
import story from "./story.json";
import "./city.css";

const { chapters, filmDescription } = story;
const { browserTitle, description, href, cover, coverAlt } = cityProject;
const url = new URL(href, SITE_ORIGIN).href;
const shareImage = {
  url: new URL(cover, SITE_ORIGIN).href,
  width: 1200,
  height: 630,
  alt: coverAlt,
};

export const metadata: Metadata = {
  title: { absolute: browserTitle },
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "article",
    title: browserTitle,
    description,
    siteName: SITE_NAME,
    url,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    site: "@thedoomstudio",
    title: browserTitle,
    description,
    images: [shareImage],
  },
};

export const viewport: Viewport = { themeColor: "#FF5A1F" };

const article = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: cityProject.title,
  description,
  url,
  image: shareImage.url,
  author: {
    "@type": "Organization",
    "@id": `${SITE_ORIGIN}/#organization`,
    name: SITE_NAME,
  },
  isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
};

function Chapter({
  name,
  className,
  children,
}: {
  name: keyof typeof chapters;
  className?: string;
  children: ReactNode;
}) {
  const { number, label, headline, paragraphs } = chapters[name];
  const id = `dc-${name}`;
  return (
    <section id={id} className={className} aria-labelledby={`${id}-title`}>
      <div className="dc-copy">
        <div>
          <p className="dc-label">
            <span>{number}</span> {label}
          </p>
          <h2 id={`${id}-title`}>
            {headline.map((line, i) => (
              <Fragment key={line}>
                {i > 0 && <br />}
                {line}
              </Fragment>
            ))}
          </h2>
        </div>
        <div className="dc-prose">
          {paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
      {children}
    </section>
  );
}

const palette = [
  {
    name: "Bone",
    hex: "#F4F2EE",
    sign: "sunset",
    sample: ["First", "light"],
    face: "Inter Tight",
    time: "06:12",
  },
  {
    name: "Doom Orange",
    hex: "#FF5A1F",
    sign: "transit",
    sample: ["Rush", "hour"],
    face: "Inter",
    time: "18:36",
  },
  {
    name: "Ink",
    hex: "#0B0B0C",
    sign: "lunar",
    sample: ["Last", "train"],
    face: "Geist Mono",
    time: "23:58",
  },
];

const covers = [
  ["high-rise", "High rise. Office towers around the sun."],
  ["on-air", "On air. Rooftop satellite dishes."],
  ["in-transit", "In transit. A train crossing the city."],
];

function CityPicture({
  scene,
  alt,
}: {
  scene: "website" | "night";
  alt: string;
}) {
  return (
    <picture>
      <source
        media="(max-width: 680px)"
        srcSet={`${cityAssets}/${scene}-mobile.webp`}
        width={1440}
        height={1800}
      />
      <Image
        src={`${cityAssets}/${scene}.webp`}
        width={2400}
        height={1500}
        alt={alt}
        unoptimized
      />
    </picture>
  );
}

export default function DoomStudioCaseStudy() {
  // Give the router a single scroll target so it doesn't scroll the footer into view.
  return (
    <div>
      <a href="#dc-what" className="skip-link">
        Skip to case study
      </a>
      <main>
        <article className="ds-city" id="dc-top" aria-labelledby="dc-title">
          <CityCover>
            <Nav
              items={navItems}
              cta={site.nav.cta}
              contactLinks={contactLinks}
              innerPage
            >
              <nav className="dc-chapters" aria-label="Case study">
                <a href="#dc-what">Overview</a>
                <a href="#dc-how">Process</a>
                <a href="#dc-use">Applications</a>
              </nav>
              <a className="dc-filmlink" href="#dc-film">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                >
                  <path d="M3 1.6 14 8 3 14.4Z" fill="currentColor" />
                </svg>
                Studio film <span>00:16</span>
              </a>
            </Nav>
            <h1 id="dc-title">
              A city built
              <br />
              in code.
            </h1>
          </CityCover>

          <Chapter name="what">
            <dl className="dc-specs">
              <div>
                <dt>Project</dt>
                <dd>{cityProject.type}</dd>
              </div>
              <div>
                <dt>Scope</dt>
                <dd>{cityProject.scope}</dd>
              </div>
              <div>
                <dt>Formats</dt>
                <dd>Web, social and film</dd>
              </div>
            </dl>
            <div className="dc-diptych">
              <figure>
                <Image
                  src={`${cityAssets}/rooftop.webp`}
                  width={1440}
                  height={1800}
                  unoptimized
                  alt="A black satellite dish in silhouette on a rooftop against a white sun."
                />
              </figure>
              <figure>
                <Image
                  src={`${cityAssets}/train.webp`}
                  width={1440}
                  height={1800}
                  unoptimized
                  alt="A commuter train crosses the viaduct, framed by the same sun in orange."
                />
              </figure>
            </div>
          </Chapter>

          <Chapter name="why" className="dc-shift">
            <TimeOfDay />
          </Chapter>
          <Chapter name="how" className="dc-drawing">
            <DrawingComparison />
          </Chapter>

          <Chapter name="colour">
            <div className="dc-palette">
              {palette.map(({ name, hex, sign, sample, face, time }, i) => (
                <div className={`dc-ink-${i}`} key={name}>
                  <div className="dc-rule">
                    <span>{name}</span>
                    <span>{hex}</span>
                  </div>
                  <Image
                    alt=""
                    width={100}
                    height={100}
                    src={`${cityAssets}/symbols/${sign}.svg`}
                    unoptimized
                  />
                  <p>
                    {sample[0]} <br />
                    {sample[1]}
                  </p>
                  <div className="dc-rule">
                    <span>{face}</span>
                    <span>{time}</span>
                  </div>
                </div>
              ))}
            </div>
          </Chapter>

          <Chapter name="lights" className="dc-black">
            <div className="dc-diptych dc-signal">
              <Image
                className="dc-led"
                src={`${cityAssets}/mark-detail.webp`}
                width={2400}
                height={1500}
                unoptimized
                alt="Detail of the amber dot-matrix studio mark."
              />
              <Pictograms />
            </div>
          </Chapter>

          <Chapter name="film" className="dc-black">
            <figure className="dc-cinema">
              <video
                width="1440"
                height="810"
                controls
                playsInline
                preload="none"
                poster={`${cityAssets}/film-poster.webp`}
                aria-label="Doom Studio identity film, 16 seconds"
              >
                <source
                  src={`${cityAssets}/studio-film.mp4`}
                  type="video/mp4"
                />
                <track
                  kind="captions"
                  src={`${cityAssets}/studio-film.vtt`}
                  label="English"
                  srcLang="en"
                />
                Doom Studio · A city built in code.
              </video>
              <figcaption>
                <details>
                  <summary>Film description and sound</summary>
                  <p>{filmDescription}</p>
                </details>
                <span>00:16</span>
              </figcaption>
            </figure>
          </Chapter>

          <Chapter name="use">
            <figure className="dc-screens">
              <CityPicture
                scene="website"
                alt="Homepage concept with a daylight skyline on desktop and an orange sun at night on mobile."
              />
            </figure>
            <figure className="dc-series">
              <figcaption className="dc-rule">
                <span>City Studies</span>
                <span>Social series &nbsp; / &nbsp; 4:5</span>
              </figcaption>
              <div>
                {covers.map(([scene, alt]) => (
                  <Image
                    key={scene}
                    width={1080}
                    height={1350}
                    src={`${cityAssets}/${scene}-cover.webp`}
                    alt={alt}
                    unoptimized
                  />
                ))}
              </div>
            </figure>
          </Chapter>

          <footer className="dc-bottom">
            <CityPicture scene="night" alt="" />
            <div className="dc-closer">
              <Logo width={507} tone="white" />
              <p>Design and engineering for AI startups.</p>
              <Link href="/">
                Visit Doom Studio <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <a className="dc-toplink" href="#dc-top">
              Back to top ↑
            </a>
          </footer>
        </article>
      </main>
      <Footer innerPage />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(article).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
