import type { ReactNode } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Boxes,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  CirclePlay,
  ClipboardList,
  Laptop,
} from 'lucide-react';

const CHECKOUT_URL = 'https://checkout.escalepay.com/5220279';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function trackCheckoutClick() {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', 'InitiateCheckout', {
      value: 147,
      currency: 'ZAR',
      content_name: 'Logistics & Procurement Training',
    });
  }
}

interface CheckoutLinkProps {
  children: ReactNode;
  className: string;
}

function CheckoutLink({ children, className }: CheckoutLinkProps) {
  return (
    <a
      className={className}
      href={CHECKOUT_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-checkout-button="true"
      onClick={trackCheckoutClick}
    >
      {children}
    </a>
  );
}

const MODULES = [
  {
    number: '01',
    title: 'Introduction to Logistics and Procurement',
    description:
      'Understand the core ideas and how buying, storing and moving goods fit together.',
  },
  {
    number: '02',
    title: 'Procurement Management',
    description:
      'Plan purchases, request quotations, compare offers and follow up on orders.',
  },
  {
    number: '03',
    title: 'Supplier Management and Negotiation',
    description:
      'Build supplier relationships and prepare clear, practical negotiations.',
  },
  {
    number: '04',
    title: 'Inventory and Stock Management',
    description:
      'Track stock movement, avoid shortages and carry out reliable stock counts.',
  },
  {
    number: '05',
    title: 'Warehouse Management',
    description:
      'Explore receiving, storage, organisation and the dispatch of goods.',
  },
  {
    number: '06',
    title: 'Transportation and Distribution',
    description:
      'Learn the basics of planning deliveries and coordinating the movement of goods.',
  },
  {
    number: '07',
    title: 'Supply Chain Management',
    description:
      'See how suppliers, operations, transport and customers connect across a supply chain.',
  },
  {
    number: '08',
    title: 'Materials Management',
    description:
      'Classify, code and keep track of the materials used in daily operations.',
  },
  {
    number: '09',
    title: 'Excel for Logistics and Procurement',
    description:
      'Use practical spreadsheets to organise stock, supplier and purchasing information.',
  },
  {
    number: '10',
    title: 'Cost Control and Operations',
    description:
      'Identify common operational costs and follow the performance of logistics activities.',
  },
];

const AUDIENCE_LIST = [
  'Students',
  'Job seekers',
  'Entrepreneurs',
  'Logistics professionals',
  'People interested in procurement',
  'Beginners building practical knowledge',
];

const FORMAT_BENEFITS = [
  {
    icon: Laptop,
    title: '100% Online Training',
    description: 'Learn from home, work or on the move.',
  },
  {
    icon: CirclePlay,
    title: 'Recorded Video Lessons',
    description: 'Revisit recorded lessons as you study.',
  },
  {
    icon: BookOpen,
    title: 'Learn at Your Own Pace',
    description: 'Move through the topics in your own time.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Flexible Learning',
    description: 'Fit your learning around other commitments.',
  },
  {
    icon: Check,
    title: 'Access After Confirmation',
    description: 'Access is sent after payment confirmation.',
  },
];

const PRICE_FEATURES = [
  '10 course topics',
  'Recorded video lessons',
  '100% online, at your own pace',
  'Study on your phone or computer',
  'Access after payment confirmation',
];

const FAQS: { question: string; answer: ReactNode }[] = [
  {
    question: 'How does the online course work?',
    answer:
      'The course is organised into recorded video lessons. Once you receive access, work through the topics at a pace that suits you.',
  },
  {
    question: 'Is the course suitable for beginners?',
    answer:
      'Yes. It starts with an introduction to logistics and procurement before moving into the main course topics.',
  },
  {
    question: 'Are the lessons recorded?',
    answer:
      'Yes. The training is made up of recorded video lessons that you can revisit while studying.',
  },
  {
    question: 'How do I access the course?',
    answer: (
      <>
        Complete your enrolment on{' '}
        <a
          className="lp-inline-link"
          href={CHECKOUT_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={trackCheckoutClick}
        >
          our checkout page
        </a>
        . Course access is sent after payment confirmation.
      </>
    ),
  },
  {
    question: 'How much does the course cost?',
    answer: 'The special offer price is R147.',
  },
];

export default function App() {
  return (
    <div className="landing-page" id="top">
      <header className="lp-header">
        <div className="lp-wrap lp-header-inner">
          <a
            className="lp-brand"
            href="#top"
            aria-label="Logistics and Procurement Training home"
          >
            LOGISTICS <span>&amp;</span> PROCUREMENT
          </a>
          <CheckoutLink className="lp-header-cta">
            ENROL NOW — R147
          </CheckoutLink>
        </div>
      </header>

      <main>
        <section className="lp-hero" aria-labelledby="hero-title">
          <img
            className="lp-hero-image"
            src="/src/assets/images/durban-container-terminal.jpg"
            alt=""
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
          />
          <div className="lp-wrap lp-hero-inner">
            <div className="lp-hero-copy">
              <p className="lp-eyebrow">
                <span /> 100% ONLINE TRAINING · SOUTH AFRICA
              </p>
              <h1 id="hero-title">
                MASTER <em>LOGISTICS &amp; PROCUREMENT</em> SKILLS FROM ZERO!
              </h1>
              <p className="lp-hero-description">
                Learn the essential skills of logistics, procurement, inventory
                management, warehousing and supply chain operations through
                flexible online training.
              </p>
              <p className="lp-hero-price">
                SPECIAL OFFER: <strong>R147</strong>
              </p>
              <div className="lp-hero-actions">
                <CheckoutLink className="lp-button lp-button-gold">
                  ENROL NOW — R147 <ArrowRight size={19} aria-hidden="true" />
                </CheckoutLink>
                <a className="lp-text-link" href="#course">
                  Explore the course <ArrowDown size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
            <p className="lp-hero-location">
              PORT OF DURBAN <span>·</span> SOUTH AFRICA
            </p>
          </div>
        </section>

        <section
          className="lp-section lp-about"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="lp-wrap lp-about-grid">
            <div className="lp-section-copy">
              <p className="lp-kicker">ABOUT THE COURSE</p>
              <h2 className="lp-section-title" id="about-title">
                What are logistics and procurement — and why do they matter?
              </h2>
              <p>
                <strong>Procurement</strong> is about sourcing what an
                organisation needs: finding suppliers, comparing options,
                agreeing on terms and following purchases through.
              </p>
              <p>
                <strong>Logistics</strong> is about how goods are received,
                stored, tracked, transported and delivered where they are
                needed.
              </p>
              <p>
                Together, these activities help keep shops, manufacturers,
                service providers and other organisations supplied and operating
                smoothly.
              </p>
              <div
                className="lp-flow"
                aria-label="A simple supply chain: procurement, warehouse, delivery"
              >
                <span>PROCUREMENT</span>
                <ArrowRight size={16} aria-hidden="true" />
                <span>WAREHOUSE</span>
                <ArrowRight size={16} aria-hidden="true" />
                <span>DELIVERY</span>
              </div>
              <p className="lp-flow-caption">
                Learn how each stage supports the next.
              </p>
            </div>
            <figure className="lp-photo-card lp-cape-photo">
              <img
                src="/src/assets/images/cape-town-container-port.jpg"
                alt="Aerial view of containers and quay facilities at the Port of Cape Town"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              <figcaption>
                <span>THE SUPPLY NETWORK</span>
                <strong>Port of Cape Town</strong>
              </figcaption>
            </figure>
          </div>
          <div className="lp-wrap lp-port-note">
            <span className="lp-port-note-mark">
              <Boxes size={20} aria-hidden="true" />
            </span>
            <p>
              From the Port of Durban and Port of Cape Town to Richards Bay
              Harbour, Port of Ngqura and Gqeberha Harbour, South Africa’s
              supply chains connect people, goods and businesses.
            </p>
          </div>
        </section>

        <section
          className="lp-section lp-course"
          id="course"
          aria-labelledby="course-title"
        >
          <div className="lp-wrap">
            <div className="lp-section-heading">
              <p className="lp-kicker">COURSE CONTENT</p>
              <h2 className="lp-section-title" id="course-title">
                What you’ll learn
              </h2>
              <p>
                Ten practical topics covering the everyday foundations of
                logistics and procurement.
              </p>
            </div>
            <div className="lp-module-grid">
              {MODULES.map((mod) => (
                <article className="lp-module-card" key={mod.number}>
                  <span className="lp-module-number">{mod.number}</span>
                  <h3>{mod.title}</h3>
                  <p>{mod.description}</p>
                </article>
              ))}
            </div>
            <div className="lp-course-cta">
              <div>
                <p className="lp-kicker">READY TO GET STARTED?</p>
                <strong>Build your knowledge at your own pace.</strong>
              </div>
              <CheckoutLink className="lp-button lp-button-gold">
                GET STARTED NOW — R147{' '}
                <ArrowRight size={19} aria-hidden="true" />
              </CheckoutLink>
            </div>
          </div>
        </section>

        <section
          className="lp-section lp-audience"
          id="audience"
          aria-labelledby="audience-title"
        >
          <div className="lp-wrap lp-audience-grid">
            <figure className="lp-photo-card lp-team-photo">
              <img
                src="/src/assets/images/thabo-mokoena-instructor.jpg"
                alt="South African logistics professional in a navy suit reviewing a shipment schedule at a port"
                width={1472}
                height={1104}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              <figcaption>
                <span>PROCUREMENT IN PRACTICE</span>
                <strong>Compare. Plan. Coordinate.</strong>
              </figcaption>
            </figure>
            <div className="lp-section-copy lp-audience-copy">
              <p className="lp-kicker">WHO IS THIS COURSE FOR?</p>
              <h2 className="lp-section-title" id="audience-title">
                A useful place to start — or build on what you know.
              </h2>
              <p>
                Designed for people who want to understand the day-to-day
                language and processes of logistics and procurement.
              </p>
              <ul className="lp-check-list">
                {AUDIENCE_LIST.map((item) => (
                  <li key={item}>
                    <Check size={17} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section
          className="lp-section lp-format"
          id="format"
          aria-labelledby="format-title"
        >
          <div className="lp-wrap">
            <div className="lp-section-heading">
              <p className="lp-kicker">FORMAT</p>
              <h2 className="lp-section-title" id="format-title">
                Flexible online learning
              </h2>
              <p>
                Study around your schedule, from home or wherever you have
                internet access.
              </p>
            </div>
            <div className="lp-benefit-grid">
              {FORMAT_BENEFITS.map(({ icon: Icon, title, description }) => (
                <article className="lp-benefit-card" key={title}>
                  <span>
                    <Icon size={23} aria-hidden="true" />
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-instructor" aria-labelledby="instructor-title">
          <div className="lp-wrap lp-instructor-inner">
            <div className="lp-instructor-icon">
              <ClipboardList size={34} aria-hidden="true" />
            </div>
            <div>
              <p className="lp-kicker">YOUR COURSE INSTRUCTOR</p>
              <h2 id="instructor-title">Thabo Mokoena</h2>
              <p>
                Thabo Mokoena guides learners through each subject with clear,
                practical video lessons, helping make logistics and procurement
                easier to understand.
              </p>
            </div>
            <div className="lp-instructor-note">
              <span>10</span>
              <small>COURSE TOPICS</small>
            </div>
          </div>
        </section>

        <section
          className="lp-section lp-price-section"
          id="enrol"
          aria-labelledby="price-title"
        >
          <div className="lp-wrap">
            <div className="lp-price-card">
              <div className="lp-price-card-copy">
                <p className="lp-kicker">ENROLMENTS OPEN</p>
                <h2 className="lp-section-title" id="price-title">
                  LOGISTICS &amp; PROCUREMENT TRAINING
                </h2>
                <p>
                  Get access to online training and develop knowledge in
                  logistics and procurement.
                </p>
                <ul className="lp-check-list lp-price-list">
                  {PRICE_FEATURES.map((feature) => (
                    <li key={feature}>
                      <Check size={17} aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lp-price-box">
                <span className="lp-price-label">SPECIAL OFFER</span>
                <strong className="lp-price-value">R147</strong>
                <span className="lp-price-caption">
                  LOGISTICS &amp; PROCUREMENT TRAINING
                </span>
                <CheckoutLink className="lp-button lp-button-gold lp-price-button">
                  GET STARTED NOW — R147{' '}
                  <ArrowRight size={19} aria-hidden="true" />
                </CheckoutLink>
                <p className="lp-access-note">
                  Access is sent after payment confirmation.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          className="lp-section lp-faq"
          id="faq"
          aria-labelledby="faq-title"
        >
          <div className="lp-wrap lp-faq-wrap">
            <div className="lp-section-heading">
              <p className="lp-kicker">QUESTIONS</p>
              <h2 className="lp-section-title" id="faq-title">
                Frequently asked questions
              </h2>
            </div>
            <div className="lp-faq-list">
              {FAQS.map((faq) => (
                <details key={faq.question}>
                  <summary>
                    {faq.question}
                    <ChevronDown size={19} aria-hidden="true" />
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
            <CheckoutLink className="lp-button lp-button-navy lp-faq-cta">
              ENROL NOW — R147 <ArrowRight size={19} aria-hidden="true" />
            </CheckoutLink>
          </div>
        </section>

        <section className="lp-final-cta" aria-labelledby="final-title">
          <div className="lp-wrap lp-final-inner">
            <p className="lp-kicker">SPECIAL OFFER · R147</p>
            <h2 id="final-title">
              Start learning logistics and procurement today.
            </h2>
            <CheckoutLink className="lp-button lp-button-gold">
              GET STARTED NOW — R147{' '}
              <ArrowRight size={19} aria-hidden="true" />
            </CheckoutLink>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-wrap lp-footer-inner">
          <a className="lp-brand" href="#top">
            LOGISTICS <span>&amp;</span> PROCUREMENT
          </a>
          <nav aria-label="Footer navigation">
            <a href="#course">Course content</a>
            <a href="#audience">Who it’s for</a>
            <a href="#faq">FAQs</a>
          </nav>
          <p>
            Port photos:{' '}
            <a
              href="https://commons.wikimedia.org/wiki/File:Durban_container_port_(24747434937).jpg"
              target="_blank"
              rel="noreferrer"
            >
              Media Club
            </a>{' '}
            (
            <a
              href="https://creativecommons.org/licenses/by-sa/2.0/"
              target="_blank"
              rel="noreferrer"
            >
              CC BY-SA 2.0
            </a>
            ) and{' '}
            <a
              href="https://commons.wikimedia.org/wiki/File:Cape_Town_container_port_(view_from_above)_2008-02-10.jpg"
              target="_blank"
              rel="noreferrer"
            >
              Delgoff
            </a>{' '}
            (
            <a
              href="https://creativecommons.org/licenses/by/2.0/"
              target="_blank"
              rel="noreferrer"
            >
              CC BY 2.0
            </a>
            ).
          </p>
          <small>
            © 2026 Logistics &amp; Procurement Training. South Africa.
          </small>
        </div>
      </footer>
    </div>
  );
}
