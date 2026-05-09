'use client';

import { motion } from 'framer-motion';

export default function HeroSection({ heroStats }) {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-70"
        poster="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1500&q=80"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="https://player.vimeo.com/external/321145554.sd.mp4?s=c732dd9da66a18b0d8a72f792ab1f6fca04a6002&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/20 to-slate-950/95" />
      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-5 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <p className="mb-6 text-sm uppercase tracking-[0.35em] text-amber-300/85">Luxury Lounge • Highway Icon • Viral Destination</p>
          <h1 className="text-5xl font-display font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">
            Melt Into The Experience
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-200/85 sm:text-lg">
            Luxury cafe vibes, gourmet food, and unforgettable moments on the Bangalore–Mysore highway.
          </p>
          <div className="mt-10 flex flex-col flex-wrap items-center justify-center gap-4 sm:flex-row">
            <a href="#menu" className="rounded-full border border-amber-300/35 bg-white/5 px-8 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:border-amber-300 hover:text-amber-300">
              Explore Menu
            </a>
            <a href="#reserve" className="rounded-full bg-amber-300 px-8 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-950 transition hover:-translate-y-0.5">
              Reserve Table
            </a>
            <a href="#contact" className="rounded-full border border-white/10 bg-white/5 px-8 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:border-amber-300 hover:text-amber-300">
              Order Now
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-5 text-sm text-white/70">
            {heroStats.map((stat) => (
              <span key={stat} className="rounded-full border border-white/10 bg-slate-950/50 px-4 py-2 backdrop-blur">
                {stat}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
