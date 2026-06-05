import React, { useState } from "react";
import { Search, Package, Navigation, CheckCircle, Truck, MapPin, CalendarDays } from "lucide-react";
import { Order } from "../types";

export default function OrderTracker() {
  const [queryString, setQueryString] = useState("");
  const [activeTracking, setActiveTracking] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);

    if (!queryString.trim()) {
      setActiveTracking(null);
      return;
    }

    const code = queryString.trim().toUpperCase().replace("#", "");

    // 1. Search in localStorage glowcare_orders
    const savedOrdersStr = localStorage.getItem("glowcare_orders");
    if (savedOrdersStr) {
      try {
        const savedOrders = JSON.parse(savedOrdersStr);
        const matched = savedOrders.find((ord: any) => 
          ord.id.toUpperCase().replace("#", "") === code ||
          ord.tracking?.toUpperCase() === code
        );
        if (matched) {
          // Format matched order to match the Order interface
          const formattedOrder: Order = {
            id: matched.id.startsWith("#") ? matched.id : `#${matched.id}`,
            items: [], // empty or dummy items representable
            totalAmount: matched.amount,
            shippingAddress: {
              fullName: matched.shippingAddress?.fullName || "Sowndhar P.",
              email: matched.shippingAddress?.email || "sowndharp24@gmail.com",
              address: matched.shippingAddress?.address || "4A Alpha Avenue, Dr. Radhakrishnan Salai",
              city: matched.shippingAddress?.city || "Chennai, Tamil Nadu",
              postalCode: matched.shippingAddress?.postalCode || "600004",
              country: matched.shippingAddress?.country || "India",
            },
            paymentMethod: matched.paymentMethod || "GlowCare Secure Card Pay",
            status: matched.status || "In Transit",
            estimatedDelivery: matched.estimatedDelivery || "June 08, 2026",
            trackingNumber: matched.tracking || code,
            date: matched.date || "June 04, 2026",
            timeline: matched.timeline || [
              {
                title: "Order Placed & Confirmed",
                desc: "Secure payment finalized; GlowCare specialists approved item allocation.",
                date: matched.date || "June 04, 2026",
                done: true,
              },
              {
                title: "In Transit",
                desc: "Package dispatched via Blue Dart Express courier partner.",
                date: matched.date || "June 04, 2026",
                done: true,
              }
            ]
          };
          setActiveTracking(formattedOrder);
          return;
        }
      } catch (err) {
        console.error("Error reading saved orders for tracking", err);
      }
    }

    // 2. Default mock lookup fallback
    if (code === "GLOW9210" || code === "9210" || code === "GLOW-9210") {
      const mockOrder: Order = {
        id: "#GLOW-9210",
        items: [],
        totalAmount: 44.00,
        shippingAddress: {
          fullName: "Sowndhar P.",
          email: "sowndharp24@gmail.com",
          address: "4A Alpha Avenue, Dr. Radhakrishnan Salai",
          city: "Chennai, Tamil Nadu",
          postalCode: "600004",
          country: "India",
        },
        paymentMethod: "GlowCare Secure Card Pay",
        status: "Delivered",
        estimatedDelivery: "May 30, 2026",
        trackingNumber: "GLOW9210",
        date: "May 28, 2026",
        timeline: [
          { title: "Order Placed & Confirmed", desc: "Approved and prepared.", date: "May 28 - 09:00 AM", done: true },
          { title: "Delivered & Signed", desc: "Handed over safely.", date: "May 30 - 12:30 PM", done: true }
        ]
      };
      setActiveTracking(mockOrder);
      return;
    }

    if (code === "GLOW8921" || code === "8921" || code === "GLOW-8921") {
      const mockOrder: Order = {
        id: "#GLOW-8921",
        items: [],
        totalAmount: 53.00,
        shippingAddress: {
          fullName: "Sowndhar P.",
          email: "sowndharp24@gmail.com",
          address: "4A Alpha Avenue, Dr. Radhakrishnan Salai",
          city: "Chennai, Tamil Nadu",
          postalCode: "600004",
          country: "India",
        },
        paymentMethod: "GlowCare Secure Card Pay",
        status: "In Transit",
        estimatedDelivery: "June 07, 2026",
        trackingNumber: "GLOW8921",
        date: "June 04, 2026",
        timeline: [
          { title: "Order Placed & Confirmed", desc: "Approved.", date: "June 04 - 09:00 AM", done: true },
          { title: "In Transit", desc: "Dispatched from hub.", date: "June 05 - 11:30 AM", done: true }
        ]
      };
      setActiveTracking(mockOrder);
      return;
    }

    // Otherwise, generic dynamic mock based on that code to maintain smooth simulation
    const mockOrder: Order = {
      id: `#${code}`,
      items: [],
      totalAmount: 124.00,
      shippingAddress: {
        fullName: "Sowndhar P.",
        email: "sowndharp24@gmail.com",
        address: "4A Alpha Avenue, Dr. Radhakrishnan Salai",
        city: "Chennai, Tamil Nadu",
        postalCode: "600004",
        country: "India",
      },
      paymentMethod: "GlowCare Secure Card Pay",
      status: "In Transit",
      estimatedDelivery: "June 08, 2026",
      trackingNumber: code,
      date: "June 04, 2026",
      timeline: [
        {
          title: "Order Placed & Confirmed",
          desc: "Secure payment finalized; GlowCare apothecary specialists approved item allocation.",
          date: "June 04, 2026 - 08:30 AM",
          done: true,
        },
        {
          title: "Premium Gift Packaging Finished",
          desc: "Your beauty care essentials are nestled in biodegradable tissue paper inside our custom gold-gilded box.",
          date: "June 04, 2026 - 11:15 AM",
          done: true,
        },
        {
          title: "Handed over to Express Courier",
          desc: "Package dispatched via Blue Dart Express, departed Chennai Main Hub transit sorting center.",
          date: "June 05, 2026 - 14:00 PM (Est)",
          done: true,
        },
        {
          title: "Out for Domestic Local Delivery",
          desc: "Assigned to courier partner for final direct route delivery to your address.",
          date: "June 08, 2026 - 09:00 AM (Est)",
          done: false,
        },
        {
          title: "Delivered & Signed",
          desc: "Safe destination handoff completed with premium fragrance gift packaging intact.",
          date: "June 08, 2026 - 12:30 PM (Est)",
          done: false,
        }
      ],
    };

    setActiveTracking(mockOrder);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-8 bg-white border border-stone-200 rounded-3xl shadow-xl relative overflow-hidden font-sans text-stone-800">
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
        <Truck className="w-48 h-48 text-[#aa841e]" />
      </div>

      <div className="relative z-10 text-center max-w-xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-200 bg-amber-50 text-amber-800 font-mono text-[10px] tracking-widest uppercase mb-4 font-bold">
          <Navigation className="w-3.5 h-3.5 animate-pulse text-amber-600" /> GlowCare Express Delivery
        </div>
        <h3 className="text-3xl font-display font-bold text-stone-900 tracking-tight mb-2">Track Your Shipment</h3>
        <p className="text-stone-500 text-sm">
          Enter your GlowCare reference code or transaction token to check real-time Blue Dart logistics status and courier checkpoints.
        </p>
      </div>

      <form onSubmit={handleTrackSubmit} className="max-w-md mx-auto mb-12 flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-stone-400 font-mono pointer-events-none" />
          <input
            type="text"
            value={queryString}
            onChange={(e) => setQueryString(e.target.value)}
            placeholder="e.g. GLOW-8921"
            className="w-full bg-white hover:bg-stone-50 focus:bg-white border border-stone-200 focus:border-amber-500 focus:outline-none rounded-xl pl-11 pr-4 py-3.5 text-sm text-stone-800 placeholder-stone-400 font-mono font-medium tracking-wide transition-colors"
          />
        </div>
        <button
          type="submit"
          className="px-6 py-3.5 bg-stone-900 hover:bg-stone-800 active:scale-95 text-white font-sans font-semibold text-xs tracking-widest uppercase rounded-xl cursor-pointer shadow transition-all flex items-center justify-center gap-1.5 border border-stone-800"
        >
          Track Package
        </button>
      </form>

      {searched && activeTracking && (
        <div className="border border-stone-100 bg-stone-50/50 rounded-2xl p-5 md:p-8 animate-fade-in space-y-8">
          
          {/* Header Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-6 border-b border-stone-100">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800 mt-1 shrink-0">
                <Package className="w-5 h-5 text-amber-700" />
              </div>
              <div>
                <p className="text-[9px] font-mono text-stone-400 uppercase tracking-widest">Routing ID</p>
                <h4 className="text-stone-900 text-sm font-mono font-bold mt-0.5">{activeTracking.id}</h4>
                <p className="text-emerald-600 text-[11px] font-semibold mt-1">Status: In Hand Transit</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-pink-100 text-pink-800 mt-1 shrink-0">
                <CalendarDays className="w-5 h-5 text-pink-700" />
              </div>
              <div>
                <p className="text-[9px] font-mono text-stone-400 uppercase tracking-widest">Estimated Delivery</p>
                <h4 className="text-stone-900 text-sm font-sans font-bold mt-0.5">{activeTracking.estimatedDelivery}</h4>
                <p className="text-stone-500 text-[10px] font-mono mt-1">Carrier: GlowCare Courier Hub</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-amber-50 text-amber-800 mt-1 shrink-0">
                <MapPin className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-[9px] font-mono text-stone-400 uppercase tracking-widest">Shipping Destination</p>
                <h4 className="text-stone-900 text-sm font-semibold mt-0.5 leading-tight">
                  {activeTracking.shippingAddress.fullName}
                </h4>
                <p className="text-stone-500 text-xs mt-0.5 truncate">{activeTracking.shippingAddress.city}, {activeTracking.shippingAddress.country}</p>
              </div>
            </div>
          </div>

          {/* Timeline Progress */}
          <div>
            <h5 className="font-mono text-[9px] tracking-widest text-stone-400 uppercase mb-6 font-bold">Delivery Milestones</h5>
            <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-stone-200">
              
              {activeTracking.timeline.map((step, idx) => {
                return (
                  <div key={idx} className="relative flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6 group">
                    {/* Circle indicators */}
                    <div className="absolute -left-[27px] sm:-left-[29px] top-1 z-10 flex items-center justify-center">
                      {step.done ? (
                        <div className="w-6 h-6 rounded-full bg-amber-500 border border-amber-300 flex items-center justify-center text-white text-xs scale-100 group-hover:scale-110 transition-all">
                          <CheckCircle className="w-4.5 h-4.5 text-white" />
                        </div>
                      ) : (
                        <div className="w-6 h-6 rounded-full bg-white border-2 border-stone-200 flex items-center justify-center" />
                      )}
                    </div>

                    <div className="flex-1">
                      <h4 className={`text-sm font-sans font-bold tracking-wide ${step.done ? "text-stone-900" : "text-stone-400"}`}>
                        {step.title}
                      </h4>
                      <p className={`text-xs mt-1 leading-relaxed ${step.done ? "text-stone-600" : "text-stone-400"}`}>
                        {step.desc}
                      </p>
                    </div>

                    <div className="sm:text-right">
                      <span className={`text-[10px] font-mono tracking-widest uppercase font-semibold ${step.done ? "text-amber-700" : "text-stone-300"}`}>
                        {step.date}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {searched && !activeTracking && (
        <div className="border border-stone-150 bg-stone-50/50 rounded-2xl p-8 text-center animate-fade-in font-sans">
          <p className="text-stone-500 text-sm">
            We found no active order or logistics records with that code. Please ensure it matches the invoice token, or contact our Support Assistant below.
          </p>
        </div>
      )}
    </div>
  );
}
