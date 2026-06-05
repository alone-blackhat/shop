import React, { useState } from "react";
import { MapPin, Navigation, Map, Compass, ArrowRight } from "lucide-react";

interface Showroom {
  city: string;
  location: string;
  hours: string;
  coordinates: { x: number; y: number }; // Percentage points on map vector grid
  phone: string;
}

const SHOWROOMS: Showroom[] = [
  {
    city: "Chennai Experience Centré",
    location: "4A Alpha Avenue, Dr. Radhakrishnan Salai, Mylapore, Chennai, Tamil Nadu 600004",
    hours: "09:30 AM - 08:30 PM IST",
    phone: "+91 98765 43210",
    coordinates: { x: 55, y: 78 },
  },
  {
    city: "Mumbai Luxury Boutique",
    location: "88 Orchid Galleria, Linking Road, Bandra West, Mumbai, Maharashtra 400050",
    hours: "10:00 AM - 09:00 PM IST",
    phone: "+91 22 4567 8901",
    coordinates: { x: 38, y: 62 },
  },
  {
    city: "Bengaluru Wellness Oasis",
    location: "1002 Lavender Arcade, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038",
    hours: "10:00 AM - 08:30 PM IST",
    phone: "+91 80 1234 5678",
    coordinates: { x: 50, y: 73 },
  }
];

export default function GoogleMapsMock() {
  const [selectedShowroom, setSelectedShowroom] = useState<Showroom>(SHOWROOMS[0]);
  const [directionsActive, setDirectionsActive] = useState(false);

  return (
    <div className="w-full relative bg-white border border-stone-200 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row text-stone-800">
      
      {/* 1. Showroom selector details sidebar */}
      <div className="lg:w-2/5 p-6 md:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-stone-100 bg-[#fdfbf7] relative z-10">
        <div>
          <div className="flex items-center gap-1.5 text-amber-600 font-mono text-[10px] uppercase tracking-widest mb-3 font-bold">
            <Compass className="w-4 h-4 text-amber-500" /> GlowCare Showrooms
          </div>
          <h3 className="font-display font-bold text-stone-900 text-3xl tracking-tight mb-2">Our Experience Boutiques</h3>
          <p className="text-stone-500 text-sm leading-relaxed mb-6">
            Step into our premium sensory lounges. Receive custom personalized skincare analysis and sample our collection of organic therapeutic extracts.
          </p>

          <div className="space-y-3">
            {SHOWROOMS.map((showroom) => {
              const isActive = selectedShowroom.city === showroom.city;
              return (
                <button
                  key={showroom.city}
                  onClick={() => {
                    setSelectedShowroom(showroom);
                    setDirectionsActive(false);
                  }}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                    isActive
                      ? "bg-white border-amber-500 shadow-md shadow-amber-900/5 translate-x-1"
                      : "bg-white/45 border-stone-200 hover:border-stone-300"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg mt-0.5 ${isActive ? "bg-amber-100 text-amber-800" : "bg-stone-50 text-stone-400"}`}>
                      <MapPin className="w-4 h-4 text-amber-700" />
                    </div>
                    <div>
                      <h4 className={`font-sans font-bold text-sm ${isActive ? "text-stone-950" : "text-stone-700"}`}>{showroom.city}</h4>
                      <p className="text-stone-400 text-[10px] font-mono mt-0.5 tracking-wider uppercase font-medium">{showroom.hours}</p>
                    </div>
                  </div>
                  <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${isActive ? "text-amber-600 translate-x-1" : "text-stone-400"}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Showroom Detailed Coordinates */}
        <div className="mt-8 pt-6 border-t border-stone-100 font-sans">
          <p className="font-mono text-[9px] tracking-widest text-stone-400 uppercase mb-2">Boutique Address</p>
          <p className="text-stone-800 text-sm tracking-wide font-medium leading-relaxed">{selectedShowroom.location}</p>
          <p className="text-amber-700 text-xs font-sans font-semibold mt-2">Support Helpline: {selectedShowroom.phone}</p>
          
          <button
            onClick={() => setDirectionsActive(prev => !prev)}
            className="mt-6 w-full py-3 bg-stone-900 hover:bg-stone-850 text-white text-xs tracking-widest font-mono uppercase font-semibold rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all shadow"
          >
            <Navigation className={`w-3.5 h-3.5 ${directionsActive ? "text-amber-400 animate-spin" : "text-amber-300"}`} />
            {directionsActive ? "Mapping Safe Route..." : "Get Live Directions"}
          </button>
        </div>
      </div>

      {/* 2. Vector Map representation */}
      <div className="flex-1 relative min-h-[300px] md:min-h-[420px] bg-[#fbf9f4] flex items-center justify-center overflow-hidden">
        
        {/* Coordinate dot grid background */}
        <div className="absolute inset-0 bg-[radial-gradient(#e5e5e5_1.2px,transparent_1.2px)] [background-size:24px_24px] opacity-60 pointer-events-none" />

        {/* Dynamic Stylized vector grid map */}
        <div className="absolute inset-6 rounded-2xl border border-stone-200 bg-white/70 flex items-center justify-center">
          
          {/* Aesthetic grid rings */}
          <div className="absolute w-[220px] h-[220px] rounded-full border border-stone-100 flex items-center justify-center">
            <div className="w-[140px] h-[140px] rounded-full border border-stone-100/50" />
          </div>

          <div className="absolute w-[360px] h-[360px] rounded-full border border-dashed border-stone-200/50" />

          {/* Abstract Country boundaries representing India map representation */}
          <svg className="absolute inset-0 w-full h-full opacity-40 select-none pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
            {/* Outline of Indian Peninsula */}
            <path d="M 30 15 L 50 10 L 60 12 L 65 24 L 54 38 L 48 55 L 42 70 L 48 83 L 52 87 L 54 90 L 52 92 L 48 83 L 38 72 L 32 58 L 26 44 Z" fill="none" stroke="#d4af37" strokeWidth="1.2" strokeDasharray="3 3" />
          </svg>

          {/* Showroom Coordinates Pin placement */}
          {SHOWROOMS.map((showroom) => {
            const isActive = selectedShowroom.city === showroom.city;
            return (
              <button
                key={showroom.city}
                onClick={() => {
                  setSelectedShowroom(showroom);
                  setDirectionsActive(false);
                }}
                className="absolute transition-all duration-500 cursor-pointer group"
                style={{ left: `${showroom.coordinates.x}%`, top: `${showroom.coordinates.y}%` }}
              >
                {/* Active vector pulse ring */}
                <span className={`absolute -inset-2.5 rounded-full transition-all ${
                  isActive ? "bg-amber-500/10 pointer-events-none animate-ping" : "group-hover:bg-[#fdfbf7]"
                }`} />
                
                <div className={`relative px-2 py-2 rounded-full border shadow-md flex items-center justify-center transition-all ${
                  isActive 
                    ? "bg-gradient-to-r from-amber-400 to-amber-600 border-amber-300 text-white scale-125 z-40" 
                    : "bg-white border-stone-200 text-stone-500 group-hover:scale-110 group-hover:text-stone-800 z-10"
                }`}>
                  <MapPin className="w-3.5 h-3.5" />
                </div>

                {/* City name text label tag */}
                <div className={`absolute left-1/2 -translate-x-1/2 mt-1.5 px-2 py-0.5 rounded-md border text-[9px] font-mono whitespace-nowrap transition-all duration-300 tracking-wider shadow-md ${
                  isActive 
                    ? "bg-stone-900 border-stone-800 text-amber-400 opacity-100 translate-y-0 scale-100 font-bold" 
                    : "bg-white border-stone-100 text-stone-400 opacity-0 -translate-y-1 scale-95 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100"
                }`}>
                  {showroom.city.split(" ")[0]}
                </div>
              </button>
            );
          })}

          {/* Vector Direction Lines if user clicks "Get Directions" */}
          {directionsActive && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#d97706" stopOpacity="0.8" />
                </linearGradient>
              </defs>
              {/* Route from Chennai Experience Centre to custom endpoint */}
              <path
                d={`M 75 18 Q 80 50 ${selectedShowroom.coordinates.x} ${selectedShowroom.coordinates.y}`}
                fill="none"
                stroke="url(#line-gradient)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                className="animate-[dash_6s_linear_infinite]"
                style={{ strokeDashoffset: 100 }}
              />
              <circle cx="75" cy="18" r="4.5" fill="#10b981" />
              <text x="68" y="15" fill="#10b981" className="font-mono text-[7px] tracking-wide font-bold" textAnchor="end">GPS ACTIVE (CHENNAI HQ)</text>
            </svg>
          )}
        </div>

        {/* Global aesthetic overlays */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-stone-250/20 flex items-center gap-1.5 font-mono text-[9px] tracking-widest text-stone-500 select-none shadow-sm">
          <Map className="w-3.5 h-3.5 text-amber-500" /> LIVE GEOLOCATION BOUTIQUES
        </div>

        {directionsActive && (
          <div className="absolute bottom-4 left-4 bg-stone-900 border border-stone-800 px-3 py-1.5 rounded-lg shadow-xl animate-fade-in-up font-sans flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-amber-300 font-bold">
              Chennai Route Verified Ready
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
