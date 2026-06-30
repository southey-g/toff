import Link from "next/link";

export default function Home() {
  return (
    <>
      <main>
        <section id="hero" className="hero section-dark">
          <div className="hero-bg"></div>
          <div className="container hero-content fade-up">
            <h1>Entrepreneurship Redefined</h1>
            <div className="divider"></div>
            <p className="lead">
              We invest in ideas, people, and possibilities -
              <br className="lead-break" />
              creating lasting impact through innovation and purpose.
            </p>
            <div className="hero-ctas">
              <a href="#philosophy" className="btn-outline">
                Explore Our World
              </a>
              <a href="#ventures" className="btn-outline">
                Our Approach
              </a>
            </div>
          </div>
          <div className="hero-scroll" aria-hidden="true">
            <span></span>
          </div>
        </section>

        <section id="philosophy" className="section section-light philosophy-section">
          <div className="container split fade-up">
            <div className="split-left philosophy-image-wrap">
              <img
                src="/assets/home-philosophy.png"
                alt="Modern architecture in golden light representing entrepreneurial vision"
                className="philosophy-image"
              />
            </div>
            <div className="split-right philosophy-copy">
              <p className="eyebrow">Philosophy</p>
              <h2>Entrepreneurship is more than business.</h2>
              <p>It is vision, courage, creativity, and heart.</p>
              <p>
                At Toff, we build ventures that shape futures - and create impact
                that extends beyond profit.
              </p>
              <div className="divider gold philosophy-divider"></div>
            </div>
          </div>
        </section>

        <section id="ventures" className="section section-dark ventures-section">
          <div className="container ventures-container fade-up">
            <p className="eyebrow ventures-eyebrow">Ventures</p>
            <h2 className="ventures-title">Core Areas</h2>

            <div className="ventures-list">
              <article className="venture-row">
                <h3>
                  <Link href="/property-development">Property Development</Link>
                </h3>
                <p>
                  Strategic land and property ventures that shape communities and build lasting
                  value.
                </p>
              </article>
              <article className="venture-row">
                <h3>
                  <Link href="/angel-investment">Angel Investment</Link>
                </h3>
                <p>
                  Early-stage capital for visionary founders building the ventures of tomorrow.
                </p>
              </article>
              <article className="venture-row">
                <h3>
                  <Link href="/publishing">Publishing</Link>
                </h3>
                <p>
                  Amplifying stories and ideas that inspire, educate, and transform perspectives.
                </p>
              </article>
              <article className="venture-row">
                <h3>
                  <Link href="/workshops">Workshops</Link>
                </h3>
                <p>
                  Curated experiences that unlock potential and ignite entrepreneurial thinking.
                </p>
              </article>
              <article className="venture-row">
                <h3>
                  <Link href="/jewellery">Jewellery</Link>
                </h3>
                <p>
                  Artisan craftsmanship that celebrates beauty, heritage, and timeless design.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="feature" className="section-dark approach-section">
          <div className="approach-visual">
            <img
              src="/assets/home-approach.png"
              alt="Coastal hills at golden hour"
              className="approach-image"
            />
            <div className="approach-overlay"></div>
          </div>

          <div className="approach-feature">
            <div className="container center fade-up approach-content">
              <div className="approach-divider" aria-hidden="true"></div>
              <h2>
                Turning Potential
                <br />
                Into Prosperity
              </h2>
              <p className="approach-copy">
                Every venture begins with a spark of conviction. We nurture that spark into
                enduring enterprise - guided by purpose, shaped by discipline.
              </p>
            </div>
          </div>
        </section>

        <section className="visual-break" aria-hidden="true">
          <img
            src="/assets/home-visual-break.png"
            alt="Ocean coastline at golden hour"
            className="visual-break-image"
          />
          <div className="visual-break-overlay"></div>
        </section>

        <section id="purpose" className="section section-dark purpose-section">
          <div className="purpose-bg" aria-hidden="true">
            <img src="/assets/home-purpose.png" alt="" className="purpose-bg-image" />
          </div>
          <div className="container center fade-up purpose-content">
            <div className="purpose-line"></div>
            <p className="eyebrow purpose-eyebrow">Purpose</p>
            <h2 className="purpose-title">Purpose at the Heart</h2>
            <p className="lead purpose-lead">
              A portion of all profits supports vulnerable children and families.
              <br />
              Because prosperity means nothing if it isn&apos;t shared.
            </p>
            <div className="purpose-line"></div>
          </div>
        </section>

        <section id="contact" className="section section-dark contact">
          <div className="container center fade-up">
            <p className="eyebrow">Contact</p>
            <h2>Connect with Toff</h2>
            <div className="contact-grid">
              <div>
                <p className="label">Torbjorn Olausson</p>
                <a href="tel:+64212727272">+64 21 272 7272</a>
                <a href="mailto:toby@tofftrading.com">toby@tofftrading.com</a>
              </div>
              <div>
                <p className="label">Dr. Fabienne Olausson</p>
                <a href="tel:+64226551302">+64 22 655 1302</a>
                <a href="mailto:fabienne@tofftrading.com">fabienne@tofftrading.com</a>
              </div>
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
