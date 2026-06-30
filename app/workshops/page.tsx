import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Workshops & Personality Conferences | Toff",
  description:
    "Toff Ventures delivers transformational self-development workshops for individuals, entrepreneurs, leaders, teenagers, and corporate teams — combining the iDNA personality framework with practical growth strategies.",
};

const corporateWorkshops = [
  "The Journey to Self-Knowledge",
  "The Journey to Profiling Others",
  "Conflict Resolution and Communication",
  "Team Optimisation and Workplace Dynamics",
  "Leadership Development",
  "Entrepreneurial Mindset and Innovation",
  "Understanding Personality in Business",
  "Sales, Customer Service, and Relationship Building",
];

const teenWorkshops = [
  "Career Guidance Through Personality Profiling",
  "Understanding Personal Strengths and Talents",
  "Confidence and Self-Esteem Development",
  "Leadership and Communication Skills",
  "Career Path and Study Direction Support",
  "One-on-One Teen Counselling Sessions",
  "Goal Setting and Personal Motivation",
];

const individualWorkshops = [
  "Knowing Myself",
  "How to Become a Profiler",
  "Personality Analysis and Marriage",
  "Understanding My Partner",
  "Singles Workshops and Events",
  "Finding Your Ideal Partner Through Personality Profiling",
  "Personal Development and Confidence Building",
  "Emotional Awareness and Relationship Growth",
];

export default function WorkshopsPage() {
  return (
    <>
      <main>
        <section className="venture-page-hero section-dark">
          <div className="container fade-up">
            <Link href="/#ventures" className="venture-page-back">
              Core Areas
            </Link>
            <p className="eyebrow">Workshops</p>
            <h1>Toff Ventures</h1>
            <p className="venture-page-subtitle">Workshops &amp; Personality Conferences</p>
            <div className="divider"></div>
            <p className="lead narrow">
              At Toff Ventures, we specialise in transformational self-development workshops designed
              to empower individuals, entrepreneurs, leaders, teenagers, and corporate teams through
              personality analysis, behavioural understanding, and personal growth.
            </p>
          </div>
        </section>

        <section className="section section-light venture-page-content">
          <div className="container split fade-up">
            <div className="split-left philosophy-image-wrap">
              <img
                src="/assets/ventures/workshops-approach.png"
                alt="Workshop participants engaged in personality profiling and self-development"
                className="philosophy-image"
              />
            </div>
            <div className="split-right philosophy-copy">
              <p className="eyebrow dark">Approach</p>
              <h2>Understanding yourself and others.</h2>
              <p>
                Our workshops combine practical strategies, personality profiling, leadership
                principles, communication skills, and emotional intelligence to help people better
                understand themselves and those around them.
              </p>
              <p>
                Through the iDNA personality framework and years of real-world entrepreneurial and
                behavioural experience, we provide engaging and impactful learning experiences for
                both corporate and individual clients.
              </p>
              <div className="divider gold philosophy-divider"></div>
              <blockquote className="venture-page-quote dark">
                &ldquo;We believe self-awareness is the foundation for stronger leadership,
                healthier relationships, improved communication, and greater personal and
                professional success.&rdquo;
              </blockquote>
            </div>
          </div>
        </section>

        <section className="section section-dark venture-page-details">
          <div className="container venture-page-details-inner fade-up">
            <p className="eyebrow">Corporate Workshops</p>
            <h2>Empowering teams and leaders.</h2>
            <div className="venture-page-grid">
              {corporateWorkshops.map((workshop) => (
                <article key={workshop}>
                  <h3>{workshop}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-light venture-page-content">
          <div className="container split fade-up">
            <div className="split-left philosophy-copy">
              <p className="eyebrow dark">Teen Workshops</p>
              <h2>Career guidance and personal growth.</h2>
              <p>
                We also offer specialised workshops and one-on-one counselling sessions for
                teenagers to help them better understand their personalities, strengths, natural
                abilities, and future potential.
              </p>
              <p>
                These workshops are designed to assist young people in making more informed career
                and life choices while building confidence, self-awareness, and direction for the
                future.
              </p>
              <ul className="venture-page-list">
                {teenWorkshops.map((workshop) => (
                  <li key={workshop}>{workshop}</li>
                ))}
              </ul>
              <div className="divider gold philosophy-divider"></div>
            </div>
            <div className="split-right philosophy-image-wrap">
              <img
                src="/assets/ventures/workshops-teens.png"
                alt="Teenager looking toward a bright horizon, symbolizing career guidance and confidence"
                className="philosophy-image"
              />
            </div>
          </div>
        </section>

        <section className="section section-dark venture-page-details">
          <div className="container venture-page-details-inner fade-up">
            <p className="eyebrow">Individual Workshops</p>
            <h2>Personal growth and relationship development.</h2>
            <div className="venture-page-grid">
              {individualWorkshops.map((workshop) => (
                <article key={workshop}>
                  <h3>{workshop}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-light venture-page-content">
          <div className="container fade-up">
            <div className="philosophy-copy">
              <p className="eyebrow dark">Our Services</p>
              <h2>Formats designed for every need.</h2>
              <p>
                Our services include one-on-one consultations, small group sessions, corporate
                training events, large workshops, and personality conferences designed to inspire
                growth, connection, and empowerment.
              </p>
            </div>
          </div>
        </section>

        <section className="section section-dark venture-page-details">
          <div className="container venture-page-details-inner fade-up">
            <p className="eyebrow">Connect</p>
            <h2>Contact Toff Ventures</h2>
            <p className="lead narrow">
              For further information about our workshops, teen programs, conferences, counselling
              sessions, or corporate training opportunities, please contact us through our website.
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
