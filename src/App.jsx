import { useEffect, useState } from 'react'
import { Menu as MenuIcon, X } from 'lucide-react'
import matchaLatte from './assets/photos/matcha-latte.jpg'
import espressoPour from './assets/photos/espresso-pour.jpg'
import almondCroissant from './assets/photos/almond-croissant.jpg'

const nav = [['Home', 'home'], ['Menu', 'menu'], ['Our Story', 'story'], ['Our Space', 'space'], ['Visit Us', 'visit']]
const products = [
  { category: 'Coffee', name: 'Espresso', note: 'Rich, balanced, beautifully simple.', price: 'RM8' },
  { category: 'Coffee', name: 'Americano', note: 'Deep espresso, softened with water.', price: 'RM10' },
  { category: 'Coffee', name: 'Café Latte', note: 'Silky steamed milk, a little latte art.', price: 'RM13' },
  { category: 'Coffee', name: 'Spanish Latte', note: 'A sweet, creamy little indulgence.', price: 'RM15' },
  { category: 'Coffee', name: 'Caramel Macchiato', note: 'Espresso, vanilla and caramel drizzle.', price: 'RM15' },
  { category: 'Non-coffee', name: 'Matcha Latte', note: 'Bright, earthy matcha whisked smooth.', price: 'RM15' },
  { category: 'Freshly baked', name: 'Butter Croissant', note: 'Golden, flaky layers baked each morning.', price: 'RM9' },
  { category: 'Freshly baked', name: 'Chocolate Danish', note: 'Buttery pastry with a chocolate heart.', price: 'RM12' },
]
const reviews = [
  ['“One of my favourite spots to unwind. The latte is always lovely, and the atmosphere makes you want to stay a little longer.”', 'Sarah L.'],
  ['“Beautiful coffee, friendly people, and the best croissants. Definitely coming back!”', 'Daniel K.'],
  ['“A perfect little café for slow mornings and catching up with friends. Everything feels so thoughtfully done.”', 'Aina R.'],
]
const NewTab = () => <span className="visually-hidden"> (opens in a new tab)</span>

function Brand({ light = false }) { return <a className={`brand ${light ? 'brand-light' : ''}`} href="#home" aria-label="Brew and Bloom home"><span className="brand-mark">b<span>&</span>b</span><span className="brand-name">brew <i>&</i> bloom</span></a> }
function Navbar() {
  const [open, setOpen] = useState(false), [scrolled, setScrolled] = useState(false)
  useEffect(() => { const fn = () => setScrolled(window.scrollY > 24); fn(); window.addEventListener('scroll', fn, { passive: true }); return () => window.removeEventListener('scroll', fn) }, [])
  return <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
    <p className="nav-banner">Open daily in Kuala Lumpur. Weekdays 8am to 8pm, weekends 9am to 9pm.</p>
    <div className="nav-inner container"><Brand />
      <nav className={open ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">{nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}<a className="nav-cta" href="#visit" onClick={() => setOpen(false)}>Find Us</a></nav>
      <button type="button" className="menu-toggle" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={24} /> : <MenuIcon size={24} />}</button>
    </div>
  </header>
}
function Reveal({ children, className = '', as: Tag = 'div', ...rest }) { const [ref, setRef] = useState(null); useEffect(() => { if (!ref) return; const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { ref.classList.add('visible'); observer.disconnect() } }, { threshold: 0.12 }); observer.observe(ref); return () => observer.disconnect() }, [ref]); return <Tag ref={setRef} className={`reveal ${className}`} {...rest}>{children}</Tag> }

function Hero() {
  return <section className="hero" id="home">
    <figure className="hero-photo" data-slot="hero" data-alt="Your own photograph of a drink on a Brew & Bloom table, landscape, calm space on the left"><img src={matchaLatte} width="1920" height="1080" alt="A matcha latte with a rosetta, on a wooden table" fetchPriority="high" /></figure>
    <div className="container hero-stage"><div className="hero-plate">
      <h1>Good Coffee.<br />Slow Moments.<br />Beautiful Days.</h1>
      <p className="lead">Thoughtfully brewed coffee, fresh bakes, and a little space to slow down.</p>
      <div className="hero-actions"><a className="btn" href="#menu">Explore Our Menu</a><a className="text-link" href="#visit">Visit Our Café</a></div>
    </div></div>
  </section>
}
function MenuSection() {
  return <section className="menu-section" id="menu">
    <div className="container head-split"><h2>A Little Something for Every Mood.</h2><p className="lead">From your first morning espresso to an afternoon matcha, find something worth slowing down for.</p></div>
    <ul className="rail" tabIndex={0} aria-label="The menu">{products.map((p) => <li key={p.name} className="dish"><h3>{p.name}</h3><p>{p.note}</p><div className="dish-foot"><span>{p.category}</span><span className="dish-price num">{p.price}</span></div></li>)}</ul>
    <div className="container menu-foot"><p>Good things are made fresh, every day.</p><p>Prices in MYR. Dine-in and takeaway.</p></div>
  </section>
}
function Story() {
  return <section className="story" id="story"><div className="container grid-12">
    <Reveal as="figure" className="story-figure"><div className="story-photo" data-slot="story" data-alt="Your barista at work behind the bar, portrait"><img src={espressoPour} width="1920" height="2876" alt="Espresso pouring from a chrome machine into two glass cups" loading="lazy" /></div><figcaption>A little care in every pour.</figcaption></Reveal>
    <div className="story-copy">
      <h2>More Than Coffee.<br />It’s a Feeling.</h2>
      <p>We believe the best moments are often the simplest. A freshly brewed cup, a familiar face, a quiet corner, or an unexpected conversation.</p>
      <p>Brew & Bloom was created to bring these moments together. A place to pause, reconnect, and appreciate the little things.</p>
      <a className="text-link" href="#philosophy">The things we believe</a>
      <p className="story-signoff"><span className="signoff-mark" aria-hidden="true">b<span>&</span>b</span>Slow down, stay awhile.</p>
    </div>
  </div></section>
}
function Philosophy() {
  const items = [['Thoughtfully Sourced', 'We carefully select our coffee beans to bring out the best in every cup.'], ['Crafted with Care', 'Every drink is prepared with attention, patience, and a love for the little details.'], ['A Space to Unwind', 'A welcoming space where you can pause, recharge, and enjoy the moment.']]
  return <section className="philosophy on-field" id="philosophy"><div className="container grid-12">
    <div className="philosophy-intro"><h2>Good Things Take Time.</h2><p className="lead">It’s the little things, done with care, that make an ordinary day feel special.</p></div>
    <ol className="pillar-list">{items.map(([title, text]) => <li className="pillar" key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
  </div></section>
}
function Space() {
  return <section className="space-section" id="space"><div className="container">
    <div className="head-split"><h2>A Space That Feels Like Yours.</h2><p className="lead">Come for a quick coffee, a slow afternoon of work, or a catch-up with friends.</p></div>
    <Reveal as="figure" className="space-figure"><div className="space-photo" data-slot="space" data-alt="Your café interior: the room, its tables and window light, landscape"><img src={almondCroissant} width="1920" height="1446" alt="An almond croissant on a plate at a wooden café table" loading="lazy" /></div><figcaption>Find your favourite corner.</figcaption></Reveal>
  </div></section>
}
function Testimonials() {
  return <section className="testimonials"><div className="container grid-12">
    <h2 className="words-head">Little Moments, Lovely Words.</h2>
    {reviews.map(([quote, name], i) => <figure className={`review ${i === 0 ? 'review-lead' : ''}`} key={name}><blockquote><p>{quote}</p></blockquote><figcaption>{name}</figcaption></figure>)}
  </div></section>
}
function Visit() {
  return <section className="visit" id="visit"><div className="container grid-12">
    <div className="visit-copy">
      <h2>We’ll Save You a Seat.</h2>
      <p className="lead">Come by for your favourite cup, stay for the atmosphere, and make yourself at home.</p>
      <a className="btn" href="https://www.google.com/maps/search/?api=1&query=Kuala+Lumpur%2C+Malaysia" target="_blank" rel="noreferrer">Get Directions<NewTab /></a>
    </div>
    <dl className="visit-details">
      <div className="visit-row"><dt>Find us</dt><dd><p>Kuala Lumpur, Malaysia</p><a href="https://www.google.com/maps/search/?api=1&query=Kuala+Lumpur%2C+Malaysia" target="_blank" rel="noreferrer">View on map<NewTab /></a></dd></div>
      <div className="visit-row"><dt>Open daily</dt><dd><table className="hours"><tbody><tr><th scope="row">Monday to Friday</th><td className="num">8am to 8pm</td></tr><tr><th scope="row">Saturday and Sunday</th><td className="num">9am to 9pm</td></tr></tbody></table></dd></div>
      <div className="visit-row"><dt>Say hello</dt><dd><p><a href="mailto:hello@brewandbloom.example">hello@brewandbloom.example</a></p><p><a href="https://instagram.com/brewandbloom" target="_blank" rel="noreferrer">@brewandbloom on Instagram<NewTab /></a></p></dd></div>
    </dl>
    <p className="visit-note">Drop in, take a breath. We’ll put the kettle on.</p>
  </div></section>
}
function Footer() {
  return <footer className="footer on-field"><div className="container">
    <div className="footer-mast"><Brand light /><p>A little pause in every cup.</p></div>
    <div className="footer-links">
      <nav aria-label="Footer navigation">{nav.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
      <div className="footer-connect"><a href="https://instagram.com/brewandbloom" target="_blank" rel="noreferrer">@brewandbloom<NewTab /></a><a href="mailto:hello@brewandbloom.example">hello@brewandbloom.example</a></div>
      <a href="#home" className="back-top">Back to the top</a>
    </div>
    <div className="footer-bottom"><p>© 2026 Brew & Bloom. Made for slow moments, in Kuala Lumpur.</p>
      <p data-credits>Photographs: <a href="https://commons.wikimedia.org/wiki/File:Matcha_tea_latte_with_rosetta_latte_art.jpg">Irvan Ary Maulana</a> (CC BY-SA 4.0), <a href="https://commons.wikimedia.org/wiki/File:Espresso_coffee_pouring_from_retro_espresso_machine.jpg">Shixart1985</a> (CC BY 2.0), <a href="https://commons.wikimedia.org/wiki/File:Almond_croissant_-_Workshop_Coffee_Lab_2025-06-27.jpg">Andy Li</a> (CC0), via Wikimedia Commons.</p></div>
  </div></footer>
}

export default function App() { return <><a className="skip" href="#main">Skip to content</a><Navbar /><main id="main"><Hero /><MenuSection /><Story /><Philosophy /><Space /><Testimonials /><Visit /></main><Footer /></> }
