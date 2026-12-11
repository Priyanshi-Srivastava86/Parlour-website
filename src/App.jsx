
import { useState } from "react";
import {
  Menu,
  X,
  Phone,
  ArrowRight,
  Sparkles,
  CalendarDays,
  Heart,
  MessageCircle,
  Check,
} from "lucide-react";
import "./App.css";

const WHATSAPP_NUMBER = "919129162255";
const CALL_NUMBER = "+919129162255";

const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const services = [
  {
    name: "Bridal Makeup",
    desc: "Your dream bridal look for your special day.",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=700",
  },
  {
    name: "Party Makeup",
    desc: "Look stunning at every celebration.",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=700",
  },
  {
    name: "Engagement Makeup",
    desc: "Elegant looks for your special moments.",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700",
  },
  {
    name: "Hair Styling",
    desc: "Beautiful hairstyles made for you.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700",
  },
];

const beautyServices = [
  { name: "Eyebrow", icon: "✧", desc: "Eyebrow shaping & threading" },
  { name: "Upper Lips", icon: "♡", desc: "Upper lip threading" },
  { name: "Full Face Threading", icon: "✿", desc: "Neat and clean facial shaping" },
  { name: "Face Cleanup", icon: "☼", desc: "Refreshing skin cleanup" },
  { name: "Fruit Facial", icon: "🍓", desc: "Fruit-based facial care" },
  { name: "Gold Facial", icon: "✧", desc: "Glow-focused facial care" },
  { name: "Waxing", icon: "♡", desc: "Smooth skin waxing services" },
  { name: "Full Body Wax", icon: "✿", desc: "Full body waxing enquiry" },
  { name: "Manicure", icon: "❀", desc: "Nail and hand care" },
  { name: "Pedicure", icon: "❀", desc: "Relaxing foot care" },
  { name: "Hair Spa", icon: "☼", desc: "Hair nourishment and care" },
  { name: "Mehndi", icon: "♡", desc: "Beautiful mehndi designs" },
];

const gallery = [
  "photo-1534528741775-53994a69daeb",
  "photo-1529139574466-a303027c1d8b",
  "photo-1524504388940-b1c1722653e1",
  "photo-1487412947147-5cebf100ffc2",
  "photo-1515886657613-9f3515b0c78f",
  "photo-1522337360788-8b13dee7a37e",
];

const bridalPackages = [
  {
    name: "Silver Bridal",
    subtitle: "Elegant & Timeless",
    features: [
      "Bridal Makeup",
      "Basic Hairstyling",
      "Saree or Dupatta Draping",
      "Basic Touch-up",
    ],
  },
  {
    name: "Gold Bridal",
    subtitle: "The Perfect Wedding Look",
    features: [
      "HD Bridal Makeup",
      "Premium Hairstyling",
      "Saree or Dupatta Draping",
      "Lashes & Accessories Setting",
      "Bridal Touch-up",
    ],
    popular: true,
  },
  {
    name: "Premium Bridal",
    subtitle: "The Complete Bridal Experience",
    features: [
      "Premium Bridal Makeup",
      "Advanced Hairstyling",
      "Saree or Dupatta Draping",
      "Lashes & Premium Finish",
      "Pre-Bridal Consultation",
      "Personalised Look Planning",
    ],
  },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Services", "#services"],
    ["Beauty Care", "#beauty-care"],
    ["Bridal Packages", "#bridal"],
    ["Gallery", "#gallery"],
    ["Contact", "#contact"],
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-icon">M</span>
        <span>
          MAKEOVER <small>BY NIDHI</small>
        </span>
      </a>

      <div className={`nav-links ${open ? "show" : ""}`}>
        {links.map(([label, link]) => (
          <a key={label} href={link} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="nav-cta" href="#booking" onClick={() => setOpen(false)}>
          Book Appointment
        </a>
      </div>

      <button
        className="menu-btn"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
      >
        {open ? <X /> : <Menu />}
      </button>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="eyebrow">
          <Sparkles size={15} /> BEAUTY • ELEGANCE • CONFIDENCE
        </span>

        <h1>
          Your Beauty,
          <br />
          <em>Our Passion.</em>
        </h1>

        <p>
          Celebrate your unique beauty with elegant makeup,
          skincare and personalized styling for every occasion.
        </p>

        <div className="hero-buttons">
          <a href="#booking" className="primary-btn">
            Book Your Appointment <ArrowRight size={17} />
          </a>
          <a href="#services" className="text-btn">
            Explore Services
          </a>
        </div>

        <div className="hero-note">
          <Heart size={15} /> Making every moment beautiful.
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1000"
          alt="Makeup and beauty inspiration"
        />
        <div className="image-label">
          <Sparkles size={18} />
          <span>Beauty that feels like you.</span>
        </div>
      </div>

      <span className="hero-number">01 / BEAUTY STUDIO</span>
    </section>
  );
}

function About() {
  return (
    <section className="about section" id="about">
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900"
          alt="Beauty and makeup inspiration"
        />
        <div className="about-stamp">
          <Sparkles size={24} />
          <span>
            Beauty in
            <br />
            Every Detail
          </span>
        </div>
      </div>

      <div className="about-content">
        <span className="eyebrow">A LITTLE ABOUT US</span>
        <h2>
          Because every woman deserves to <em>feel beautiful.</em>
        </h2>
        <p>
          Welcome to Makeover by Nidhi, where beauty meets artistry.
          Our vision is to celebrate your individuality with thoughtfully
          created beauty looks for every occasion.
        </p>
        <p>
          From timeless bridal elegance to everyday beauty care,
          discover a style that feels uniquely yours.
        </p>
        <a href="#booking" className="text-btn">
          Let's Create Your Look <ArrowRight size={17} />
        </a>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section services" id="services">
      <div className="section-heading">
        <span className="eyebrow">SPECIAL OCCASION LOOKS</span>
        <h2>
          Our Beauty <em>Services</em>
        </h2>
        <p>Thoughtfully styled. Beautifully you.</p>
      </div>

      <div className="service-grid">
        {services.map((service, i) => (
          <article className="service-card" key={service.name}>
            <div className="service-image">
              <img src={service.image} alt={service.name} loading="lazy" />
              <span className="service-index">0{i + 1}</span>
            </div>
            <div className="service-info">
              <h3>{service.name}</h3>
              <p>{service.desc}</p>
              <span className="service-price">Enquire for pricing</span>
              <a href="#booking">
                Enquire Now <ArrowRight size={15} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function BeautyCare() {
  return (
    <section className="section beauty-care" id="beauty-care">
      <div className="section-heading">
        <span className="eyebrow">LITTLE SELF-CARE MOMENTS</span>
        <h2>
          Beauty & Skin <em>Care</em>
        </h2>
        <p>Everyday beauty services, all in one place.</p>
      </div>

      <div className="beauty-service-grid">
        {beautyServices.map((service) => (
          <article className="beauty-card" key={service.name}>
            <div className="beauty-icon">{service.icon}</div>
            <h3>{service.name}</h3>
            <p>{service.desc}</p>
            <span className="mini-price">Price on enquiry</span>
            <a
              href={whatsappLink(
                `Hello Makeover by Nidhi! I want to enquire about ${service.name}. Please share details and pricing.`
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Enquire <ArrowRight size={14} />
            </a>
          </article>
        ))}
      </div>

      <p className="service-disclaimer">
        Services and availability can be confirmed directly with the studio.
      </p>
    </section>
  );
}

function BridalPackages() {
  return (
    <section className="section bridal-packages" id="bridal">
      <div className="section-heading">
        <span className="eyebrow">YOUR DREAM WEDDING LOOK</span>
        <h2>
          Bridal <em>Packages</em>
        </h2>
        <p>Choose the bridal experience that feels perfect for you.</p>
      </div>

      <div className="package-grid">
        {bridalPackages.map((pkg) => (
          <article
            className={`package-card ${pkg.popular ? "popular" : ""}`}
            key={pkg.name}
          >
            {pkg.popular && <span className="popular-label">MOST POPULAR</span>}
            <span className="eyebrow">MAKE YOUR DAY SPECIAL</span>
            <h3>{pkg.name}</h3>
            <p className="package-subtitle">{pkg.subtitle}</p>
            <h2 className="package-price">Enquire for Price</h2>
            <div className="package-divider" />

            <ul>
              {pkg.features.map((feature) => (
                <li key={feature}>
                  <Check size={16} /> {feature}
                </li>
              ))}
            </ul>

            <a
              className="primary-btn package-btn"
              href={whatsappLink(
                `Hello Makeover by Nidhi! I am interested in the ${pkg.name} package. Please share details and pricing.`
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} /> Enquire on WhatsApp
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="section gallery" id="gallery">
      <div className="section-heading">
        <span className="eyebrow">OUR CREATIVE WORLD</span>
        <h2>
          The Art of <em>Makeover</em>
        </h2>
        <p>A little inspiration for your next beautiful look.</p>
      </div>

      <div className="gallery-grid">
        {gallery.map((photo, i) => (
          <div className="gallery-item" key={photo}>
            <img
              src={`https://images.unsplash.com/${photo}?w=650`}
              alt={`Beauty inspiration ${i + 1}`}
              loading="lazy"
            />
          </div>
        ))}
      </div>
      <p className="gallery-note">
        Gallery images are sample inspiration images. Replace them with the
        studio's actual work before publishing.
      </p>
    </section>
  );
}

function Booking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
  });

  function submit(e) {
    e.preventDefault();

    const message = [
      "Hello Makeover by Nidhi!",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      `Preferred Date: ${form.date}`,
      "I would like to enquire about an appointment.",
    ].join("\n");

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  }

  return (
    <section className="booking section" id="booking">
      <div className="booking-copy">
        <span className="eyebrow">YOUR BEAUTY MOMENT AWAITS</span>
        <h2>
          Let's make you <em>feel extraordinary.</em>
        </h2>
        <p>
          Ready for your next makeover? Tell us a little about what
          you need and we'll help you plan your look.
        </p>
        <div className="booking-detail">
          <CalendarDays /> Personalised appointment enquiries
        </div>
        <a className="booking-call-link" href={`tel:${CALL_NUMBER}`}>
          <Phone size={18} /> Call us directly
        </a>
      </div>

      <form className="booking-form" onSubmit={submit}>
        <h3>Book an Appointment</h3>

        <label htmlFor="customer-name">Your Name</label>
        <input
          id="customer-name"
          required
          placeholder="Enter your name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <label htmlFor="customer-phone">Phone Number</label>
        <input
          id="customer-phone"
          required
          type="tel"
          pattern="[0-9]{10}"
          placeholder="10-digit mobile number"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <label htmlFor="customer-service">Select Service</label>
        <select
          id="customer-service"
          required
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
        >
          <option value="">Choose a service</option>
          <optgroup label="Makeup & Styling">
            {services.map((s) => (
              <option key={s.name} value={s.name}>{s.name}</option>
            ))}
          </optgroup>
          <optgroup label="Beauty & Skin Care">
            {beautyServices.map((s) => (
              <option key={s.name} value={s.name}>{s.name}</option>
            ))}
          </optgroup>
          <optgroup label="Bridal Packages">
            {bridalPackages.map((pkg) => (
              <option key={pkg.name} value={pkg.name}>{pkg.name}</option>
            ))}
          </optgroup>
        </select>

        <label htmlFor="customer-date">Preferred Date</label>
        <input
          id="customer-date"
          required
          type="date"
          min={new Date().toISOString().split("T")[0]}
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <button type="submit" className="primary-btn full-btn">
          Send Enquiry <ArrowRight size={17} />
        </button>
        <small>
          This is an appointment enquiry, not a confirmed booking.
        </small>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-brand">
        <span className="brand-icon">M</span>
        <h3>MAKEOVER BY NIDHI</h3>
        <p>Beauty • Elegance • Confidence</p>
      </div>

      <div className="footer-contact">
        <a href="#booking"><CalendarDays /> Book an Appointment</a>
        <a
          href={whatsappLink("Hello Makeover by Nidhi! I want to enquire about your services.")}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle /> WhatsApp Us
        </a>
        <a href={`tel:${CALL_NUMBER}`}><Phone /> Call Us</a>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Makeover by Nidhi. Demo website.
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <BeautyCare />
        <BridalPackages />
        <Gallery />
        <Booking />
      </main>
      <Footer />

      <div className="floating-contact">
        <a
          href={whatsappLink("Hello Makeover by Nidhi! I want to enquire about your services.")}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-float"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={18} /> WhatsApp
        </a>
        <a
          href={`tel:${CALL_NUMBER}`}
          className="call-float"
          aria-label="Call Makeover by Nidhi"
        >
          <Phone size={18} /> Call Now
        </a>
      </div>
    </>
  );
}
