import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Jewellery | Toff Trading Trust",
  description:
    "Toff Jewellery offers a refined collection of bespoke luxury diamond jewellery, rare coloured diamonds, and custom-designed pieces crafted with exclusivity and timeless beauty.",
};

export default function JewelleryPage() {
  return (
    <>
      <main>
        <section className="venture-page-hero section-dark">
          <div className="container fade-up">
            <Link href="/#ventures" className="venture-page-back">
              Core Areas
            </Link>
            <p className="eyebrow">Jewellery</p>
            <h1>Toff Jewellery</h1>
            <p className="venture-page-subtitle">Exclusive. Authentic. Exquisite.</p>
            <div className="divider"></div>
            <p className="lead narrow">
              At Toff Jewellery, we offer a refined collection of bespoke jewellery pieces crafted
              to reflect elegance, individuality, and timeless beauty. Our collections are designed
              for clients who appreciate exclusivity, craftsmanship, and exceptional quality.
            </p>
          </div>
        </section>

        <section className="section section-light venture-page-content">
          <div className="container split fade-up">
            <div className="split-left philosophy-image-wrap">
              <img
                src="/assets/purpose-texture.png"
                alt="Textured surface representing refined craftsmanship and enduring beauty"
                className="philosophy-image"
              />
            </div>
            <div className="split-right philosophy-copy">
              <p className="eyebrow dark">Collections</p>
              <h2>Luxury diamonds and precious stones.</h2>
              <p>
                We specialise in luxury diamond jewellery, including rare coloured diamonds and
                carefully selected precious stones that embody sophistication and uniqueness. Each
                piece is chosen or created with attention to detail, artistry, and enduring value.
              </p>
              <p>
                Every piece is designed to celebrate individuality, beauty, and meaningful moments.
              </p>
              <div className="divider gold philosophy-divider"></div>
              <blockquote className="venture-page-quote dark">
                &ldquo;Our collections are designed for clients who appreciate exclusivity,
                craftsmanship, and exceptional quality.&rdquo;
              </blockquote>
            </div>
          </div>
        </section>

        <section className="section section-dark venture-page-details">
          <div className="container venture-page-details-inner fade-up">
            <p className="eyebrow">Our Jewellery Services</p>
            <h2>Crafted for distinction.</h2>
            <div className="venture-page-grid">
              <article>
                <h3>Luxury Diamond Jewellery</h3>
                <p>
                  Exquisite diamond pieces selected and crafted to the highest standards of quality
                  and elegance.
                </p>
              </article>
              <article>
                <h3>Rare Coloured Diamonds</h3>
                <p>
                  Carefully selected rare coloured diamonds and precious stones that embody
                  sophistication and uniqueness.
                </p>
              </article>
              <article>
                <h3>Bespoke Jewellery Design</h3>
                <p>
                  Custom-designed pieces tailored to your individual vision and personal style.
                </p>
              </article>
              <article>
                <h3>Engagement &amp; Wedding Pieces</h3>
                <p>
                  Custom engagement and wedding jewellery created to mark life&apos;s most
                  meaningful moments.
                </p>
              </article>
              <article>
                <h3>One-of-a-Kind Creations</h3>
                <p>
                  Exclusive, unique pieces designed for clients seeking something truly
                  extraordinary.
                </p>
              </article>
              <article>
                <h3>Statement &amp; Heirloom Jewellery</h3>
                <p>
                  Elegant statement and heirloom pieces designed to be treasured for generations.
                </p>
              </article>
              <article>
                <h3>Personalised Consultations</h3>
                <p>
                  Private, by-appointment consultations to explore collections and bring your vision
                  to life.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-light venture-page-content">
          <div className="container split fade-up">
            <div className="split-left philosophy-copy">
              <p className="eyebrow dark">Bespoke</p>
              <h2>Your vision, brought to life.</h2>
              <p>
                In addition to our exclusive collections, we also offer custom-designed bespoke
                jewellery tailored to our clients&apos; individual vision and personal style.
              </p>
              <p>
                Whether you are looking for a statement engagement ring, heirloom piece, elegant
                gift, or one-of-a-kind luxury creation, we work closely with clients to bring their
                ideas to life.
              </p>
              <div className="divider gold philosophy-divider"></div>
              <blockquote className="venture-page-quote dark">
                &ldquo;Every piece is designed to celebrate individuality, beauty, and meaningful
                moments.&rdquo;
              </blockquote>
            </div>
            <div className="split-right philosophy-image-wrap">
              <img
                src="/assets/philosophy-arch.png"
                alt="Architectural minimalism representing timeless elegance and artistry"
                className="philosophy-image"
              />
            </div>
          </div>
        </section>

        <section className="section section-dark venture-page-details">
          <div className="container venture-page-details-inner fade-up">
            <p className="eyebrow">Connect</p>
            <h2>Contact Dr. Fabienne Olausson</h2>
            <p className="lead narrow">
              By appointment only. For private consultations, bespoke jewellery enquiries, or to
              explore our exclusive collections, please contact Dr. Fabienne directly.
            </p>
            <div className="venture-page-contact">
              <a href="tel:+64226551302" className="btn-outline">
                022 655 1302
              </a>
              <a
                href="https://tofftrading.online"
                className="btn-outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                tofftrading.online
              </a>
              <Link href="/#contact" className="btn-outline">
                Contact Dr. Fabienne Olausson
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container center">
          <img src="/assets/logo-seal.png" alt="Toff logo seal" className="footer-logo" />
          <p className="footer-title">TOFF TRADING TRUST</p>
          <p className="footer-tagline">Entrepreneurship Redefined</p>
          <p className="footer-copy">&copy; 2026</p>
        </div>
      </footer>
    </>
  );
}
