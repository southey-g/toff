import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Publishing | Toff Trading Trust",
  description:
    "Toff Trading publishes meaningful books and educational resources — from self-development and entrepreneurship to children's empowerment and the iDNA personality system.",
};

export default function PublishingPage() {
  return (
    <>
      <main>
        <section className="venture-page-hero section-dark">
          <div className="container fade-up">
            <Link href="/#ventures" className="venture-page-back">
              Core Areas
            </Link>
            <p className="eyebrow">Publishing</p>
            <h1>Toff Trading</h1>
            <p className="venture-page-subtitle">Publishing</p>
            <div className="divider"></div>
            <p className="lead narrow">
              At Toff Trading, we are passionate about publishing meaningful content that inspires
              growth, empowers individuals, and creates lasting impact. Our publishing division
              focuses on books and educational resources that encourage personal transformation,
              entrepreneurial thinking, and emotional empowerment.
            </p>
          </div>
        </section>

        <section className="section section-light venture-page-content">
          <div className="container split fade-up">
            <div className="split-left philosophy-image-wrap">
              <img
                src="/assets/purpose-texture.png"
                alt="Textured surface representing depth and personal growth"
                className="philosophy-image"
              />
            </div>
            <div className="split-right philosophy-copy">
              <p className="eyebrow dark">Mission</p>
              <h2>Content that transforms.</h2>
              <p>
                We publish a diverse range of titles with a strong emphasis on self-development,
                entrepreneurship, leadership, personality analysis, and human behaviour. Through our
                unique concepts and educational frameworks, including the iDNA personality system,
                we aim to help individuals better understand themselves, strengthen relationships,
                and unlock their full potential.
              </p>
              <p>
                Our growing collection also includes motivational resources, profiling tools,
                workshops, journals, educational guides, and future digital learning platforms
                designed for both personal and professional growth.
              </p>
              <div className="divider gold philosophy-divider"></div>
              <blockquote className="venture-page-quote dark">
                &ldquo;Understanding yourself and others through our profiling books and
                educational resources is at the heart of our mission, helping individuals improve
                communication, relationships, leadership, and personal growth.&rdquo;
              </blockquote>
            </div>
          </div>
        </section>

        <section className="section section-dark venture-page-details">
          <div className="container venture-page-details-inner fade-up">
            <p className="eyebrow">Publishing Categories</p>
            <h2>Books and resources for every stage of growth.</h2>
            <div className="venture-page-grid">
              <article>
                <h3>Self-Development</h3>
                <p>Personal growth books that inspire transformation and lasting change.</p>
              </article>
              <article>
                <h3>Entrepreneurship &amp; Leadership</h3>
                <p>
                  Publications that cultivate entrepreneurial thinking and leadership excellence.
                </p>
              </article>
              <article>
                <h3>Personality &amp; Profiling</h3>
                <p>
                  Personality analysis and profiling resources, including the iDNA personality
                  system.
                </p>
              </article>
              <article>
                <h3>Children&apos;s Books</h3>
                <p>
                  Empowerment books for ages 4–7, building confidence, emotional awareness, and
                  self-worth.
                </p>
              </article>
              <article>
                <h3>Emotional Wellbeing</h3>
                <p>
                  Educational resources that support emotional awareness and personal resilience.
                </p>
              </article>
              <article>
                <h3>Workbooks &amp; Journals</h3>
                <p>
                  Workbooks, journals, and digital learning tools for personal and professional
                  growth.
                </p>
              </article>
              <article>
                <h3>Purpose-Driven Storytelling</h3>
                <p>
                  Inspirational narratives that spark meaningful conversations across generations.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-light venture-page-content">
          <div className="container split fade-up">
            <div className="split-left philosophy-copy">
              <p className="eyebrow dark">Children&apos;s Publishing</p>
              <h2>Empowering young minds.</h2>
              <p>
                A major focus of our publishing vision is our extensive range of children&apos;s
                books created to empower and support young children between the ages of 4–7 years.
                These books are designed to build confidence, emotional awareness, resilience,
                communication skills, and self-worth in a safe, creative, and engaging way.
              </p>
              <p>
                Many of our children&apos;s projects also focus on helping children navigate
                emotions, relationships, personal identity, and difficult life situations through
                storytelling, imagination, and positive educational messaging.
              </p>
              <div className="divider gold philosophy-divider"></div>
              <blockquote className="venture-page-quote dark">
                &ldquo;At Toff Trading, we believe books have the power to shape minds, change
                lives, and create meaningful conversations across generations.&rdquo;
              </blockquote>
            </div>
            <div className="split-right philosophy-image-wrap">
              <img
                src="/assets/approach-ocean.png"
                alt="Coastal landscape representing imagination and possibility"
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
              For further information about our publications, collaborations, educational resources,
              or distribution opportunities, please contact us through our website.
            </p>
            <div className="venture-page-contact">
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
