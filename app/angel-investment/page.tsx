import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Angel Investment | Toff",
  description:
    "Toff Ventures supports visionary founders through workshops, mentorship, and Angel Investment — backing purpose-driven ventures across property, education, technology, and beyond.",
};

export default function AngelInvestmentPage() {
  return (
    <>
      <main>
        <section className="venture-page-hero section-dark">
          <div className="container fade-up">
            <Link href="/#ventures" className="venture-page-back">
              Core Areas
            </Link>
            <p className="eyebrow">Angel Investment</p>
            <h1>Toff Ventures</h1>
            <p className="venture-page-subtitle">Supporting Visionary Founders</p>
            <div className="divider"></div>
            <p className="lead narrow">
              At Toff Ventures, we believe entrepreneurship is one of the most powerful forces for
              innovation, growth, and meaningful change. We are passionate about supporting visionary
              individuals who have the courage to transform ideas into impactful businesses.
            </p>
          </div>
        </section>

        <section className="section section-light venture-page-content">
          <div className="container split fade-up">
            <div className="split-left philosophy-image-wrap">
              <img
                src="/assets/ventures/angel-development.png"
                alt="Entrepreneurs refining vision and business strategy through mentorship"
                className="philosophy-image"
              />
            </div>
            <div className="split-right philosophy-copy">
              <p className="eyebrow dark">Development</p>
              <h2>From vision to venture.</h2>
              <p>
                Through our innovative workshops, mentorship programs, and entrepreneurial
                development initiatives, we help aspiring founders refine their vision, strengthen
                their business strategies, and unlock their full potential.
              </p>
              <p>
                Entrepreneurs who demonstrate exceptional promise, innovation, and a strong business
                concept may have the opportunity to present their business plans to Toff Ventures
                for consideration as part of our Angel Investment network.
              </p>
              <div className="divider gold philosophy-divider"></div>
              <blockquote className="venture-page-quote dark">
                &ldquo;Whether you are at the early concept stage or preparing to scale an existing
                venture, Toff Ventures provides a platform designed to inspire innovation,
                leadership, and entrepreneurial excellence.&rdquo;
              </blockquote>
            </div>
          </div>
        </section>

        <section className="section section-dark venture-page-details">
          <div className="container venture-page-details-inner fade-up">
            <p className="eyebrow">What We Offer</p>
            <h2>A platform for entrepreneurial excellence.</h2>
            <div className="venture-page-grid">
              <article>
                <h3>Workshops &amp; Mentorship</h3>
                <p>
                  Entrepreneurial workshops and mentorship programs designed to refine vision and
                  strengthen business strategy.
                </p>
              </article>
              <article>
                <h3>Concept Development</h3>
                <p>
                  Hands-on support for business concept development, helping founders articulate and
                  validate their ideas.
                </p>
              </article>
              <article>
                <h3>Strategic Guidance</h3>
                <p>
                  Strategic guidance and networking opportunities that connect founders with the
                  people and resources they need.
                </p>
              </article>
              <article>
                <h3>Investor Pitch Opportunities</h3>
                <p>
                  Qualifying entrepreneurs may present their business plans to Toff Ventures for
                  Angel Investment consideration.
                </p>
              </article>
              <article>
                <h3>Angel Investment</h3>
                <p>
                  Potential Angel Investment consideration for ventures that demonstrate exceptional
                  promise, innovation, and a strong business concept.
                </p>
              </article>
              <article>
                <h3>Purpose-Driven Support</h3>
                <p>
                  Dedicated support for innovative and purpose-driven businesses creating long-term
                  value.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-light venture-page-content">
          <div className="container split fade-up">
            <div className="split-left philosophy-copy">
              <p className="eyebrow dark">Approach</p>
              <h2>Beyond financial investment.</h2>
              <p>
                Our approach extends beyond financial investment. We aim to support entrepreneurs
                through strategic guidance, business development insight, networking opportunities,
                and real-world entrepreneurial experience.
              </p>
              <p>
                We are particularly interested in ventures that are purpose-driven, scalable, and
                capable of creating long-term value across a range of industries.
              </p>
              <ul className="venture-page-list">
                <li>Property</li>
                <li>Education</li>
                <li>Technology</li>
                <li>Publishing</li>
                <li>Wellness &amp; Lifestyle</li>
                <li>Social Impact</li>
              </ul>
              <div className="divider gold philosophy-divider"></div>
            </div>
            <div className="split-right philosophy-image-wrap">
              <img
                src="/assets/ventures/angel-approach.png"
                alt="Coastal horizon at golden hour symbolizing growth and long-term possibility"
                className="philosophy-image"
              />
            </div>
          </div>
        </section>

        <section className="section section-dark venture-page-details">
          <div className="container venture-page-details-inner fade-up">
            <p className="eyebrow">Connect</p>
            <h2>Ready to take the next step?</h2>
            <p className="lead narrow">
              If you believe you have a unique business idea with strong growth potential, we invite
              you to connect with us and learn more about our entrepreneurial programs and investment
              opportunities.
            </p>
            <blockquote className="venture-page-quote">
              &ldquo;For further information, workshop participation, or Angel Investment
              enquiries, please contact us.&rdquo;
            </blockquote>
            <div className="venture-page-contact">
              <Link href="/#contact" className="btn-outline">
                Contact Toff Ventures
              </Link>
            </div>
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
