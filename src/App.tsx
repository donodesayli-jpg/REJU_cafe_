import { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Menu, X } from 'lucide-react';

AOS.init({ duration: 800, once: true });

type MenuItem = { name: string; price: number; desc?: string };

const menu: Record<string, MenuItem[]> = {
  Bowls: [
    { name: 'Reju Basket Bowl', price: 280, desc: 'Steamed rice, spiced veg fry, green beans, tomato, crackers, house chilli' },
    { name: 'Crispy Chicken Bowl', price: 340, desc: 'Fried chicken, sambal-style chilli, rice, pickled onion' },
    { name: 'Red Rice Veg Bowl', price: 300, desc: 'Red rice, fritters, carrot, beans, peanut crunch' },
    { name: 'Egg and Greens Bowl', price: 260, desc: 'Fried egg, stir-fried greens, rice, crackers' },
  ],
  'Grill and Share': [
    { name: 'The Reju Platter', price: 690, desc: 'Ribs, wings, onion rings, chips and three dips, serves 2 to 3' },
    { name: 'Sticky Ribs', price: 420, desc: 'Glazed ribs, fries, pickles' },
    { name: 'Smoky Wings', price: 320, desc: 'Six wings, chilli glaze, sesame' },
    { name: 'Loaded Fries', price: 220, desc: 'Cheese, herbs, chilli flakes' },
  ],
  Drinks: [
    { name: 'Orange Mint Cooler', price: 140 },
    { name: 'Filter Coffee', price: 110 },
    { name: 'Cold Brew', price: 170 },
    { name: 'Masala Chai', price: 80 },
  ],
  Sweets: [
    { name: 'Banana Fritters', price: 160 },
    { name: 'Brownie', price: 180 },
  ],
};

const IMG = {
  interior: 'https://images.pexels.com/photos/11264051/pexels-photo-11264051.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  interior2: 'https://images.pexels.com/photos/18721993/pexels-photo-18721993.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  lanterns: 'https://images.pexels.com/photos/30704064/pexels-photo-30704064.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  baskets: 'https://images.pexels.com/photos/6646262/pexels-photo-6646262.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  bowls: 'https://images.pexels.com/photos/35267281/pexels-photo-35267281.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  platter: 'https://images.pexels.com/photos/16014262/pexels-photo-16014262.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ribs: 'https://images.pexels.com/photos/9650087/pexels-photo-9650087.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  coffee: 'https://images.pexels.com/photos/13384965/pexels-photo-13384965.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  coffee2: 'https://images.pexels.com/photos/22608957/pexels-photo-22608957.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  flatlay: 'https://images.pexels.com/photos/8753672/pexels-photo-8753672.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

function Photo({ src, alt, className, pos }: { src: string; alt: string; className: string; pos?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} bg-[#1F4D3A]`}
        style={{ backgroundColor: '#1F4D3A' }}
      />
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      loading="lazy"
      className={`${className} object-cover ${pos ?? ''}`}
    />
  );
}

const navLinks = ['Menu', 'Story', 'Gallery', 'Visit'];

function Marquee({ items, reverse, forest }: { items: string[]; reverse?: boolean; forest?: boolean }) {
  const row = [...items, ...items, ...items];
  return (
    <div className={`overflow-hidden py-4 ${forest ? 'bg-forest text-cream' : 'bg-marigold text-ink'}`}>
      <div className={`marquee-track ${reverse ? 'reverse' : ''}`}>
        {row.map((t, i) => (
          <span key={i} className="font-display text-lg sm:text-xl whitespace-nowrap px-6">
            {t} <span className="text-coral"> *</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function MenuList({ title, items }: { title: string; items: MenuItem[] }) {
  return (
    <div className="border border-ink/15 bg-cream p-6 sm:p-8">
      <h3 className="font-display text-2xl text-forest font-semibold uppercase tracking-wide border-b border-marigold inline-block pb-1">
        {title}
      </h3>
      <ul className="mt-5 space-y-4">
        {items.map((item) => (
          <li key={item.name}>
            <div className="flex items-baseline">
              <span className="font-medium">{item.name}</span>
              <span className="dotted-leader" aria-hidden="true" />
              <span className="font-display text-coral whitespace-nowrap">Rs {item.price}</span>
            </div>
            {item.desc && <p className="text-sm text-ink/65 mt-0.5 leading-relaxed">{item.desc}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

const galleryTiles = [
  { src: IMG.interior, alt: 'Cafe interior with plants', pos: 'object-center', cls: 'col-span-2 row-span-2 h-full' },
  { src: IMG.baskets, alt: 'Rice bowls', pos: 'object-center', cls: 'h-44' },
  { src: IMG.platter, alt: 'Grill platter', pos: 'object-left', cls: 'h-44' },
  { src: IMG.coffee, alt: 'Coffee on wooden table', pos: 'object-center', cls: 'h-44' },
  { src: IMG.flatlay, alt: 'Food flat lay', pos: 'object-right', cls: 'h-44' },
  { src: IMG.ribs, alt: 'Ribs and fries', pos: 'object-center', cls: 'h-44' },
];

function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const field = 'mt-1 w-full bg-white/60 border border-ink/25 px-3 py-2 focus:outline-none focus:border-coral';

  if (submitted) {
    return (
      <div className="border border-forest bg-cream p-10 text-center">
        <p className="font-display text-3xl text-forest mb-2">Thank you!</p>
        <p className="text-ink/70">We'll keep a table ready. See you soon.</p>
      </div>
    );
  }

  return (
    <form
      className="border border-ink/15 bg-cream p-6 sm:p-8 space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block"><span className="text-sm font-medium">Name</span>
          <input required type="text" className={field} /></label>
        <label className="block"><span className="text-sm font-medium">Phone</span>
          <input required type="tel" className={field} /></label>
        <label className="block"><span className="text-sm font-medium">Date</span>
          <input required type="date" className={field} /></label>
        <label className="block"><span className="text-sm font-medium">Guests</span>
          <select required className={field}>
            {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}</option>)}
            <option value="7+">7 or more</option>
          </select></label>
      </div>
      <button type="submit" className="w-full bg-forest text-cream font-medium py-3 hover:bg-ink transition-colors duration-200">
        Submit
      </button>
    </form>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen">
      {/* 1. NAV */}
      <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur border-b border-ink/10">
        <nav className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <a href="#home" className="font-display font-bold text-2xl text-forest tracking-widest">REJU</a>
          <ul className="hidden md:flex gap-8 text-sm">
            {navLinks.map((l) => (
              <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-coral transition-colors duration-200">{l}</a></li>
            ))}
          </ul>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
        {open && (
          <ul className="md:hidden border-t border-ink/10 px-5 py-4 space-y-3 bg-cream">
            {navLinks.map((l) => (
              <li key={l}><a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="block py-1">{l}</a></li>
            ))}
          </ul>
        )}
      </header>

      <main>
        {/* 2. HERO */}
        <section id="home" className="relative h-screen min-h-[560px]">
          <Photo src={IMG.interior} alt="Inside REJU CAFE" className="absolute inset-0 w-full h-full" />
          <div className="absolute inset-0 bg-ink/55" />
          <div className="relative h-full max-w-6xl mx-auto px-5 flex flex-col justify-center">
            <h1 className="font-display text-cream text-5xl sm:text-7xl font-semibold leading-[1.1] max-w-3xl" data-aos="fade-up">
              Rice, fire and a lot of plants.
            </h1>
            <p className="text-cream/90 mt-5 text-lg sm:text-xl max-w-md" data-aos="fade-up" data-aos-delay="100">
              A little cafe in Nagpur where lunch takes its time.
            </p>
            <div className="flex flex-wrap gap-4 mt-9" data-aos="fade-up" data-aos-delay="200">
              <a href="#menu" className="bg-marigold text-ink px-8 py-3 font-medium hover:bg-cream transition-colors duration-200">See the menu</a>
              <a href="#visit" className="border border-cream/70 text-cream px-8 py-3 font-medium hover:bg-cream hover:text-ink transition-colors duration-200">Book a table</a>
            </div>
          </div>
        </section>

        {/* 3. MARQUEE 1 */}
        <Marquee forest items={['REJU CAFE', 'RICE BOWLS', 'GRILL AND SHARE', 'COLD BREW', 'NAGPUR']} />

        {/* 4. INTRO */}
        <section className="max-w-6xl mx-auto px-5 py-14">
          <div className="grid md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-5" data-aos="fade-right">
              <Photo src={IMG.baskets} alt="Rice bowl in a woven basket" className="w-full aspect-[3/4] -rotate-2 border border-ink/15" />
            </div>
            <div className="md:col-span-7" data-aos="fade-left" data-aos-delay="100">
              <p className="text-coral uppercase tracking-[0.2em] text-xs mb-3">From the kitchen</p>
              <h2 className="font-display text-3xl sm:text-5xl text-forest leading-[1.15] mb-5">Lunch in a basket</h2>
              <p className="leading-[1.7] text-ink/85">
                Our rice bowls come in woven baskets lined with banana leaf. Pick your base,
                add a curry or a fry, and finish it with our house chilli. It is a full meal
                and it never feels rushed.
              </p>
              <div className="grid grid-cols-3 gap-4 mt-10">
                {[
                  { n: '4', t: 'bowls' },
                  { n: '11 to 11', t: 'daily' },
                  { n: '1', t: 'secret chilli' },
                ].map((f) => (
                  <div key={f.t} className="border-t-2 border-marigold pt-3">
                    <p className="font-display text-2xl sm:text-3xl text-coral">{f.n}</p>
                    <p className="text-sm text-ink/70 mt-1">{f.t}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. MENU */}
        <section id="menu" className="border-y border-ink/10 bg-[#F5EDDD]">
          <div className="max-w-6xl mx-auto px-5 py-14">
            <h2 className="font-display text-3xl sm:text-4xl text-forest mb-8" data-aos="fade-up">Menu</h2>
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              <div className="space-y-8" data-aos="fade-right">
                <Photo src={IMG.platter} alt="Grill and share platter" className="w-full aspect-[16/10] rotate-2 border border-ink/15" />
                <MenuList title="Grill and Share" items={menu['Grill and Share']} />
              </div>
              <div className="space-y-8 lg:mt-12" data-aos="fade-left" data-aos-delay="100">
                <MenuList title="Bowls" items={menu.Bowls} />
                <div className="grid sm:grid-cols-2 gap-8">
                  <MenuList title="Drinks" items={menu.Drinks} />
                  <MenuList title="Sweets" items={menu.Sweets} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. MARQUEE 2 */}
        <Marquee reverse items={['FRESH EVERY MORNING', 'HOUSE CHILLI', 'PLANTS EVERYWHERE', 'COME HUNGRY']} />

        {/* 7. STORY */}
        <section id="story" className="max-w-6xl mx-auto px-5 py-14">
          <div className="grid md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-6 order-2 md:order-1" data-aos="fade-right">
              <p className="text-coral uppercase tracking-[0.2em] text-xs mb-3">Our Story</p>
              <h2 className="font-display text-3xl sm:text-4xl text-forest leading-[1.2] mb-5">Two friends, one borrowed grill</h2>
              <p className="leading-[1.7] text-ink/85">
                REJU started with two friends, a borrowed grill and a long argument about
                what a good lunch should be.
              </p>
              <blockquote className="font-display italic text-coral text-2xl sm:text-3xl leading-snug mt-8 border-l-4 border-marigold pl-5">
                We wanted a place where you could sit for two hours without anyone looking at the clock.
              </blockquote>
            </div>
            <div className="md:col-span-6 order-1 md:order-2" data-aos="fade-left" data-aos-delay="100">
              <Photo src={IMG.coffee2} alt="Coffee on a wooden table" className="w-full aspect-[4/3] rotate-2 border border-ink/15" />
            </div>
          </div>
        </section>

        {/* 8. GALLERY */}
        <section id="gallery" className="max-w-6xl mx-auto px-5 pb-14">
          <h2 className="font-display text-3xl sm:text-4xl text-forest mb-8" data-aos="fade-up">The room, the food</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryTiles.map((t, i) => (
              <div
                key={i}
                className={`overflow-hidden border border-ink/15 group ${t.cls}`}
                data-aos="zoom-in"
                data-aos-delay={(i % 4) * 100}
              >
                <Photo src={t.src} alt={t.alt} pos={t.pos} className="w-full h-full group-hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </section>

        {/* 9. VISIT */}
        <section id="visit" className="border-t border-ink/10 bg-[#F5EDDD]">
          <div className="max-w-6xl mx-auto px-5 py-14 grid md:grid-cols-2 gap-10 items-start">
            <div data-aos="fade-right">
              <h2 className="font-display text-3xl sm:text-4xl text-forest mb-8">Visit Us</h2>
              <dl className="space-y-5 text-ink/85">
                <div>
                  <dt className="text-coral text-xs uppercase tracking-[0.2em] mb-1">Address</dt>
                  <dd>[shop no, locality], Nagpur, Maharashtra</dd>
                </div>
                <div>
                  <dt className="text-coral text-xs uppercase tracking-[0.2em] mb-1">Hours</dt>
                  <dd>Wed to Mon 11 AM to 11 PM</dd>
                  <dd className="font-hand text-2xl text-coral mt-1 -rotate-1 inline-block">closed Tuesdays, we sleep too!</dd>
                </div>
                <div>
                  <dt className="text-coral text-xs uppercase tracking-[0.2em] mb-1">Phone</dt>
                  <dd>[your number]</dd>
                </div>
              </dl>
              <p className="mt-6 text-sm text-ink/60">
                No reservation needed on weekdays. For groups of 6 or more, please book.
              </p>
            </div>
            <div data-aos="fade-left" data-aos-delay="100">
              <h3 className="font-display text-2xl text-forest mb-6">Book a table</h3>
              <BookingForm />
            </div>
          </div>
        </section>
      </main>

      {/* 10. FOOTER */}
      <footer className="bg-forest text-cream py-14">
        <div className="max-w-6xl mx-auto px-5">
          <p className="font-display font-bold text-4xl sm:text-6xl tracking-wide" data-aos="fade-up">REJU CAFE</p>
          <ul className="flex flex-wrap gap-6 text-sm mt-6">
            {navLinks.map((l) => (
              <li key={l}><a href={`#${l.toLowerCase()}`} className="text-cream/80 hover:text-cream transition-colors duration-200">{l}</a></li>
            ))}
          </ul>
          <p className="text-cream/60 text-sm mt-8 border-t border-cream/20 pt-6">Made with a lot of chai.</p>
        </div>
      </footer>
    </div>
  );
}
