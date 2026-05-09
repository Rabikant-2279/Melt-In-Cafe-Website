'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import NavBar from '../components/NavBar';
import HeroSection from '../components/HeroSection';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Experience', href: '#experience' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

const menuItems = [
  { title: 'Chicken Steak Burger', subtitle: 'Juicy steak, artisan bun, truffle mayo.', price: '₹420', badge: 'Chef Special' },
  { title: 'Cappuccino Coffee', subtitle: 'Velvet crema with premium beans.', price: '₹180', badge: 'Bestseller' },
  { title: 'Alfredo Pasta', subtitle: 'Silky cream, parmesan, fresh herbs.', price: '₹520', badge: 'Luxury' },
  { title: 'Chicken Wings', subtitle: 'Crispy wings with smoky garlic dip.', price: '₹410', badge: 'Spicy' },
  { title: 'Garlic Bread', subtitle: 'Golden butter-toast with herbs.', price: '₹160', badge: 'Popular' },
  { title: 'French Fries', subtitle: 'Crisp, salted and perfectly seasoned.', price: '₹200', badge: 'Comfort' },
  { title: 'Fried Ice Cream', subtitle: 'Warm crunch meets cool cream.', price: '₹260', badge: 'Dessert' },
  { title: 'Veg Sandwich', subtitle: 'Fresh greens, cheese and crunch.', price: '₹240', badge: 'Classic' },
  { title: 'Cold Coffee', subtitle: 'Creamy chill for highway energy.', price: '₹220', badge: 'Signature' },
];

const experienceItems = [
  { icon: '🌙', title: 'Late Night Ambience', description: 'Neon glow, warm music and nights that linger.' },
  { icon: '🌿', title: 'Outdoor Seating', description: 'Open-air luxury with highway freshness.' },
  { icon: '🖼️', title: 'Wall Paintings', description: 'Instagrammable murals and premium style.' },
  { icon: '💑', title: 'Romantic Corners', description: 'Private nooks for couples and cozy vibes.' },
];

const galleryItems = [
  { label: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200&h=800&fit=crop' },
  { label: 'Coffee', image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1200&h=800&fit=crop' },
  { label: 'Fries', image: 'https://images.unsplash.com/photo-1585238341710-4dd0bd180fac?w=1200&h=800&fit=crop' },
  { label: 'Pizza', image: 'https://images.unsplash.com/photo-1566521515900-7578ef927835?w=1200&h=800&fit=crop' },
  { label: 'Desserts', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1200&h=800&fit=crop' },
  { label: 'Outdoor Nights', image: 'https://images.unsplash.com/photo-1552632346-d4cd5e4cbf9e?w=1200&h=800&fit=crop' },
];

const loveReasons = [
  '6700+ Happy Customers',
  'Viral Cafe Ambience',
  'Gourmet Food',
  'Outdoor Seating',
  'Luxury Coffee Experience',
  'Friendly Staff',
  'Night Vibes',
  'Instagrammable Spots',
];

const testimonials = [
  { quote: 'Good staff, good food, good ambience, good atmosphere.', author: 'Customer Review' },
  { quote: 'The chicken steak burger was absolutely amazing.', author: 'Google Review' },
  { quote: 'Melt In Cafe is an amazing place with cozy vibes and delicious food.', author: 'Hemanth Raj' },
];

const events = [
  { title: 'Birthday Scenes', description: 'Stylish celebrations with premium food and mood.' },
  { title: 'Group Hangouts', description: 'Vast seating, social energy and cinematic vibes.' },
  { title: 'Couples Evenings', description: 'Intimate corners with soft candlelit luxury.' },
  { title: 'College Meetups', description: 'Fun nights for students and highway pals.' },
];

const heroStats = ['4.1★ Google Rating', '6,700+ Reviews', '₹400–₹1600'];

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentTestimonial((value) => (value + 1) % testimonials.length);
    }, 7000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="relative overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute left-4 top-40 h-44 w-44 rounded-full bg-amber-500/15 blur-3xl" />
      <div className="pointer-events-none absolute right-10 top-24 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl" />
      <div className="pointer-events-none absolute left-10 bottom-28 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl" />

      <NavBar navItems={navItems} />
      <main className="relative pt-24">
        <HeroSection heroStats={heroStats} />

        <section id="about" className="fade-up border-t border-white/10 bg-slate-950/95 py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-6 rounded-[32px] border border-white/10 bg-slate-900/85 p-10 shadow-soft backdrop-blur-xl">
              <span className="text-sm uppercase tracking-[0.3em] text-amber-300/90">About Melt In Cafe</span>
              <h2 className="text-4xl font-display font-semibold tracking-tight text-white sm:text-5xl">
                More than a pit stop — a premium highway destination.
              </h2>
              <p className="max-w-2xl text-base leading-8 text-slate-200/80">
                Melt In Cafe is more than just a stop — it’s a destination. A place where travelers pause, friends gather, couples unwind, and food turns into memories.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  'Highway destination cafe',
                  'Outdoor seating & evening glow',
                  'Aesthetic interiors',
                  'Cozy amber lighting',
                  'Youthful social hangout',
                  'Family-friendly warmth',
                ].map((item) => (
                  <p key={item} className="text-base font-medium text-slate-100/90">
                    {item}
                  </p>
                ))}
              </div>
            </div>

            <div className="grid gap-6">
              <div className="aspect-[16/10] overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/80 shadow-soft">
                <img className="h-full w-full object-cover" src="https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=1200&q=80" alt="Cafe lounge" />
              </div>
              <div className="aspect-[16/10] overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/80 shadow-soft">
                <img className="h-full w-full object-cover" src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80" alt="Cozy cafe interior" />
              </div>
            </div>
          </div>
        </section>

        <section id="menu" className="fade-up py-24">
          <div className="mx-auto max-w-7xl px-5 text-center">
            <span className="text-sm uppercase tracking-[0.3em] text-amber-300/90">Signature Menu</span>
            <h2 className="mt-4 text-4xl font-display font-semibold tracking-tight text-white sm:text-5xl">
              The curated flavours that define Melt In Cafe.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-300/80">
              Gourmet classics with a premium highway twist. Each dish designed for sharing, clicking, and craving more.
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-7xl gap-6 px-5 sm:grid-cols-2 xl:grid-cols-3">
            {menuItems.map((item) => (
              <motion.article
                key={item.title}
                whileHover={{ y: -8 }}
                className="group overflow-hidden rounded-[28px] border border-white/10 bg-slate-900/85 p-8 shadow-soft transition"
              >
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-amber-300/10 px-4 py-2 text-xs uppercase tracking-[0.25em] text-amber-200">
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300/90">{item.subtitle}</p>
                <div className="mt-8 text-3xl font-semibold text-amber-300">{item.price}</div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="experience" className="fade-up border-t border-white/10 bg-slate-950/95 py-24">
          <div className="mx-auto max-w-7xl px-5 text-center">
            <span className="text-sm uppercase tracking-[0.3em] text-amber-300/90">Experience</span>
            <h2 className="mt-4 text-4xl font-display font-semibold tracking-tight text-white sm:text-5xl">
              A cinematic night destination that feels alive.
            </h2>
          </div>
          <div className="mx-auto mt-12 grid max-w-7xl gap-6 px-5 sm:grid-cols-2 xl:grid-cols-4">
            {experienceItems.map((item) => (
              <article key={item.title} className="rounded-[28px] border border-white/10 bg-slate-900/85 p-8 text-center shadow-soft transition hover:-translate-y-2">
                <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/5 text-3xl">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300/80">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="gallery" className="fade-up py-24">
          <div className="mx-auto max-w-7xl px-5 text-center">
            <span className="text-sm uppercase tracking-[0.3em] text-amber-300/90">Instagram Gallery</span>
            <h2 className="mt-4 text-4xl font-display font-semibold tracking-tight text-white sm:text-5xl">
              Street-style snapshots of our premium cafe life.
            </h2>
          </div>
          <div className="mx-auto mt-12 grid max-w-7xl gap-5 px-5 sm:grid-cols-2 xl:grid-cols-3">
            {galleryItems.map((item) => (
              <div
                key={item.label}
                className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-900/85 shadow-soft"
              >
                <img src={item.image} alt={item.label} className="h-[320px] w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <span className="absolute left-5 bottom-5 text-xl font-semibold text-white">{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="fade-up border-t border-white/10 bg-slate-950/95 py-24">
          <div className="mx-auto max-w-7xl px-5 text-center">
            <span className="text-sm uppercase tracking-[0.3em] text-amber-300/90">Why People Love Us</span>
            <h2 className="mt-4 text-4xl font-display font-semibold tracking-tight text-white sm:text-5xl">
              The premium local legend on NH 275.
            </h2>
          </div>
          <div className="mx-auto mt-12 grid max-w-7xl gap-6 px-5 sm:grid-cols-2 xl:grid-cols-4">
            {loveReasons.map((reason) => (
              <article key={reason} className="rounded-[28px] border border-white/10 bg-slate-900/85 p-8 shadow-soft transition hover:-translate-y-2">
                <h3 className="text-xl font-semibold text-white">{reason}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300/80">Trusted by highway travelers and the Bangalore youth crowd.</p>
              </article>
            ))}
          </div>
        </section>

        <section id="reviews" className="fade-up py-24">
          <div className="mx-auto max-w-7xl px-5 text-center">
            <span className="text-sm uppercase tracking-[0.3em] text-amber-300/90">Testimonials</span>
            <h2 className="mt-4 text-4xl font-display font-semibold tracking-tight text-white sm:text-5xl">
              Real review-inspired moments.
            </h2>
          </div>
          <div className="mx-auto mt-12 max-w-4xl px-5">
            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/85 p-10 shadow-soft">
              {testimonials.map((item, index) => (
                <div
                  key={item.author}
                  className={`transition-opacity duration-500 ${index === currentTestimonial ? 'opacity-100' : 'opacity-0'} ${index === currentTestimonial ? 'relative' : 'absolute'} inset-0`}
                >
                  <p className="text-2xl leading-9 text-slate-100">“{item.quote}”</p>
                  <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">— {item.author}</p>
                </div>
              ))}
              <div className="mt-10 flex items-center justify-center gap-4">
                <button
                  onClick={() => setCurrentTestimonial((value) => (value - 1 + testimonials.length) % testimonials.length)}
                  className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-white/10"
                >
                  Previous
                </button>
                <button
                  onClick={() => setCurrentTestimonial((value) => (value + 1) % testimonials.length)}
                  className="rounded-full bg-amber-300 px-5 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-slate-950 transition hover:-translate-y-0.5"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="fade-up border-t border-white/10 bg-slate-950/95 py-24">
          <div className="mx-auto max-w-7xl px-5 grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="rounded-[32px] border border-white/10 bg-slate-900/85 p-10 shadow-soft">
              <span className="text-sm uppercase tracking-[0.3em] text-amber-300/90">Night Experience</span>
              <h2 className="mt-4 text-4xl font-display font-semibold tracking-tight text-white sm:text-5xl">
                Where Nights Feel Premium
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300/80">
                A destination for night rides, long drives, late evening coffee, date nights and weekend chillouts.
              </p>
              <ul className="mt-6 space-y-3 text-base text-slate-200/80">
                {['Late-night highway energy', 'Dim luxe lighting', 'Coffee and desserts after sundown', 'Social nights for groups and couples'].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 inline-block text-amber-300">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/85 shadow-soft">
              <img className="h-full w-full object-cover" src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&q=80" alt="Night cafe scene" />
            </div>
          </div>
        </section>

        <section className="fade-up py-24">
          <div className="mx-auto max-w-7xl px-5 text-center">
            <span className="text-sm uppercase tracking-[0.3em] text-amber-300/90">Party & Events</span>
            <h2 className="mt-4 text-4xl font-display font-semibold tracking-tight text-white sm:text-5xl">
              Celebrations that feel elevated.
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-slate-300/80">
              Birthdays, group hangouts, college meetups, couple evenings and premium highway break experiences.
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-7xl gap-6 px-5 sm:grid-cols-2 xl:grid-cols-4">
            {events.map((event) => (
              <article key={event.title} className="rounded-[28px] border border-white/10 bg-slate-900/85 p-8 shadow-soft transition hover:-translate-y-2">
                <h3 className="text-xl font-semibold text-white">{event.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300/80">{event.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a href="#reserve" className="inline-flex rounded-full bg-amber-300 px-10 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-950 transition hover:-translate-y-0.5">
              Book Your Celebration
            </a>
          </div>
        </section>

        <section id="contact" className="fade-up border-t border-white/10 bg-slate-950/95 py-24">
          <div className="mx-auto max-w-7xl px-5 grid gap-10 lg:grid-cols-2">
            <div className="rounded-[32px] border border-white/10 bg-slate-900/85 p-10 shadow-soft">
              <span className="text-sm uppercase tracking-[0.3em] text-amber-300/90">Location</span>
              <h2 className="mt-4 text-4xl font-display font-semibold tracking-tight text-white sm:text-5xl">
                Find us on NH 275, Ramanagara
              </h2>
              <div className="mt-6 space-y-4 text-base leading-8 text-slate-300/80">
                <p>Madhapura Gate, NH 275, Ramanagara, Karnataka 562128</p>
                <p><span className="font-semibold text-white">Phone:</span> +91 96209 57025</p>
                <p><span className="font-semibold text-white">Open:</span> 10:00 AM - 12:30 AM daily</p>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="https://maps.app.goo.gl/LYKcJzQrPfvLVVgq9" target="_blank" rel="noreferrer" className="inline-flex rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                  Directions
                </a>
                <a href="https://wa.me/919620957025" target="_blank" rel="noreferrer" className="inline-flex rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5">
                  WhatsApp Now
                </a>
              </div>
            </div>
            <div id="reserve" className="rounded-[32px] border border-white/10 bg-slate-900/85 p-10 shadow-soft">
              <span className="text-sm uppercase tracking-[0.3em] text-amber-300/90">Online Booking</span>
              <h2 className="mt-4 text-4xl font-display font-semibold tracking-tight text-white sm:text-5xl">
                Reserve a premium table
              </h2>
              <form className="mt-8 space-y-5">
                <label className="block text-sm uppercase tracking-[0.18em] text-slate-300">Name</label>
                <input className="w-full rounded-3xl border border-white/10 bg-slate-950/60 px-5 py-4 text-white outline-none transition focus:border-amber-300/80" type="text" placeholder="Your name" />
                <label className="block text-sm uppercase tracking-[0.18em] text-slate-300">Phone</label>
                <input className="w-full rounded-3xl border border-white/10 bg-slate-950/60 px-5 py-4 text-white outline-none transition focus:border-amber-300/80" type="tel" placeholder="+91 98xxxxxx" />
                <label className="block text-sm uppercase tracking-[0.18em] text-slate-300">Date & Time</label>
                <input className="w-full rounded-3xl border border-white/10 bg-slate-950/60 px-5 py-4 text-white outline-none transition focus:border-amber-300/80" type="datetime-local" />
                <label className="block text-sm uppercase tracking-[0.18em] text-slate-300">Guests</label>
                <select className="w-full rounded-3xl border border-white/10 bg-slate-950/60 px-5 py-4 text-white outline-none transition focus:border-amber-300/80">
                  <option>2 People</option>
                  <option>4 People</option>
                  <option>6 People</option>
                  <option>8+ People</option>
                </select>
                <button type="button" className="w-full rounded-full bg-amber-300 px-6 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-950 transition hover:-translate-y-0.5">
                  Submit Booking
                </button>
              </form>
            </div>
          </div>
          <div className="mt-10 overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/85 shadow-soft">
            <iframe
              className="h-[420px] w-full"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3914.2338548659006!2d77.29761337461005!3d12.67749329115482!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae0f5a2b2f1d9d%3A0x242e642e08d187d3!2sMelt%20In%20Cafe!5e0!3m2!1sen!2sin!4v1710000000000"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-slate-950/95 py-12 text-slate-300">
        <div className="mx-auto max-w-7xl px-5">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.3em] text-amber-300/90">Melt In Cafe</p>
              <p className="text-xl font-semibold text-white">Food. Vibes. Memories.</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-amber-300/90">Navigation</p>
              <ul className="mt-4 space-y-3 text-sm">
                {navItems.slice(0, 4).map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="transition hover:text-white">{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-amber-300/90">Contact</p>
              <p className="mt-4 text-sm">+91 96209 57025</p>
              <p className="text-sm">Madhapura Gate, NH 275, Ramanagara</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-amber-300/90">Social</p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm">
                <a href="#" className="transition hover:text-white">FB</a>
                <a href="#" className="transition hover:text-white">IG</a>
                <a href="#" className="transition hover:text-white">YT</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <a href="https://wa.me/919620957025" className="fixed right-5 bottom-24 z-50 rounded-full bg-slate-950/95 px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white shadow-glow transition hover:-translate-y-0.5">
        WhatsApp
      </a>
      <a href="#reserve" className="fixed right-5 bottom-5 z-50 rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-950 shadow-glow transition hover:-translate-y-0.5">
        Reserve Table
      </a>
    </div>
  );
}
