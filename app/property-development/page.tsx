import type { Metadata } from "next";
import Link from "next/link";
import { MokauBrochureGallery } from "@/components/MokauBrochureGallery";

export const metadata: Metadata = {
  title: "Mokau Coastal Estate | Toff",
  description:
    "A rare 18-hectare off-grid coastal lifestyle development on New Zealand's west coast — 44 sea view sections shaped by sustainability, nature, and lasting environmental stewardship.",
};

export default function PropertyDevelopmentPage() {
  return (
    <>
      <main>
        <section className="venture-page-hero section-dark">
          <div className="container fade-up">
            <Link href="/#ventures" className="venture-page-back">
              Core Areas
            </Link>
            <p className="eyebrow">Property Development</p>
            <h1>Mokau Coastal Estate</h1>
            <p className="venture-page-subtitle">44 Off-Grid Sea View Sections</p>
            <div className="divider"></div>
            <p className="lead narrow">
              Mokau Coastal Estate is a rare 18-hectare coastal lifestyle development located on
              New Zealand&apos;s beautiful west coast. The estate has been carefully designed
              around sustainability, nature, sea views, rolling green hills, spectacular sunsets,
              privacy, and authentic connection to the land.
            </p>
            <blockquote className="venture-page-quote">
              &ldquo;Very limited coastal land available.&rdquo;
            </blockquote>
          </div>
        </section>

        <section className="section section-light venture-page-content">
          <div className="container split fade-up">
            <div className="split-left philosophy-image-wrap">
              <img
                src="/assets/mokau/mokau-section-vision.png"
                alt="Rolling green hills meeting the sea at sunset — the vision for Mokau Coastal Estate"
                className="philosophy-image"
              />
            </div>
            <div className="split-right philosophy-copy">
              <p className="eyebrow dark">Vision</p>
              <h2>Where the rolling hills meet the sea.</h2>
              <p>
                The vision is to create a peaceful off-grid lifestyle environment that preserves
                the natural beauty and ecological significance of the area while offering limited
                coastal lifestyle ownership opportunities.
              </p>
              <ul className="venture-page-list">
                <li>
                  Create one of New Zealand&apos;s most beautiful off-grid coastal lifestyle
                  estates
                </li>
                <li>Celebrate sea views, sunsets, valley landscapes, and rolling hills</li>
                <li>Protect and enhance the surrounding natural environment</li>
                <li>Preserve the authenticity and beauty of the west coast landscape</li>
                <li>Provide a rare and limited lifestyle ownership opportunity</li>
              </ul>
              <div className="divider gold philosophy-divider"></div>
              <blockquote className="venture-page-quote dark">
                &ldquo;Where the rolling hills meet the sea, sunsets paint the sky, and nature is
                preserved for generations to come.&rdquo;
              </blockquote>
            </div>
          </div>
        </section>

        <section className="section section-dark venture-page-details">
          <div className="container venture-page-details-inner fade-up">
            <p className="eyebrow">Mission</p>
            <h2>A peaceful, nature-connected coastal community.</h2>
            <div className="venture-page-grid">
              <article>
                <h3>Nature-Connected Living</h3>
                <p>
                  Create a peaceful and nature-connected coastal lifestyle community rooted in
                  authentic connection to the land.
                </p>
              </article>
              <article>
                <h3>Land Preservation</h3>
                <p>
                  Preserve the natural beauty and contours of the land, protecting its character
                  for generations.
                </p>
              </article>
              <article>
                <h3>Sustainable Living</h3>
                <p>
                  Promote sustainability and environmentally respectful living throughout the
                  estate.
                </p>
              </article>
              <article>
                <h3>Long-Term Value</h3>
                <p>
                  Provide long-term lifestyle value for owners through thoughtful, enduring
                  development.
                </p>
              </article>
              <article>
                <h3>Environmental Protection</h3>
                <p>
                  Protect the environmental significance of the estate and its surrounding
                  ecosystems.
                </p>
              </article>
              <article>
                <h3>Authentic Connection</h3>
                <p>
                  Encourage genuine connection to nature — where off-grid freedom meets coastal
                  beauty.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-light venture-page-content">
          <div className="container split fade-up">
            <div className="split-left philosophy-copy">
              <p className="eyebrow dark">Landscape</p>
              <h2>Environmental harmony across 18 hectares.</h2>
              <p>
                Approximately 18 hectares of natural coastal landscape, with almost 60,000
                landscape plants proposed throughout the estate and a strong focus on
                sustainability and environmental harmony.
              </p>
              <ul className="venture-page-list">
                <li>Preservation of the natural contour and flow of the land</li>
                <li>A small natural spring flowing through the property</li>
                <li>A natural waterfall feature created by the spring water</li>
                <li>Rolling green hills and valley views</li>
                <li>Protection of the natural character of the landscape</li>
              </ul>
              <div className="divider gold philosophy-divider"></div>
            </div>
            <div className="split-right philosophy-image-wrap">
              <img
                src="/assets/mokau/mokau-section-landscape.png"
                alt="Native coastal valley with spring water and waterfall across 18 hectares"
                className="philosophy-image"
              />
            </div>
          </div>
        </section>

        <section className="section section-dark venture-page-details">
          <div className="container venture-page-details-inner fade-up">
            <p className="eyebrow">Stewardship</p>
            <h2>Protecting what makes this place extraordinary.</h2>
            <div className="venture-page-grid">
              <article>
                <h3>Significant Natural Area</h3>
                <p>
                  Part of the land has been acknowledged under Significant Natural Area protection,
                  recognising the ecological significance and beauty of the landscape.
                </p>
              </article>
              <article>
                <h3>Native Ecosystems</h3>
                <p>
                  Protection of native vegetation and ecosystems, with long-term environmental
                  sustainability at the core of every decision.
                </p>
              </article>
              <article>
                <h3>Natural Character</h3>
                <p>
                  Retention of the land&apos;s natural character, enhancing the estate&apos;s
                  uniqueness and enduring beauty.
                </p>
              </article>
              <article>
                <h3>Native Tainua Trees</h3>
                <p>
                  Preservation and enhancement of the native Tainua tree — highly unique and
                  threatened, growing only in and around the Mokau region.
                </p>
              </article>
              <article>
                <h3>Community Engagement</h3>
                <p>
                  Developers have engaged with local iwi representatives and communicated with the
                  Department of Conservation (DOC).
                </p>
              </article>
              <article>
                <h3>Long-Term Commitment</h3>
                <p>
                  Focus on preserving existing Tainua trees, supporting regeneration, and
                  protecting the surrounding ecosystem for future generations.
                </p>
              </article>
            </div>
            <blockquote className="venture-page-quote">
              &ldquo;Nature does not belong to us — we are simply entrusted to protect it for
              future generations.&rdquo;
            </blockquote>
          </div>
        </section>

        <section className="section section-dark venture-page-brochure">
          <div className="container venture-page-details-inner fade-up">
            <p className="eyebrow">Estate Overview</p>
            <h2>Discover Mokau Coastal Estate.</h2>
            <p className="venture-brochure-lead">
              Explore the vision, landscape, and lifestyle opportunities across 44 off-grid sea
              view sections.
            </p>
            <MokauBrochureGallery />
          </div>
        </section>

        <section className="section section-light venture-page-legal">
          <div className="container fade-up">
            <p className="eyebrow">Legal &amp; Compliance</p>
            <p className="venture-page-legal-copy">
              Subject to resource consent, subdivision approval, and title issue. Indicative plans
              only. Professional subdivision lawyer recommended. Professionally drafted Sale &amp;
              Purchase Agreements. Deposits held in solicitor trust account. Compliance with New
              Zealand property advertising laws.
            </p>
            <p className="venture-page-proposal">
              Proposal by Torbjorn and Dr. Fabienne Olausson
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container center">
          <img src="/assets/logo-seal.png" alt="Toff logo seal" className="footer-logo" />
          <p className="footer-title">TOFF</p>
          <p className="footer-tagline">Entrepreneurship Redefined</p>
          <p className="footer-copy">&copy; 2026</p>
        </div>
      </footer>
    </>
  );
}
