import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Euro, ShieldCheck, Zap, Car, TrendingUp, Users, Scale, Code, MapPin, HeartHandshake } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  const [turnover, setTurnover] = useState(5000);
  
  const traditionalNet = turnover * 0.75;
  const equiteNet = turnover - 150;
  const extraIncome = equiteNet - traditionalNet;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-amber-500/30 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tighter text-white">
            Équité<span className="text-amber-500">.</span>
          </div>
          <div className="flex items-center gap-6">
            <Link to="/pitch-deck" className="text-sm text-zinc-400 hover:text-white transition-colors">
              Investor Deck
            </Link>
            <button className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold rounded-full text-sm transition-colors">
              Join Waitlist
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-sm font-medium mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            Launching in Paris • Berline & Airport
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 text-white max-w-5xl mx-auto leading-tight"
          >
            Stop giving away 25%. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
              Keep 100% of your fares.
            </span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-zinc-400 mb-12 max-w-2xl mx-auto font-light"
          >
            A flat €150/month subscription. No hidden fees. No algorithmic wage discrimination. You drive, you earn.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded-full text-lg transition-colors flex items-center justify-center gap-2">
              Become a Founding Driver <ArrowRight className="w-5 h-5" />
            </button>
            <p className="text-zinc-500 text-sm sm:ml-4">First 500 drivers get 3 months free.</p>
          </motion.div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-24 px-6 bg-zinc-900/30 border-y border-zinc-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Calculate Your Extra Income</h2>
            <p className="text-zinc-400 text-lg">See exactly how much more you take home with our SaaS model.</p>
          </div>

          <div className="max-w-4xl mx-auto bg-zinc-900 border border-zinc-800 rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="mb-12">
              <div className="flex justify-between items-end mb-4">
                <label className="text-zinc-300 font-medium">Monthly Turnover (Gross)</label>
                <span className="text-3xl font-bold text-white">€{turnover.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="1000" 
                max="12000" 
                step="500"
                value={turnover}
                onChange={(e) => setTurnover(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <div className="flex justify-between text-zinc-500 text-sm mt-2 font-mono">
                <span>€1,000</span>
                <span>€12,000</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800">
                <h3 className="text-zinc-400 mb-6 font-medium">Traditional App (25% Fee)</h3>
                <div className="space-y-4">
                  <div className="flex justify-between text-zinc-300">
                    <span>Commission Paid</span>
                    <span className="text-red-400">-€{(turnover * 0.25).toLocaleString()}</span>
                  </div>
                  <div className="h-px w-full bg-zinc-800" />
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-100 font-medium">Your Net Pay</span>
                    <span className="text-2xl font-bold text-white">€{traditionalNet.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-amber-500/10 border border-amber-500/30 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/20 blur-3xl rounded-full" />
                <h3 className="text-amber-500 mb-6 font-medium relative z-10">Équité (Flat Fee)</h3>
                <div className="space-y-4 relative z-10">
                  <div className="flex justify-between text-zinc-300">
                    <span>Subscription Fee</span>
                    <span className="text-amber-500">-€150</span>
                  </div>
                  <div className="h-px w-full bg-amber-500/20" />
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-100 font-medium">Your Net Pay</span>
                    <span className="text-3xl font-bold text-white">€{equiteNet.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-center">
              <p className="text-emerald-400 text-lg">
                You earn <strong className="text-2xl font-bold text-emerald-300">+€{extraIncome.toLocaleString()}</strong> more every month with Équité.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive Features Grid */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">A Platform Built for Drivers</h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">We've completely re-engineered the ride-hailing model to put the power, transparency, and profits back in your hands.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Euro, title: '0% Commission', desc: 'Pay a flat €150/month subscription. Keep 100% of every fare you drive. No hidden fees or surprise deductions.', link: null },
              { icon: Scale, title: 'No Wage Discrimination', desc: 'Prices are standard and transparent. We never take a dynamic cut or use shadow pricing to lower your earnings.', link: null },
              { icon: Code, title: 'Open-Source Matching', desc: 'Our dispatch algorithm is public. You can verify exactly how rides are distributed fairly, ending the "black box" era.', link: '/open-source' },
              { icon: MapPin, title: 'Paris Berline & Airports', desc: 'Focused exclusively on the high-end Parisian market and lucrative airport transfers. Quality over quantity.', link: null },
              { icon: Zap, title: 'Instant Payouts', desc: 'Integrated directly with Stripe Connect. Your earnings go directly to your bank account instantly.', link: null },
              { icon: Users, title: 'High Rider Demand', desc: 'Because we take 0%, riders pay 10-15% less than competitors, guaranteeing high ride volume and loyalty.', link: null },
            ].map((feature, i) => (
              feature.link ? (
                <Link key={i} to={feature.link} className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 hover:border-amber-500/30 transition-colors block group">
                  <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center mb-6 group-hover:bg-amber-500/10 transition-colors">
                    <feature.icon className="w-6 h-6 text-amber-500" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                    {feature.title} <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-amber-500" />
                  </h3>
                  <p className="text-zinc-400 leading-relaxed">{feature.desc}</p>
                </Link>
              ) : (
                <div key={i} className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 hover:border-amber-500/30 transition-colors">
                  <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center mb-6">
                    <feature.icon className="w-6 h-6 text-amber-500" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{feature.desc}</p>
                </div>
              )
            ))}
          </div>
        </div>
      </section>

      {/* Dual Value Proposition Section */}
      <section className="py-24 px-6 bg-zinc-900/30 border-y border-zinc-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">Why will riders choose Équité?</h2>
              <p className="text-xl text-zinc-400 mb-8 leading-relaxed">
                A common question from drivers is: <em className="text-zinc-300">"If I'm keeping 100%, will there be enough riders?"</em>
              </p>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                    <TrendingUp className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">10-15% Cheaper for Riders</h4>
                    <p className="text-zinc-400">Because we don't take a 25% cut, we can lower the price for the rider while still increasing your net payout. It's a win-win.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0">
                    <HeartHandshake className="w-5 h-5 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">The Ethical Choice</h4>
                    <p className="text-zinc-400">Riders are increasingly aware of gig-economy exploitation. Équité offers them a premium service where they know the driver is treated fairly.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-transparent rounded-3xl blur-2xl" />
              <div className="relative bg-zinc-950 border border-zinc-800 rounded-3xl p-8 shadow-2xl">
                <div className="flex items-center justify-between mb-8 pb-8 border-b border-zinc-800">
                  <div className="text-center flex-1">
                    <p className="text-zinc-500 text-sm mb-1">Rider Pays</p>
                    <p className="text-3xl font-bold text-white">€45.00</p>
                    <p className="text-emerald-400 text-xs mt-1">10% less than Uber</p>
                  </div>
                  <div className="w-px h-16 bg-zinc-800 mx-4" />
                  <div className="text-center flex-1">
                    <p className="text-zinc-500 text-sm mb-1">You Earn</p>
                    <p className="text-3xl font-bold text-amber-500">€45.00</p>
                    <p className="text-amber-500/70 text-xs mt-1">100% of the fare</p>
                  </div>
                </div>
                <p className="text-center text-zinc-400 text-sm">
                  Traditional apps charge the rider €50 and pay you €37.50. <br/>
                  <strong className="text-white">We fix the math.</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-amber-500/5" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl font-bold text-white mb-8">Ready to take back control?</h2>
          <p className="text-xl text-zinc-400 mb-10">Join the waitlist today. The first 500 drivers in Paris get their first 3 months completely free.</p>
          <button className="px-10 py-5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded-full text-xl transition-colors shadow-[0_0_40px_rgba(245,158,11,0.3)]">
            Join the Founding 500
          </button>
        </div>
      </section>
    </div>
  );
}
