import React, { useState } from "react";
import { User, Shield, CreditCard, Check, Settings, MapPin, Edit3, ShoppingBag } from "lucide-react";
import FlipkartOrders from "./FlipkartOrders";

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  tier: "Signature Gold" | "Glow VIP Elite" | "Radiant Diamond";
  walletBalance: number;
}

interface AccountDashboardProps {
  currency?: "USD" | "INR";
  USD_TO_INR?: number;
}

export default function AccountDashboard({ currency = "INR", USD_TO_INR = 83 }: AccountDashboardProps) {
  const formatPrice = (usdAmount: number) => {
    if (currency === "INR") {
      const inrAmount = Math.round(usdAmount * USD_TO_INR);
      return `₹${inrAmount.toLocaleString("en-IN")}`;
    }
    return `$${usdAmount.toFixed(usdAmount % 1 === 0 ? 0 : 2)}`;
  };

  const [activeSubTab, setActiveSubTab] = useState<"orders" | "profile">("orders");
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState<UserProfile>({
    name: "Sowndhar P.",
    email: "sowndharp24@gmail.com",
    phone: "+91 98401 23456",
    address: "4A Alpha Avenue, Dr. Radhakrishnan Salai",
    city: "Chennai, Tamil Nadu",
    postalCode: "600004",
    country: "India",
    tier: "Glow VIP Elite",
    walletBalance: 2450.00,
  });

  const [formFields, setFormFields] = useState<UserProfile>({ ...profile });
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile({ ...formFields });
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const [orders, setOrders] = useState<any[]>(() => {
    const saved = localStorage.getItem("glowcare_orders");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    const defaultOrders = [
      {
        id: "GLOW-8921",
        date: "June 04, 2026",
        items: "Vitamin C Radiance Face Cream x1 • Shea Butter Velvet Body Lotion x1",
        amount: 53.00,
        status: "In Transit",
        tracking: "GLOW8921",
        shippingAddress: {
          fullName: "Sowndhar P.",
          email: "sowndharp24@gmail.com",
          address: "4A Alpha Avenue, Dr. Radhakrishnan Salai",
          city: "Chennai, Tamil Nadu",
          postalCode: "600004",
          country: "India",
        },
        paymentMethod: "GlowCare Secure Card Pay",
        estimatedDelivery: "June 07, 2026",
        timeline: [
          { title: "Order Placed & Confirmed", desc: "Approved and prepared.", date: "June 04, 2026 - 09:00 AM", done: true },
          { title: "In Transit", desc: "Dispatched from Mylapore hub.", date: "June 05, 2026 - 11:30 AM", done: true },
          { title: "Out for Delivery", desc: "Assigned to Blue Dart agent.", date: "June 07, 2026 - 09:00 AM (Est)", done: false },
          { title: "Delivered", desc: "Handoff successfully.", date: "June 07, 2026 - 12:30 PM (Est)", done: false }
        ]
      },
      {
        id: "GLOW-9210",
        date: "May 28, 2026",
        items: "GlowNaturally Radiant Face Wash x1 • Pure Glow Argan Hair Serum x1",
        amount: 44.00,
        status: "Delivered",
        tracking: "GLOW9210",
        shippingAddress: {
          fullName: "Sowndhar P.",
          email: "sowndharp24@gmail.com",
          address: "4A Alpha Avenue, Dr. Radhakrishnan Salai",
          city: "Chennai, Tamil Nadu",
          postalCode: "600004",
          country: "India",
        },
        paymentMethod: "GlowCare Secure Card Pay",
        estimatedDelivery: "May 30, 2026",
        timeline: [
          { title: "Order Placed & Confirmed", desc: "Approved.", date: "May 28 - 09:00 AM", done: true },
          { title: "Delivered & Signed", desc: "Handover safely completed.", date: "May 30 - 12:30 PM", done: true }
        ]
      },
    ];
    localStorage.setItem("glowcare_orders", JSON.stringify(defaultOrders));
    return defaultOrders;
  });

  return (
    <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 bg-white border border-stone-200 rounded-3xl shadow-xl flex flex-col md:flex-row gap-8 relative font-sans text-stone-800">
      
      {/* Sidebar Navigation summary */}
      <div className="md:w-1/4 flex flex-col justify-between border-b md:border-b-0 md:border-r border-stone-100 pb-8 md:pb-0 md:pr-6 shrink-0">
        <div>
          {/* User Bio Circle */}
          <div className="flex items-center gap-4 mb-8">
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 flex items-center justify-center text-white text-3xl font-bold font-display shadow-md select-none">
                {profile.name.charAt(0)}
              </div>
              <span className="absolute -bottom-1 -right-1 p-1 rounded-lg bg-stone-900 border border-stone-800 text-amber-400">
                <Shield className="w-3.5 h-3.5" />
              </span>
            </div>
            <div>
              <p className="font-mono text-[9px] tracking-widest text-[#aa841e] uppercase font-bold">{profile.tier}</p>
              <h3 className="font-sans font-extrabold text-stone-900 text-lg leading-snug">{profile.name}</h3>
              <p className="text-stone-500 text-xs truncate max-w-[140px] sm:max-w-none">{profile.email}</p>
            </div>
          </div>

          {/* Quick Balance Section */}
          <div className="p-4 bg-stone-50 border border-stone-100 rounded-2xl mb-6 select-none">
            <p className="text-[10px] font-mono text-stone-500 uppercase tracking-widest">GLOWCARE REWARD WALLET</p>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-stone-900 text-2xl font-mono font-bold">{formatPrice(profile.walletBalance)}</span>
              <span className="text-[10px] text-amber-600 font-mono tracking-wider ml-1.5 uppercase font-bold">VIP Points</span>
            </div>
          </div>

          <div className="space-y-1 font-medium text-xs tracking-wider uppercase font-mono text-stone-600">
            <button
              onClick={() => setActiveSubTab("orders")}
              className={`w-full text-left p-2.5 rounded-xl flex items-center gap-2 cursor-pointer transition-colors ${
                activeSubTab === "orders" 
                  ? "bg-amber-500/10 text-amber-800 font-bold border border-amber-500/20" 
                  : "hover:bg-stone-50 hover:text-stone-900 border border-transparent"
              }`}
            >
              <ShoppingBag className={`w-4 h-4 ${activeSubTab === "orders" ? "text-amber-600" : "text-stone-400"}`} /> Flipkart My Orders
            </button>
            <button
              onClick={() => setActiveSubTab("profile")}
              className={`w-full text-left p-2.5 rounded-xl flex items-center gap-2 cursor-pointer transition-colors ${
                activeSubTab === "profile" 
                  ? "bg-amber-500/10 text-amber-800 font-bold border border-amber-500/20" 
                  : "hover:bg-stone-50 hover:text-stone-900 border border-transparent"
              }`}
            >
              <User className={`w-4 h-4 ${activeSubTab === "profile" ? "text-amber-600" : "text-stone-400"}`} /> Profile & Address
            </button>
            <div className="p-2.5 rounded-xl hover:bg-stone-50 hover:text-stone-900 flex items-center gap-2 cursor-pointer transition-colors select-none">
              <CreditCard className="w-4 h-4 text-stone-400" /> Wallet & Rewards
            </div>
            <div className="p-2.5 rounded-xl hover:bg-stone-50 hover:text-stone-900 flex items-center gap-2 cursor-pointer transition-colors select-none">
              <Settings className="w-4 h-4 text-stone-400" /> Settings
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-stone-100 text-[11px] font-mono text-stone-400 leading-relaxed select-none">
          Customer ID: #GLW-098762B
          <br /> Member Since: July 2020
          <br /> Location Chennai, IN
        </div>
      </div>

      {/* Main Panel Content info Form / History */}
      <div className="flex-1 min-w-0">
        
        {activeSubTab === "orders" ? (
          <div className="animate-fade-in">
            <FlipkartOrders currency={currency} USD_TO_INR={USD_TO_INR} />
          </div>
        ) : (
          <div className="space-y-10 animate-fade-in">
            {/* Save feedback indicator */}
            {saveSuccess && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-mono uppercase tracking-wider flex items-center gap-2.5 animate-fade-in font-bold">
                <Check className="w-4.5 h-4.5 text-emerald-600" /> Profile Saved Successfully
              </div>
            )}

            {/* Account Details Tab */}
            <div>
              <div className="flex items-center justify-between mb-6 pb-2 border-b border-stone-100">
                <h4 className="font-display font-bold text-stone-900 text-2xl tracking-tight">Security & Address</h4>
                <button
                  onClick={() => {
                    setFormFields({ ...profile });
                    setIsEditing(!isEditing);
                  }}
                  className="px-3.5 py-1.5 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-[10px] font-mono uppercase tracking-widest flex items-center gap-1.5 transition-all cursor-pointer shadow"
                >
                  <Edit3 className="w-3.5 h-3.5 text-amber-400" /> {isEditing ? "Cancel" : "Update"}
                </button>
              </div>

              {isEditing ? (
                <form onSubmit={handleProfileSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-stone-500 mb-2">Display Name</label>
                    <input
                      type="text"
                      required
                      value={formFields.name}
                      onChange={(e) => setFormFields({ ...formFields, name: e.target.value })}
                      className="w-full bg-white border border-stone-200 focus:border-amber-500 focus:outline-none rounded-xl px-4 py-2.5 text-stone-800 text-sm font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-stone-500 mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formFields.email}
                      onChange={(e) => setFormFields({ ...formFields, email: e.target.value })}
                      className="w-full bg-white border border-stone-200 focus:border-amber-500 focus:outline-none rounded-xl px-4 py-2.5 text-stone-800 text-sm font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-stone-500 mb-2">Phone Number</label>
                    <input
                      type="text"
                      value={formFields.phone}
                      onChange={(e) => setFormFields({ ...formFields, phone: e.target.value })}
                      className="w-full bg-white border border-stone-200 focus:border-amber-500 focus:outline-none rounded-xl px-4 py-2.5 text-stone-800 text-sm font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-stone-500 mb-2">Shipping Street</label>
                    <input
                      type="text"
                      value={formFields.address}
                      onChange={(e) => setFormFields({ ...formFields, address: e.target.value })}
                      className="w-full bg-white border border-stone-200 focus:border-amber-500 focus:outline-none rounded-xl px-4 py-2.5 text-stone-800 text-sm font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-stone-500 mb-2">City & State</label>
                    <input
                      type="text"
                      value={formFields.city}
                      onChange={(e) => setFormFields({ ...formFields, city: e.target.value })}
                      className="w-full bg-white border border-stone-200 focus:border-amber-500 focus:outline-none rounded-xl px-4 py-2.5 text-stone-800 text-sm font-sans"
                    />
                  </div>

                  <div className="sm:col-span-2 flex justify-end gap-2 mt-4">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-2.5 border border-stone-200 text-stone-500 hover:text-stone-800 text-xs font-mono uppercase tracking-widest rounded-xl transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white text-xs font-mono uppercase tracking-widest rounded-xl transition-all cursor-pointer shadow"
                    >
                      Save Profile
                    </button>
                  </div>
                </form>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm font-sans">
                  <div className="p-5 bg-[#fdfbf7] border border-stone-100 rounded-2xl flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-amber-600 mt-0.5" />
                    <div>
                      <h5 className="font-mono text-[9px] tracking-widest text-stone-400 uppercase">Primary Shipping Destination</h5>
                      <p className="text-stone-900 font-semibold mt-1">{profile.address}</p>
                      <p className="text-stone-500 text-xs mt-0.5">{profile.city}, {profile.postalCode}, {profile.country}</p>
                    </div>
                  </div>

                  <div className="p-5 bg-[#fdfbf7] border border-stone-100 rounded-2xl flex items-start gap-3">
                    <User className="w-5 h-5 text-amber-600 mt-0.5" />
                    <div>
                      <h5 className="font-mono text-[9px] tracking-widest text-stone-400 uppercase">Contact Settings</h5>
                      <p className="text-stone-900 font-semibold mt-1">Phone: {profile.phone}</p>
                      <p className="text-stone-500 text-xs mt-0.5">Email: {profile.email}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
