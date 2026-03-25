import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Code2, ShieldCheck, Scale, CheckCircle2 } from 'lucide-react';

export default function OpenSource() {
  const algorithmCode = `/**
 * Équité Open-Source Dispatch & Pricing Algorithm
 * ----------------------------------------------
 * Our promise: No shadow pricing. No algorithmic wage discrimination.
 * Pure, transparent math.
 */

interface Location { lat: number; lng: number; }
interface RideRequest { pickup: Location; dropoff: Location; type: 'BERLINE'; }
interface Driver { id: string; location: Location; status: 'AVAILABLE' | 'BUSY'; }

// ------------------------------------------------------------------------
// 1. TRANSPARENT PRICING ENGINE
// ------------------------------------------------------------------------
export function calculateFare(distanceKm: number, timeMinutes: number): number {
  const BASE_FARE = 15.00;     // Premium Berline base fare
  const RATE_PER_KM = 2.50;    // Standard distance rate
  const RATE_PER_MIN = 0.50;   // Standard time rate
  
  // The rider pays this exact amount. The driver receives this exact amount.
  // Équité takes €0.00.
  const totalFare = BASE_FARE + (distanceKm * RATE_PER_KM) + (timeMinutes * RATE_PER_MIN);
  
  return Math.round(totalFare * 100) / 100; // Round to 2 decimals
}

// ------------------------------------------------------------------------
// 2. FAIR MATCHING ENGINE
// ------------------------------------------------------------------------
export async function dispatchRide(
  request: RideRequest, 
  activeDrivers: Driver[]
): Promise<Driver | null> {
  
  // STEP 1: Filter strictly by availability.
  const availableDrivers = activeDrivers.filter(d => d.status === 'AVAILABLE');

  if (availableDrivers.length === 0) return null;

  // STEP 2: Calculate true distance/ETA to pickup.
  const driversWithDistance = availableDrivers.map(driver => {
    const distanceToPickup = calculateHaversineDistance(driver.location, request.pickup);
    return { driver, distanceToPickup };
  });

  // STEP 3: Sort STRICTLY by proximity.
  // ❌ We DO NOT factor in acceptance rates.
  // ❌ We DO NOT factor in past earnings.
  // ❌ We DO NOT use AI to predict who will accept a lower fare.
  driversWithDistance.sort((a, b) => a.distanceToPickup - b.distanceToPickup);

  // STEP 4: Dispatch to the closest driver.
  return driversWithDistance[0].driver;
}

// Helper: Standard Haversine formula for geospatial distance
function calculateHaversineDistance(loc1: Location, loc2: Location): number {
  const R = 6371; // Earth radius in KM
  const dLat = (loc2.lat - loc1.lat) * (Math.PI / 180);
  const dLng = (loc2.lng - loc1.lng) * (Math.PI / 180);
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(loc1.lat * (Math.PI / 180)) * Math.cos(loc2.lat * (Math.PI / 180)) * 
    Math.sin(dLng/2) * Math.sin(dLng/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}
`;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-amber-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
          <div className="text-xl font-bold tracking-tighter text-white">
            Équité<span className="text-amber-500">.</span>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-sm font-medium mb-6"
          >
            <Code2 className="w-4 h-4" />
            Open-Source Transparency
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold tracking-tighter mb-6 text-white"
          >
            The Algorithm.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-zinc-400"
          >
            Traditional ride-hailing apps use "black box" AI to manipulate prices and dispatching. We use simple, fair, open-source math.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Code Editor View */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 rounded-2xl overflow-hidden border border-zinc-800 bg-[#0d0d0d] shadow-2xl"
          >
            <div className="flex items-center px-4 py-3 border-b border-zinc-800 bg-zinc-900/50">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-amber-500/20 border border-amber-500/50" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/20 border border-emerald-500/50" />
              </div>
              <div className="mx-auto text-xs font-mono text-zinc-500">src/algorithm/matchingEngine.ts</div>
            </div>
            <div className="p-6 overflow-x-auto">
              <pre className="text-sm font-mono leading-relaxed">
                <code className="text-zinc-300">
                  {algorithmCode.split('\n').map((line, i) => {
                    // Simple syntax highlighting simulation
                    let highlightedLine = line
                      .replace(/export function|async function|function|interface|const|return|if/g, match => `<span class="text-amber-500">${match}</span>`)
                      .replace(/number|string|boolean|Promise/g, match => `<span class="text-emerald-400">${match}</span>`)
                      .replace(/\/\/.*/g, match => `<span class="text-zinc-500">${match}</span>`)
                      .replace(/\/\*\*[\s\S]*?\*\//g, match => `<span class="text-zinc-500">${match}</span>`);
                    
                    return (
                      <div key={i} className="table-row">
                        <span className="table-cell text-zinc-700 pr-6 select-none text-right w-8">{i + 1}</span>
                        <span className="table-cell" dangerouslySetInnerHTML={{ __html: highlightedLine }} />
                      </div>
                    );
                  })}
                </code>
              </pre>
            </div>
          </motion.div>

          {/* Explanations */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-8"
          >
            <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4">
                <Scale className="w-5 h-5 text-emerald-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No Wage Discrimination</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Other apps analyze your driving history to calculate the lowest possible fare you might accept. Équité uses a strict, unchangeable formula: Base + Distance + Time.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5 text-amber-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Proximity-Only Dispatch</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                We do not punish drivers for declining rides. The algorithm strictly sorts by physical distance (ETA). The closest driver always gets the request first.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-5 h-5 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">100% Verifiable</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                By publishing our core matching and pricing logic, we allow drivers, regulators, and riders to verify that our marketplace is truly equitable.
              </p>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
