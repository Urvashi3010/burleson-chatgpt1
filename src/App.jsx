import React, { useState } from "react";

const Arrow = ({ diagonal = false }) => <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;

const collections = [
  { number: "01", title: "Upright memorials", copy: "A timeless expression, shaped around an individual story.", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85", tag: "CLASSIC FORM" },
  { number: "02", title: "Companion memorials", copy: "Thoughtfully designed tributes that honour a shared life.", image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=85", tag: "TOGETHER" },
  { number: "03", title: "Personalised details", copy: "Engraving, finishes and details that make a memorial personal.", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=85", tag: "MADE PERSONAL" }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const submitForm = (e) => {
    e.preventDefault();
    setFormSent(true);
  };

  return (
    <div className="site-shell">
      <div className="topline">
        <span>FAMILY OWNED &amp; SERVING NORTH TEXAS SINCE 1970</span>
        <a href="tel:8172952662">817.295.2662 <Arrow diagonal /></a>
      </div>

      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Burleson Monuments home">
          <span className="brand-mark"><i></i><i></i><i></i></span>
          <span className="brand-name">BURLESON<span>MONUMENTS</span></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          <span></span><span></span>
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#story" onClick={closeMenu}>Our story</a>
          <a href="#memorials" onClick={closeMenu}>Memorials</a>
          <a href="#craft" onClick={closeMenu}>Craftsmanship</a>
          <a href="#gallery" onClick={closeMenu}>Inspiration</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <Arrow diagonal /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line"></span> A LIFE REMEMBERED, WITH CARE</p>
            <h1>Some stories<br />deserve to be<br /><em>remembered.</em></h1>
            <p className="hero-description">A memorial is more than stone. It is a lasting expression of a life, a love and a story worth keeping close.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#memorials">Explore memorials <Arrow /></a>
              <a className="text-link" href="#story">Discover our approach <Arrow /></a>
            </div>
            <div className="hero-note"><span className="note-rule"></span><span>PERSONAL DESIGN. TIMELESS CRAFT.</span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-wrap">
              <img src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=90" alt="Quiet architectural stone detail" />
              <div className="image-caption"><span>01 / 03</span><span>THE BEAUTY OF SIMPLICITY</span></div>
            </div>
            <div className="hero-stamp"><span>CRAFTED</span><strong>with<br/>meaning</strong><span>EST. 1970</span></div>
            <div className="vertical-label">BURLESON · TEXAS</div>
          </div>
          <div className="hero-bottom"><span>DESIGNED WITH INTENTION</span><span className="scroll-cue">SCROLL TO EXPLORE <b>↓</b></span></div>
        </section>

        <section className="intro-section section-pad" id="story">
          <div className="section-kicker"><span>01</span><span>THE THOUGHT BEHIND OUR WORK</span></div>
          <div className="intro-grid">
            <h2>Made to honour<br />a <em>one-of-a-kind</em><br />life.</h2>
            <div className="intro-text">
              <p className="lead">Every life leaves its own mark. We believe the way it is remembered should be just as individual.</p>
              <p>For generations, Burleson Monuments has helped families create meaningful tributes with patience, care and an eye for lasting craftsmanship. We listen first, guide thoughtfully and take pride in every detail.</p>
              <a className="underlined-link" href="#contact">Get to know us <Arrow /></a>
            </div>
          </div>
          <div className="intro-foot"><span>PERSONAL BY NATURE</span><span>THOUGHTFUL BY DESIGN</span><span>LASTING BY CRAFT</span></div>
        </section>

        <section className="collections-section section-pad" id="memorials">
          <div className="section-heading">
            <div><div className="section-kicker"><span>02</span><span>WAYS TO REMEMBER</span></div><h2>Considered forms.<br /><em>Personal meaning.</em></h2></div>
            <p>Explore a few of the forms and details that can become part of a deeply personal tribute. Every design begins with your story.</p>
          </div>
          <div className="collection-list">
            {collections.map((item) => (
              <article className="collection-item" key={item.number}>
                <div className="collection-number">{item.number}</div>
                <div className="collection-image"><img src={item.image} alt="" loading="lazy" /></div>
                <div className="collection-copy"><span className="collection-tag">{item.tag}</span><h3>{item.title}</h3><p>{item.copy}</p><a href="#contact" aria-label={`Ask about ${item.title}`}><Arrow diagonal /></a></div>
              </article>
            ))}
          </div>
          <div className="collections-foot"><span>01—03 / A STARTING POINT</span><a className="underlined-link" href="#contact">Talk through your ideas <Arrow /></a></div>
        </section>

        <section className="craft-section section-pad" id="craft">
          <div className="craft-image">
            <img src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=85" alt="Natural stone texture and detail" loading="lazy" />
            <span className="photo-index">MATERIAL STUDY / 01</span>
          </div>
          <div className="craft-copy">
            <div className="section-kicker"><span>03</span><span>THE DETAILS MATTER</span></div>
            <h2>Honest materials.<br /><em>Careful hands.</em></h2>
            <p className="lead">The right stone. The right words. The small details that make it yours.</p>
            <p>From selecting granite to refining an inscription, each choice contributes to a memorial that feels true to the person it honours. Our team helps you understand the options without ever rushing the process.</p>
            <div className="craft-points"><div><b>01</b><span>Thoughtful guidance</span></div><div><b>02</b><span>Personal design details</span></div><div><b>03</b><span>Quality materials</span></div></div>
            <a className="button button-outline" href="#contact">Explore the possibilities <Arrow /></a>
          </div>
        </section>

        <section className="quote-band">
          <span className="quote-mark">“</span>
          <p>A meaningful memorial doesn't need to say everything.<br /><em>It needs to feel like them.</em></p>
          <span className="quote-caption">A SIMPLE THOUGHT THAT GUIDES OUR WORK</span>
        </section>

        <section className="gallery-section section-pad" id="gallery">
          <div className="section-heading gallery-heading">
            <div><div className="section-kicker"><span>04</span><span>DETAILS &amp; INSPIRATION</span></div><h2>Find a feeling.<br /><em>Shape a tribute.</em></h2></div>
            <p>Sometimes an idea begins with a material, a line of lettering or a quiet detail. Explore the possibilities and imagine what feels right.</p>
          </div>
          <div className="gallery-grid">
            <div className="gallery-photo gallery-large"><img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1100&q=85" alt="Peaceful natural landscape" loading="lazy" /><span>01 / QUIET LANDSCAPES</span></div>
            <div className="gallery-side"><div className="gallery-photo gallery-small"><img src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=800&q=85" alt="Architectural stone form" loading="lazy" /><span>02 / FORM &amp; PROPORTION</span></div><div className="gallery-note"><span className="note-symbol">✳</span><p>Every detail is an opportunity to make a remembrance more personal.</p><a href="#contact" className="underlined-link">Start a conversation <Arrow /></a></div></div>
          </div>
        </section>

        <section className="heritage-section section-pad">
          <div className="heritage-top"><div className="section-kicker"><span>05</span><span>ROOTED IN BURLESON, TEXAS</span></div><span className="heritage-year">1970 <i>—</i> TODAY</span></div>
          <div className="heritage-content"><h2>Experience built<br />on <em>care.</em></h2><div><p className="lead">A family business, grounded in personal service and a belief that every family deserves to be heard.</p><p>Since 1970, Burleson Monuments has served families through one of life's most meaningful decisions. We bring experience to the process, but always make room for what matters most: your loved one and your wishes.</p><a href="#contact" className="underlined-link">Meet with our team <Arrow /></a></div></div>
          <div className="heritage-bottom"><span>MORE THAN FIVE DECADES OF SERVICE</span><span>BURLESON MONUMENTS · TEXAS</span></div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="contact-copy"><div className="section-kicker"><span>06</span><span>WHEN YOU'RE READY</span></div><h2>Let's make room<br />for <em>your story.</em></h2><p>Whether you have a clear idea or don't know where to begin, we're here to listen and help you take the next step.</p><div className="contact-details"><a href="tel:8172952662">817.295.2662</a><a href="mailto:info@burlesonmonuments.com">info@burlesonmonuments.com</a><span>216 East Ellison St. · Burleson, TX 76028</span></div></div>
          <form className="contact-form" onSubmit={submitForm}>
            <span className="form-title">START A CONVERSATION</span>
            {formSent ? <div className="success-message"><strong>Thank you for reaching out.</strong><p>Your message is ready to be followed up. Please call us directly if you need immediate assistance.</p></div> : <>
              <label>Your name<input required name="name" placeholder="How should we address you?" /></label>
              <label>Email or phone<input required name="contact" placeholder="Your preferred contact" /></label>
              <label>How can we help?<textarea name="message" rows="3" placeholder="Tell us a little about what you're looking for..." /></label>
              <button className="button button-dark form-button" type="submit">Send an enquiry <Arrow /></button>
              <small>This demo form shows a confirmation only. Connect it to an email service to receive submissions.</small>
            </>}
          </form>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark"><i></i><i></i><i></i></span><span className="brand-name">BURLESON<span>MONUMENTS</span></span></a><p>Thoughtfully made memorials.<br />Personal service since 1970.</p><a className="back-top" href="#home">BACK TO TOP ↑</a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} BURLESON MONUMENTS</span><span>216 EAST ELLISON ST. · BURLESON, TX 76028</span><a href="tel:8172952662">817.295.2662</a></div>
      </footer>
    </div>
  );
}

export default App;