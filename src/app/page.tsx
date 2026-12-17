'use client';

import React, { useState } from 'react';

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const features = [
    { icon: '⚡', title: 'Lightning Fast', desc: 'Experience powerful performance and faster workflows for your entire team.' },
    { icon: '🔒', title: 'Secure Platform', desc: 'Keep your business data protected with modern security standards.' },
    { icon: '📊', title: 'Smart Analytics', desc: 'Turn your business data into meaningful insights and decisions.' },
    { icon: '🤝', title: 'Team Collaboration', desc: 'Bring your team together and work efficiently from anywhere.' },
    { icon: '🎯', title: 'Goal Tracking', desc: 'Track your progress and achieve your business goals with ease.' },
    { icon: '🔄', title: 'Easy Automation', desc: 'Automate repetitive tasks and spend more time growing your business.' },
  ];

  const plans = [
    { name: 'Starter', price: '$0', desc: 'Perfect for getting started.', items: ['Basic dashboard', 'Up to 3 projects', 'Basic analytics', 'Email support'] },
    { name: 'Professional', price: '$19', desc: 'For growing businesses.', items: ['Everything in Starter', 'Unlimited projects', 'Advanced analytics', 'Priority support'], popular: true },
    { name: 'Enterprise', price: '$49', desc: 'For teams that need more.', items: ['Everything in Pro', 'Team collaboration', 'Custom reports', 'Dedicated support'] },
  ];

  const faqs = [
    { q: 'What is Vexora?', a: 'Vexora is a modern productivity platform designed to help businesses manage projects, understand performance and work smarter.' },
    { q: 'Can I start for free?', a: 'Yes! You can start with our free Starter plan and explore the platform.' },
    { q: 'Can I upgrade my plan later?', a: 'Yes. You can choose a different plan as your business grows.' },
    { q: 'Is Vexora mobile friendly?', a: 'Yes. The website is designed to work on desktops, tablets and mobile devices.' },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#090817] text-white">

      {/* NAVIGATION */}
      <nav className="relative z-20 border-b border-white/10 bg-[#090817]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="flex items-center gap-2 text-2xl font-extrabold tracking-tight">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 text-white text-xl shadow-lg">
              V
            </span>
            <span className="text-violet-400">VEXORA</span>
          </a>

          <div className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
            <a href="#home" className="hover:text-violet-400">Home</a>
            <a href="#features" className="hover:text-violet-400">Features</a>
            <a href="#pricing" className="hover:text-violet-400">Pricing</a>
            <a href="#faq" className="hover:text-violet-400">FAQ</a>
          </div>

          <button onClick={() => setModalOpen(true)}
            className="hidden rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold transition hover:bg-violet-500 md:block">
            Get Started →
          </button>

          <button onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl md:hidden" aria-label="Toggle navigation">
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        {menuOpen && (
          <div className="flex flex-col gap-5 border-t border-white/10 bg-[#100e24] px-6 py-6 md:hidden">
            <a onClick={() => setMenuOpen(false)} href="#home">Home</a>
            <a onClick={() => setMenuOpen(false)} href="#features">Features</a>
            <a onClick={() => setMenuOpen(false)} href="#pricing">Pricing</a>
            <a onClick={() => setMenuOpen(false)} href="#faq">FAQ</a>
            <button onClick={() => { setMenuOpen(false); setModalOpen(true); }}
              className="rounded-full bg-violet-600 px-5 py-3">Get Started</button>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="home" className="relative px-6 pb-24 pt-24 text-center md:pt-32">
        <div className="pointer-events-none absolute left-1/2 top-0 -z-0 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-700/25 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl">
          <span className="inline-block rounded-full border border-violet-400/30 bg-violet-500/10 px-5 py-2 text-sm text-violet-300">
            ✨ The future of business productivity
          </span>

          <h1 className="mt-8 text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">
            Work Smarter.
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent">
              Grow Faster.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            Manage your business, simplify your workflow and achieve more with Vexora
            One powerful platform. Endless possibilities.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button onClick={() => {
              document.getElementById("pricing")?.scrollIntoView({
                behavior: "smooth"
              });
            }}     
                     
              className="rounded-full bg-violet-600 px-8 py-4 font-semibold shadow-lg shadow-violet-600/30 transition hover:-translate-y-1 hover:bg-violet-500">
              Start for Free →
            </button>
            <a href="#features"
              className="rounded-full border border-white/20 px-8 py-4 font-semibold transition hover:border-violet-400 hover:bg-white/5">
              Explore Features
            </a>
          </div>

          <p className="mt-5 text-xs text-gray-500">✓ No credit card required &nbsp; ✓ Easy to use</p>
        </div>

        {/* DASHBOARD PREVIEW */}
        <div className="relative mx-auto mt-20 max-w-5xl rounded-2xl border border-violet-400/30 bg-gradient-to-br from-violet-500/15 to-indigo-500/5 p-2 shadow-2xl shadow-violet-900/30">
          <div className="rounded-xl border border-white/10 bg-[#111025] p-5 text-left md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
              <div>
                <p className="text-sm text-gray-400">Welcome back 👋</p>
                <h2 className="mt-1 text-xl font-bold">Business Overview</h2>
              </div>
              <span className="rounded-lg bg-violet-500/15 px-4 py-2 text-xs text-violet-300">● Live Dashboard</span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                { label: 'Total Revenue', value: '$24,500', change: '+12.5%' },
                { label: 'Active Projects', value: '48', change: '+8.2%' },
                { label: 'Team Members', value: '126', change: '+5.4%' },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-sm text-gray-400">{item.label}</p>
                  <p className="mt-3 text-2xl font-bold">{item.value}</p>
                  <p className="mt-2 text-xs text-emerald-400">↗ {item.change} this month</p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.04] p-5">
              <div className="flex justify-between">
                <p className="font-semibold">Growth Overview</p>
                <span className="text-xs text-gray-400">Last 7 months</span>
              </div>
              <div className="mt-7 flex h-36 items-end justify-around gap-3">
                {[35, 55, 42, 75, 60, 90, 70, 100, 82, 95, 72, 100].map((height, i) => (
                  <div key={i} style={{ height: `${height}%` }}
                    className="w-full rounded-t-md bg-gradient-to-t from-violet-700 to-fuchsia-400 transition hover:opacity-70" />
                ))}
              </div>
              <div className="mt-3 flex justify-between text-xs text-gray-500">
                <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="bg-[#100e24] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">Our Features</span>
            <h2 className="mt-4 text-3xl font-bold md:text-5xl">Everything you need to succeed</h2>
            <p className="mx-auto mt-5 max-w-xl text-gray-400">Powerful tools designed to make your everyday work easier and more productive.</p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition duration-300 hover:-translate-y-2 hover:border-violet-400/60 hover:bg-violet-500/[0.08]">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-violet-500/15 text-3xl transition group-hover:scale-110">
                  {feature.icon}
                </div>
                <h3 className="mt-6 text-xl font-bold">{feature.title}</h3>
                <p className="mt-3 leading-7 text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl rounded-3xl border border-violet-400/20 bg-gradient-to-r from-violet-900/50 to-indigo-900/40 px-8 py-16 text-center">
          <span className="text-4xl">🚀</span>
          <h2 className="mt-6 text-3xl font-bold md:text-5xl">Ready to transform your workflow?</h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-300">Take your productivity to the next level. Start building something amazing with Vexora.</p>
          <button onClick={() => setModalOpen(true)}
            className="mt-8 rounded-full bg-white px-8 py-4 font-bold text-violet-900 transition hover:-translate-y-1 hover:bg-violet-100">
            Get Started Today →
          </button>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="bg-[#100e24] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">Pricing Plans</span>
            <h2 className="mt-4 text-3xl font-bold md:text-5xl">Simple pricing. Powerful results.</h2>
            <p className="mt-5 text-gray-400">Choose the plan that works best for you.</p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {plans.map((plan) => (
              <div key={plan.name}
                className={`relative rounded-2xl border p-8 transition hover:-translate-y-2 ${
                  plan.popular ? 'border-violet-400 bg-violet-600/15 shadow-xl shadow-violet-900/20' : 'border-white/10 bg-white/[0.03]'
                }`}>
                {plan.popular && <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-violet-500 px-5 py-2 text-xs font-bold">MOST POPULAR</span>}
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="mt-2 text-sm text-gray-400">{plan.desc}</p>
                <p className="mt-7 text-5xl font-extrabold">{plan.price}<span className="text-sm font-normal text-gray-400"> /month</span></p>
                <button onClick={() => setModalOpen(true)}
                  className={`mt-8 w-full rounded-full py-3 font-semibold transition ${
                    plan.popular ? 'bg-violet-500 hover:bg-violet-400' : 'border border-white/20 hover:bg-white/10'
                  }`}>
                  Choose Plan
                </button>
                <div className="mt-8 space-y-4">
                  {plan.items.map((item) => (
                    <p key={item} className="text-sm text-gray-300"> <span className="mr-2 text-emerald-400">✓</span>{item}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">Testimonials</span>
            <h2 className="mt-4 text-3xl font-bold md:text-5xl">Loved by productive teams</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { name: 'Alex Morgan', role: 'Startup Founder', quote: 'Vexora made managing our projects so much easier. Everything is in one place.' },
              { name: 'Sarah Johnson', role: 'Product Manager', quote: 'The analytics and collaboration features help our team stay focused and organized.' },
              { name: 'David Lee', role: 'Business Owner', quote: 'A simple and powerful platform. It has made our daily workflow much smoother.' },
            ].map((person) => (
              <div key={person.name} className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
                <p className="text-xl text-yellow-400">★★★★★</p>
                <p className="mt-5 leading-7 text-gray-300">"{person.quote}"</p>
                <div className="mt-7 border-t border-white/10 pt-5">
                  <p className="font-bold">{person.name}</p>
                  <p className="mt-1 text-sm text-gray-500">{person.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-[#100e24] px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">FAQ</span>
            <h2 className="mt-4 text-3xl font-bold md:text-5xl">Frequently asked questions</h2>
          </div>
          <div className="mt-12 space-y-4">
            {faqs.map((faq, i) => (
              <div key={faq.q} className="rounded-xl border border-white/10 bg-white/[0.03]">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left font-semibold">
                  {faq.q}
                  <span className="text-xl text-violet-400">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && <p className="px-6 pb-6 leading-7 text-gray-400">{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">
          <div>
            <a href="#" className="text-2xl font-extrabold"><span className="text-violet-400">VEXORA</span></a>
            <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">Helping businesses work smarter, grow faster and achieve more.</p>
          </div>
          <div className="flex flex-wrap gap-7 text-sm text-gray-400">
            <a href="#home" className="hover:text-violet-400">Home</a>
            <a href="#features" className="hover:text-violet-400">Features</a>
            <a href="#pricing" className="hover:text-violet-400">Pricing</a>
            <a href="#faq" className="hover:text-violet-400">FAQ</a>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-center text-xs text-gray-500">
          © 2026 Vexora. All rights reserved. Built with Next.js and Tailwind CSS.
        </div>
      </footer>

      {/* GET STARTED MODAL */}
      {modalOpen && (
        <div onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-5 backdrop-blur-sm">
          <div onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-violet-400/30 bg-[#17142c] p-8 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Welcome to Vexora!</h2>
              <button onClick={() => setModalOpen(false)} className="text-2xl text-gray-400" aria-label="Close modal">×</button>
            </div>
            <p className="mt-4 leading-7 text-gray-400">Your smarter workflow starts here. Explore our features and choose a plan that fits your needs.</p>
            <button onClick={() => setModalOpen(false)}
              className="mt-7 w-full rounded-full bg-violet-600 py-3 font-semibold hover:bg-violet-500">
              Let's Get Started
            </button>
          </div>
        </div>
      )}
    </main>
  );
}