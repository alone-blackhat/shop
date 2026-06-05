import React, { useState, useEffect } from "react";
import {
  ShoppingBag,
  Heart,
  User,
  Search,
  SlidersHorizontal,
  ChevronRight,
  Inbox,
  Flame,
  Award,
  Mail,
  Instagram,
  Twitter,
  MapPin,
  Clock,
  Check,
  Star,
  Info,
  ChevronUp,
  X,
  CreditCard,
  Lock,
  ArrowRight,
  Phone,
  Compass,
  AlertCircle,
  Palette,
  Settings,
  Truck,
  Shield
} from "lucide-react";

import { Product, CartItem, Review } from "./types";
import { PRODUCTS, SPECIAL_OFFERS, MOCK_REVIEWS } from "./data";
import ThreeCanvas from "./components/ThreeCanvas";
import AIChatbot from "./components/AIChatbot";
import GoogleMapsMock from "./components/GoogleMapsMock";
import OrderTracker from "./components/OrderTracker";
import AccountDashboard from "./components/AccountDashboard";
import ReviewList from "./components/ReviewList";

export default function App() {
  // 1. Core State Managers
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem("glowcare_catalog");
    return saved ? JSON.parse(saved) : PRODUCTS;
  });
  
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("glowcare_cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem("glowcare_wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  // Active Currency state (INR as default)
  const [currency, setCurrency] = useState<"USD" | "INR">(() => {
    const saved = localStorage.getItem("glowcare_currency");
    return (saved as "USD" | "INR") || "INR";
  });

  const USD_TO_INR = 83;

  useEffect(() => {
    localStorage.setItem("glowcare_currency", currency);
  }, [currency]);

  const formatPrice = (usdAmount: number) => {
    if (currency === "INR") {
      const inrAmount = Math.round(usdAmount * USD_TO_INR);
      return `₹${inrAmount.toLocaleString("en-IN")}`;
    }
    return `$${usdAmount.toFixed(usdAmount % 1 === 0 ? 0 : 2)}`;
  };

  // Active Routing Tab state
  const [activeTab, setActiveTab] = useState<"home" | "shop" | "about" | "contact" | "tracking" | "dashboard">("home");
  
  // Advertising Pop-ups and interactive gamification state
  const [showAdPopup, setShowAdPopup] = useState(false);
  const [wheelSpinning, setWheelSpinning] = useState(false);
  const [wheelChoice, setWheelChoice] = useState<number | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [adEmail, setAdEmail] = useState("");
  const [adSubscribed, setAdSubscribed] = useState(false);

  // Wheel slices options for promotional gamification
  const wheelSlices = [
    { label: "30% Coupon Discount", value: "GLOW30", desc: "Use coupon GLOW30 at checkout" },
    { label: "Complimentary Sandalwood Bar", value: "FREESANDAL", desc: `Gift added on orders above ${formatPrice(50)}` },
    { label: "15% off Botanical Elixirs", value: "OILS15", desc: "Exclusive luxury oils discount applied" },
    { label: "Free Chennai Express Ship", value: "FREESHIP", desc: "Express delivery across India" },
    { label: "40% GlowCare Premium Box", value: "ELITE40", desc: "Use coupon ELITE40 for maximum savings" },
    { label: "Complimentary Rosewater Pack", value: "ROSEWATER", desc: `Added to your next acquisition of ${formatPrice(40)}+` },
  ];

  const spinBeautyWheel = () => {
    if (wheelSpinning) return;
    setWheelSpinning(true);
    setWheelChoice(null);
    
    // Select index
    const index = Math.floor(Math.random() * wheelSlices.length);
    
    setTimeout(() => {
      setWheelChoice(index);
      setWheelSpinning(false);
      // Automatically prefill promo if it looks like discount
      const prize = wheelSlices[index];
      if (prize.value.includes("30") || prize.value.includes("15") || prize.value.includes("40")) {
        setAppliedPromo(prize.value);
        setPromoCodeInput(prize.value);
      }
    }, 2800);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };
  
  // Promocodes & Checkout Drawer controls
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [checkoutActive, setCheckoutActive] = useState(false);
  const [promoCodeInput, setPromoCodeInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Search & Categories quick filter controls
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  // Interactive Product inspect overlay
  const [inspectProduct, setInspectProduct] = useState<Product | null>(null);
  const [inspectVisualMode, setInspectVisualMode] = useState<"image" | "3d">("image");
  
  // 3D Configurator state & forms
  const [isEditingProduct3D, setIsEditingProduct3D] = useState(false);
  const [editForm, setEditForm] = useState({
    name: "",
    tagline: "",
    price: 0,
    modelType: "facewash" as Product["modelType"],
    imageColor: "",
    category: "",
    description: "",
  });

  const startEditing3D = (product: Product) => {
    setInspectProduct(product);
    setInspectVisualMode("3d");
    setIsEditingProduct3D(true);
    setEditForm({
      name: product.name,
      tagline: product.tagline,
      price: product.price,
      modelType: product.modelType,
      imageColor: product.imageColor || "#06b6d4",
      category: product.category,
      description: product.description || "",
    });
  };

  const save3DProductEdits = () => {
    if (!inspectProduct) return;
    const updatedProducts = products.map((item) => {
      if (item.id === inspectProduct.id) {
        return {
          ...item,
          name: editForm.name,
          tagline: editForm.tagline,
          price: editForm.price,
          modelType: editForm.modelType,
          imageColor: editForm.imageColor,
          category: editForm.category,
          description: editForm.description,
        };
      }
      return item;
    });

    setProducts(updatedProducts);
    setInspectProduct({
      ...inspectProduct,
      name: editForm.name,
      tagline: editForm.tagline,
      price: editForm.price,
      modelType: editForm.modelType,
      imageColor: editForm.imageColor,
      category: editForm.category,
      description: editForm.description,
    });
    setIsEditingProduct3D(false);
  };

  // Contact Page Form State
  const [contactForm, setContactForm] = useState({ name: "", email: "", msg: "" });
  const [contactSuccess, setContactSuccess] = useState(false);

  // Flash Sale Timer Tick
  const [timeLeft, setTimeLeft] = useState(SPECIAL_OFFERS.endsInMs);

  // Checkout secure form parameters
  const [checkoutStep, setCheckoutStep] = useState<number>(2); // 1 = Login, 2 = Address, 3 = Order Summary, 4 = Payment Options. Starts at 2 because already logged in as Sowndhar P.
  const [checkoutForm, setCheckoutForm] = useState({
    name: "Sowndhar P.",
    email: "sowndharp24@gmail.com",
    address: "4A Alpha Avenue, Dr. Radhakrishnan Salai, Mylapore",
    city: "Chennai",
    state: "Tamil Nadu",
    country: "India",
    postalCode: "600004",
    cardNum: "4242 •••• •••• 4242",
    expiry: "12/28",
    cvv: "***"
  });
  const [mobileNumber, setMobileNumber] = useState("98401 23456");
  const [locality, setLocality] = useState("Mylapore");
  const [landmark, setLandmark] = useState("Near Mylapore Tank");
  const [addressType, setAddressType] = useState<"Home" | "Work">("Home");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "upi" | "card" | "netbanking">("cod");

  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);
  const [generatedOrderToken, setGeneratedOrderToken] = useState<string | null>(null);

  // Auto-Persist storage state
  useEffect(() => {
    localStorage.setItem("glowcare_catalog", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("glowcare_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("glowcare_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // Flash Sale countdown tick
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 1000 ? prev - 1000 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Trigger luxury skincare ad popup automatically on entrance
  useEffect(() => {
    const timer = setTimeout(() => {
      const dismissed = sessionStorage.getItem("glowcare_ad_dismissed");
      if (!dismissed) {
        setShowAdPopup(true);
      }
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // Format countdown text
  const formatTimeLeft = (ms: number) => {
    const totalSecs = Math.floor(ms / 1000);
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    return `${hrs.toString().padStart(2, "0")}h ${mins.toString().padStart(2, "0")}m ${secs.toString().padStart(2, "0")}s`;
  };

  // Add customized customer reviews to product catalog safely
  const handleAddReview = (productId: string, newReview: Review) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const updatedRev = [newReview, ...p.reviews];
          const totalRating = updatedRev.reduce((sum, r) => sum + r.rating, 0);
          return {
            ...p,
            reviews: updatedRev,
            reviewsCount: updatedRev.length,
            rating: Number((totalRating / updatedRev.length).toFixed(1)),
          };
        }
        return p;
      })
    );

    setInspectProduct((prev) => {
      if (prev && prev.id === productId) {
        const updatedRev = [newReview, ...prev.reviews];
        const totalRating = updatedRev.reduce((sum, r) => sum + r.rating, 0);
        return {
          ...prev,
          reviews: updatedRev,
          reviewsCount: updatedRev.length,
          rating: Number((totalRating / updatedRev.length).toFixed(1)),
        };
      }
      return prev;
    });
  };

  // Cart operations
  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const match = prev.find((item) => item.product.id === product.id);
      if (match) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateCartQty = (productId: string, diff: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + diff;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  // Wishlist toggle
  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  // Checkout Math
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountMultiplier = appliedPromo === "GLOWCARE30" ? 0.30 : 0;
  const cartDiscountAmount = cartSubtotal * discountMultiplier;
  const cartShippingCost = cartSubtotal > 45 ? 0 : 5.99;
  const cartTotalAmount = Math.max(0, cartSubtotal - cartDiscountAmount + cartShippingCost);

  const applyPromoCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCodeInput.trim().toUpperCase() === "GLOWCARE30") {
      setAppliedPromo("GLOWCARE30");
    } else {
      alert("Invalid beauty voucher code. Use GLOWCARE30!");
    }
    setPromoCodeInput("");
  };

  const submitMockCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingOrder(true);

    setTimeout(() => {
      const trackingCode = `GLOW-${Math.floor(1000 + Math.random() * 9000)}`;
      
      const newOrder = {
        id: trackingCode,
        date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
        items: cart.map((item) => `${item.product.name} x${item.quantity}`).join(" • "),
        amount: cartTotalAmount,
        status: "In Transit",
        tracking: trackingCode,
        shippingAddress: {
          fullName: checkoutForm.name,
          email: checkoutForm.email,
          address: `${checkoutForm.address}, ${locality}, ${landmark}`,
          city: `${checkoutForm.city}, ${checkoutForm.state}`,
          postalCode: checkoutForm.postalCode,
          country: checkoutForm.country,
        },
        paymentMethod: paymentMethod === 'cod' 
          ? "Cash on Delivery" 
          : paymentMethod === 'upi' 
            ? "Google Pay / BHIM UPI" 
            : paymentMethod === 'netbanking'
              ? "NetBanking Secure"
              : "Signature Credit Card",
        estimatedDelivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
        timeline: [
          {
            title: "Order Placed & Confirmed",
            desc: `Approved and authorized successfully via ${paymentMethod === 'cod' ? "Cash on Delivery" : "Digital Gateway"}. Assigned to Mylapore hub allocation line.`,
            date: new Date().toLocaleDateString("en-IN") + " - 08:30 AM",
            done: true,
          },
          {
            title: "Premium Gift Packaging Finished",
            desc: "Your beauty care essentials are nestled in biodegradable tissue paper inside our custom gold-gilded box.",
            date: new Date().toLocaleDateString("en-IN") + " - 11:15 AM",
            done: true,
          },
          {
            title: "Handed over to Express Courier",
            desc: "Package dispatched via Blue Dart Express, departed Chennai Main Hub transit sorting center.",
            date: new Date().toLocaleDateString("en-IN") + " - 14:00 PM (Est)",
            done: true,
          },
          {
            title: "Out for Domestic Local Delivery",
            desc: "Assigned to local Chennai courier partner for direct route delivery to your doorstep.",
            date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString("en-IN") + " - 09:00 AM (Est)",
            done: false,
          },
          {
            title: "Delivered & Signed",
            desc: "Destination receipt confirmed. Fragrance package handover complete.",
            date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString("en-IN") + " - 12:30 PM (Est)",
            done: false,
          }
        ]
      };

      const existingSaved = localStorage.getItem("glowcare_orders");
      let currentOrders = [];
      if (existingSaved) {
        try {
          currentOrders = JSON.parse(existingSaved);
        } catch (err) {
          // ignore
        }
      } else {
        currentOrders = [
          {
            id: "GLOW-9210",
            date: "May 28, 2026",
            items: "GlowNaturally Radiant Face Wash x1 • Pure Glow Argan Hair Serum x1",
            amount: 44.00,
            status: "Delivered",
            tracking: "GLOW9210",
          },
          {
            id: "GLOW-8921",
            date: "June 04, 2026",
            items: "Vitamin C Radiance Face Cream x1 • Shea Butter Velvet Body Lotion x1",
            amount: 53.00,
            status: "In Transit",
            tracking: "GLOW8921",
          },
        ];
      }

      localStorage.setItem("glowcare_orders", JSON.stringify([newOrder, ...currentOrders]));

      setGeneratedOrderToken(trackingCode);
      setIsSubmittingOrder(false);
      setCart([]); // Clear cart
    }, 1800);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSuccess(true);
    setTimeout(() => {
      setContactSuccess(false);
      setContactForm({ name: "", email: "", msg: "" });
    }, 4000);
  };

  // Filter Catalog
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#FDFBF9] text-stone-800 flex flex-col font-sans selection:bg-amber-100 selection:text-stone-900 overflow-x-hidden">
      
      {/* 1. TOP UTILITY HUD ANNOUNCEMENT BAR */}
      <div className="bg-stone-900 text-[#FAF6F0] py-2 px-4 text-center text-[10px] md:text-[11px] font-mono tracking-widest uppercase font-bold flex flex-col md:flex-row items-center justify-center gap-3 select-none">
        <div className="flex items-center gap-2">
          <Award className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span>Free Express Delivery Across India for Orders Over {formatPrice(45)} | Use Code: <span className="text-amber-400">GLOWCARE30</span> for 30% Off</span>
        </div>
        <div className="flex items-center gap-1.5 border-t md:border-t-0 md:border-l border-stone-800 pt-1.5 md:pt-0 md:pl-3">
          <span className="text-stone-400">CURRENCY STATUS:</span>
          <select 
            value={currency} 
            onChange={(e) => setCurrency(e.target.value as "USD" | "INR")}
            className="bg-stone-800 text-amber-400 border border-stone-700 rounded px-1.5 py-0.5 text-[10px] uppercase font-bold outline-none cursor-pointer focus:border-amber-400 transition-all font-mono"
          >
            <option value="INR">INR (Rupees ₹)</option>
            <option value="USD">USD (Dollars $)</option>
          </select>
        </div>
      </div>

      {/* 2. HEADER NAVIGATION BAR */}
      <header className="sticky top-0 z-[100] bg-white/90 backdrop-blur-md border-b border-stone-100 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          <div className="flex items-center gap-8 lg:gap-12">
            {/* Logo */}
            <button
              onClick={() => {
                setActiveTab("home");
                setSelectedCategory("All");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="font-display font-extrabold text-2xl lg:text-3xl tracking-tight text-stone-900 cursor-pointer select-none group"
            >
              GlowCare<span className="text-[#aa841e] group-hover:animate-ping inline-block">.</span>
            </button>
 
            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center gap-7">
              {[
                { label: "Home", tab: "home" },
                { label: "Shop", tab: "shop" },
                { label: "Offers", tab: "shop", filter: "Special" },
                { label: "About Us", tab: "about" },
                { label: "Contact", tab: "contact" },
                { label: "Cart", action: "cart" },
                { label: "Profile", tab: "dashboard" }
              ].map((item, idx) => {
                if (item.action === "cart") {
                  return (
                    <button
                      key={idx}
                      onClick={() => setIsCartOpen(true)}
                      className="text-[11px] font-mono tracking-widest uppercase font-bold text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
                    >
                      Cart
                    </button>
                  );
                }
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setActiveTab(item.tab as any);
                      if (item.filter === "Special") {
                        setSelectedCategory("All");
                        // Scroll down to special offers on home or focus category
                        setTimeout(() => {
                          const specElement = document.getElementById("special-offers-anchor");
                          specElement?.scrollIntoView({ behavior: "smooth" });
                        }, 100);
                      }
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`text-[11px] font-mono tracking-widest uppercase font-bold transition-colors cursor-pointer ${
                      activeTab === item.tab && item.filter !== "Special" ? "text-amber-700 font-extrabold border-b-[2px] border-amber-500/60 pb-1" : "text-stone-500 hover:text-[#1c1917]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
 
          {/* Action Icons right spacing */}
          <div className="flex items-center gap-3 sm:gap-4.5">
            {/* Inline search bar (Desktop) */}
            <div className="relative hidden lg:block">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setActiveTab("shop");
                }}
                placeholder="Search face wash, shampoo..."
                className="bg-stone-50 hover:bg-stone-100/75 focus:bg-white border border-stone-200 focus:border-amber-500 outline-none rounded-xl pl-9 pr-4 py-2.5 text-xs text-stone-700 tracking-wide transition-colors w-44 xl:w-56"
              />
            </div>
 
            {/* Wishlist triggers list */}
            <button
              onClick={() => {
                alert(`Your Wishlist holds ${wishlist.length} premium beauty products. Select items to checkout directly!`);
              }}
              className="relative p-2.5 rounded-xl border border-stone-200 hover:border-stone-300 bg-white hover:bg-stone-50 text-stone-600 hover:text-rose-500 transition-all cursor-pointer"
              title="My Wishlist"
            >
              <Heart className={`w-4 h-4 ${wishlist.length > 0 ? "fill-rose-500 text-rose-500" : ""}`} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[9px] font-mono font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                  {wishlist.length}
                </span>
              )}
            </button>
 
            {/* Cart trigger button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-xl bg-stone-900 border border-stone-850 text-white hover:opacity-90 transition-all cursor-pointer shadow-md flex items-center gap-1.5"
            >
              <ShoppingBag className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline text-xs font-mono font-bold tracking-widest text-[#FFF]">
                {formatPrice(cartTotalAmount)}
              </span>
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-stone-950 text-[9px] font-mono font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
 
            {/* Account Tab button */}
            <button
              onClick={() => {
                setActiveTab("dashboard");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                activeTab === "dashboard"
                  ? "bg-amber-50 border-amber-500 text-amber-800"
                  : "bg-white border-stone-200 hover:border-stone-300 text-stone-600 hover:text-stone-900"
              }`}
              title="Customer Profile"
            >
              <User className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Categories Quick Links Ribbon Bar */}
        <div className="bg-[#FAF7F2] border-t border-b border-stone-100 hidden md:block select-none">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
            <div className="flex items-center justify-center gap-8 text-[10px] font-mono tracking-widest uppercase font-bold text-stone-500">
              <span className="text-[#aa841e] font-extrabold text-xs pr-2">Categories:</span>
              {["All", "Skincare", "Haircare", "Bodycare", "Beauty", "Personal Care"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setActiveTab("shop");
                  }}
                  className={`hover:text-stone-900 tracking-widest transition-all cursor-pointer uppercase ${
                    selectedCategory === cat ? "text-amber-800 font-extrabold underline decoration-amber-400 decoration-2" : ""
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
 
        {/* Mobile Sub-Navigation menu pills */}
        <div className="xl:hidden flex items-center justify-around border-t border-stone-100 bg-white py-3.5 px-2 select-none">
          {[
            { label: "Home", tab: "home" },
            { label: "Shop", tab: "shop" },
            { label: "Tracking", tab: "tracking" },
            { label: "About", tab: "about" },
            { label: "Contact", tab: "contact" }
          ].map((item) => (
            <button
              key={item.tab}
              onClick={() => {
                setActiveTab(item.tab as any);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`text-[10px] sm:text-xs tracking-wider font-mono uppercase font-bold transition-all px-2 py-1 rounded-md ${
                activeTab === item.tab ? "bg-amber-50 text-amber-800 font-extrabold" : "text-stone-500 hover:text-stone-900"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* 3. MAIN CONTENTS CONTAINER SECTION */}
      <main className="flex-grow">
        
        {/* ROUTE TAB 1: HOME PAGE */}
        {activeTab === "home" && (
          <div className="space-y-20 pb-24 animate-fade-in">
            
            {/* SECTION A: HERO BANNER (Full-width custom beauty presentation) */}
            <section className="relative bg-[#FAECE8] py-16 sm:py-24 lg:py-32 overflow-hidden border-b border-rose-100/40 select-none">
              
              {/* Luxury gold & pink ambient backgrounds */}
              <div className="absolute top-0 right-0 w-[45%] h-[90%] rounded-full bg-pink-100/60 blur-[130px] -translate-y-12 translate-x-20 pointer-events-none" />
              <div className="absolute bottom-0 left-[10%] w-[350px] h-[350px] rounded-full bg-amber-100/60 blur-[110px] pointer-events-none" />
              
              {/* Dynamic decorative backdrop rings */}
              <div className="absolute top-[35%] right-[15%] w-[450px] h-[450px] rounded-full border border-dashed border-amber-300/40 animate-[spin_80s_linear_infinite] hidden lg:block" />
              <div className="absolute top-[40%] right-[18%] w-[330px] h-[330px] rounded-full border border-stone-300/25 hidden lg:block" />

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
                  
                  {/* Left Column: Branding Headings */}
                  <div className="lg:col-span-6 space-y-6 sm:space-y-8 text-center lg:text-left">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-rose-200/80 text-rose-700 font-mono text-[10px] tracking-widest uppercase font-bold">
                      <Award className="w-3.5 h-3.5 text-amber-500" /> Handcrafted Skin Remedies
                    </div>
                    
                    <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-stone-900 leading-[1.1] tracking-tight">
                      Glow Naturally, <br />
                      <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-600 via-rose-500 to-amber-700">Shine Beautifully</span>
                    </h1>
                    
                    <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-lg mx-auto lg:mx-0 font-sans font-medium">
                      Discover therapeutic apothecary products meticulously cold-pressed and blended with premium medicinal botanicals to hydrate, smooth, and enrich your skin's youthful cellular texture.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 font-mono">
                      <button
                        onClick={() => {
                          setActiveTab("shop");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="w-full sm:w-auto px-8 py-4 bg-stone-900 hover:bg-stone-850 text-[#FAECE8] text-xs font-bold tracking-widest uppercase rounded-xl shadow-lg transition-transform hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-2"
                      >
                        Shop the Collection <ArrowRight className="w-4 h-4 text-amber-400" />
                      </button>
                      
                      <button
                        onClick={() => {
                          // Quick inspection of facewash
                          const defaultProd = products.find(p => p.id === "glow-facewash") || products[0];
                          setInspectProduct(defaultProd);
                          setInspectVisualMode("3d");
                        }}
                        className="w-full sm:w-auto px-6 py-4 bg-white/70 hover:bg-white border border-stone-250 text-stone-700 text-xs font-bold tracking-widest uppercase rounded-xl transition-all cursor-pointer"
                      >
                        Examine 3D Bottle
                      </button>
                    </div>

                    <div className="pt-6 flex justify-center lg:justify-start gap-8 text-[11px] font-mono tracking-wider text-stone-500 font-semibold uppercase">
                      <div>
                        <span className="block text-xl font-bold font-display text-stone-900">100%</span>
                        Organic Pure
                      </div>
                      <div className="border-l border-stone-250/60 pl-6">
                        <span className="block text-xl font-bold font-display text-stone-900">0%</span>
                        Chemical Toxins
                      </div>
                      <div className="border-l border-stone-250/60 pl-6">
                        <span className="block text-xl font-bold font-display text-stone-900">5★</span>
                        Derm Approved
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Hero Graphic Showcase Illustration */}
                  <div className="lg:col-span-6 relative flex justify-center">
                    <div className="w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] rounded-[48px] bg-white shadow-2xl p-6 relative z-10 flex items-center justify-center border border-stone-100 overflow-hidden group">
                      
                      {/* Product image centered */}
                      <img
                        src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80"
                        alt="GlowNaturally Face Wash Hero Item"
                        className="max-h-[92%] object-contain transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />

                      {/* Best Seller small floating badge */}
                      <div className="absolute top-6 left-6 bg-stone-900 text-white rounded-2xl p-4 shadow-xl border border-stone-850 select-none max-w-[130px] text-left animate-bounce duration-1000">
                        <p className="text-[9px] font-mono tracking-widest uppercase text-amber-400 font-bold">Apothecary Choice</p>
                        <h4 className="text-white text-xs font-bold font-sans mt-0.5 leading-snug">#1 Face Wash Skin Cleanser</h4>
                      </div>

                      {/* Sparkle badge floating */}
                      <div className="absolute bottom-6 right-6 bg-amber-50 border border-amber-250 text-[#aa841e] font-sans text-xs font-bold px-3 py-2 rounded-2xl flex items-center gap-1 shadow-md select-none">
                        <Award className="w-3.5 h-3.5" /> 99% Rating
                      </div>
                    </div>

                    {/* Left corner blurred small plant photo circle */}
                    <div className="absolute -left-4 bottom-12 w-28 h-28 rounded-full border-4 border-white bg-amber-50 shadow-lg overflow-hidden shrink-0 select-none hidden sm:block">
                      <img
                        src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=200&q=80"
                        alt="Herb Ingredients"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* SECTION B: FEATURED CATEGORIES & APOTHECARY PLEDGE */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="border border-stone-200/60 rounded-[32px] p-8 md:p-12 bg-white flex flex-col md:flex-row justify-between items-center gap-8 shadow-xl">
                <div className="space-y-2 max-w-lg text-center md:text-left">
                  <h4 className="font-mono text-[#aa841e] text-[11px] uppercase tracking-widest font-extrabold flex items-center justify-center md:justify-start gap-1">
                    <Heart className="w-3.5 h-3.5" /> Our Botanical Pledge
                  </h4>
                  <h3 className="font-display font-bold text-stone-900 text-2xl md:text-3xl tracking-tight">
                    Pure formulations for radiant, skin-vitalizing nutrition
                  </h3>
                  <p className="text-stone-500 text-xs sm:text-sm">
                    GlowCare coordinates Ayurvedic oils with clinical research to heal hair loss, moisturize dry layers, and provide chemical-free clean beauty.
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-3 justify-center">
                  {["Cruelty-Free", "Sulfate-Free", "Dermatologist Tested", "100% Organic"].map((badge, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 rounded-xl bg-[#FAF6F0] border border-stone-200 text-stone-800 text-xs font-mono tracking-widest uppercase font-bold"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* SECTION C: FEATURED GRID (Face wash, Herbal shampoo, Serum, Aloe) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="text-center space-y-2">
                <span className="text-[10px] font-mono tracking-widest text-[#aa841e] uppercase font-semibold">
                  Curated Apothecary Selection
                </span>
                <h3 className="font-display font-medium text-stone-900 text-3xl md:text-4xl tracking-tight">
                  Featured Skin & Haircare
                </h3>
                <p className="text-stone-500 text-sm max-w-md mx-auto">
                  Experience our premium products crafted meticulously by Priya Sharma's dedicated organic beauty team in Chennai.
                </p>
              </div>

              {/* Bento Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.slice(0, 3).map((product) => {
                  const isSaved = wishlist.includes(product.id);
                  return (
                    <div
                      key={product.id}
                      className="group bg-white border border-stone-200 hover:border-amber-400/60 rounded-[30px] p-5 shadow-sm hover:shadow-xl transition-all duration-300 relative flex flex-col justify-between"
                    >
                      <div>
                        {/* Upper Badges */}
                        <div className="flex items-center justify-between mb-4">
                          <span className="px-2.5 py-1 text-[9px] font-mono font-bold uppercase tracking-widest rounded bg-amber-50 text-amber-800 border border-amber-200">
                            {product.category}
                          </span>
                          
                          <button
                            onClick={() => toggleWishlist(product.id)}
                            className="p-1.5 rounded-full hover:bg-stone-50 text-stone-400 hover:text-rose-500 transition-colors"
                          >
                            <Heart className={`w-4 h-4 ${isSaved ? "fill-rose-500 text-rose-500" : ""}`} />
                          </button>
                        </div>

                        {/* Image Frame */}
                        <div className="h-56 w-full rounded-2xl bg-[#FCFAF6] border border-stone-100 flex items-center justify-center p-4 relative overflow-hidden group-hover:scale-[1.01] transition-transform">
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="max-h-full object-contain mix-blend-multiply group-hover:scale-105 transition-all duration-500"
                            referrerPolicy="no-referrer"
                          />
                          {product.isBestSeller && (
                            <span className="absolute top-2 left-2 text-[8px] font-mono font-bold tracking-widest uppercase bg-stone-900 text-white rounded px-2 py-0.5">
                              BEST SELLER
                            </span>
                          )}
                        </div>

                        {/* Text details */}
                        <div className="mt-4 space-y-1.5 text-left">
                          <div className="flex items-center gap-1 flex-wrap">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-3.5 h-3.5 ${
                                  star <= Math.round(product.rating) ? "text-amber-500 fill-amber-500" : "text-stone-200"
                                }`}
                              />
                            ))}
                            <span className="text-[10px] text-stone-400 font-mono font-bold">({product.reviewsCount})</span>
                          </div>
                          
                          <h4 className="font-display font-medium text-stone-900 text-lg leading-tight group-hover:text-amber-800 transition-colors">
                            {product.name}
                          </h4>
                          <p className="text-stone-500 text-xs line-clamp-2">
                            {product.description}
                          </p>
                        </div>
                      </div>

                      {/* Pricing and Action triggers */}
                      <div className="border-t border-stone-100 mt-5 pt-4 flex items-center justify-between">
                        <div className="text-left font-sans">
                          {product.originalPrice && (
                            <span className="text-stone-400 text-xs line-through block leading-none">
                              {formatPrice(product.originalPrice)}
                            </span>
                          )}
                          <span className="text-stone-900 font-bold text-base font-mono">
                            {formatPrice(product.price)}
                          </span>
                        </div>

                        <div className="flex gap-1">
                          <button
                            onClick={() => {
                              setInspectProduct(product);
                              setInspectVisualMode("image");
                            }}
                            className="px-2 py-1.5 hover:bg-stone-150 text-stone-600 rounded-lg text-[9px] font-mono uppercase tracking-wider font-extrabold border border-stone-200 cursor-pointer"
                            title="Inspect specifications and details"
                          >
                            Inspect
                          </button>
                          
                          <button
                            onClick={() => startEditing3D(product)}
                            className="px-2 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-[#856404] border border-amber-200 rounded-lg text-[9px] font-mono uppercase tracking-wider font-extrabold cursor-pointer flex items-center gap-1"
                            title="Customize this product's 3D render and parameters"
                          >
                            <Palette className="w-3 h-3 text-[#aa841e]" />
                            <span>Edit 3D</span>
                          </button>
                          
                          <button
                            onClick={() => handleAddToCart(product)}
                            className="px-2.5 py-1.5 bg-stone-900 hover:bg-stone-850 text-white rounded-lg text-[9px] font-mono uppercase tracking-wider font-extrabold cursor-pointer"
                          >
                            Add
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            </section>

            {/* SECTION D: BEST SELLERS (Highlighted carousel display card showcase) */}
            <section className="bg-stone-900 text-white py-20 overflow-hidden relative">
              <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />
              
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div className="space-y-1 text-left">
                    <span className="text-[10px] font-mono tracking-widest text-[#aa841e] uppercase font-extrabold">
                      Most Beloved Collection
                    </span>
                    <h3 className="font-display font-medium text-white text-3xl md:text-4xl tracking-tight leading-none">
                      Our Bestselling Elixirs
                    </h3>
                  </div>
                  
                  <button
                    onClick={() => {
                      setActiveTab("shop");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="self-start text-xs font-mono font-bold text-amber-400 hover:text-amber-300 uppercase tracking-widest flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    Display Entire Boutique <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Grid for best sellers */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {products.slice(3, 7).map((product) => {
                    return (
                      <div
                        key={product.id}
                        className="p-5 bg-stone-950 border border-stone-850 rounded-2xl flex flex-col justify-between"
                      >
                        <div>
                          <div className="h-44 w-full bg-stone-900 rounded-xl flex items-center justify-center p-3 relative overflow-hidden group">
                            <img
                              src={product.imageUrl}
                              alt={product.name}
                              className="max-h-full object-contain mix-blend-luminosity group-hover:mix-blend-normal transition-all"
                              referrerPolicy="no-referrer"
                            />
                            {product.rating >= 4.8 && (
                              <span className="absolute top-2 left-2 text-[7px] font-mono tracking-wider uppercase bg-amber-500 text-stone-950 px-2 py-0.5 rounded font-bold">
                                4.8+ Top Rate
                              </span>
                            )}
                          </div>

                          <div className="mt-4 space-y-1 text-left font-sans">
                            <p className="text-stone-500 text-[10px] font-mono uppercase tracking-widest">{product.category}</p>
                            <h4 className="text-slate-100 font-semibold text-sm truncate">{product.name}</h4>
                            <p className="text-stone-400 text-xs line-clamp-1 leading-snug">{product.tagline}</p>
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-stone-900 flex items-center justify-between">
                          <span className="text-white text-sm font-mono font-bold">{formatPrice(product.price)}</span>
                          <button
                            onClick={() => handleAddToCart(product)}
                            className="bg-amber-500 hover:bg-amber-400 text-stone-950 rounded-lg px-2.5 py-1 text-[9px] font-mono uppercase font-bold tracking-wider cursor-pointer"
                          >
                            + Cart
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>
            </section>

            {/* SECTION E: SPECIAL OFFERS (Flat 30% Off Voucher & Buy 2 Get 1 Free Promo Anchor) */}
            <section id="special-offers-anchor" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="text-center space-y-2">
                <span className="text-[10px] font-mono tracking-widest text-[#aa841e] uppercase font-semibold">
                  Dynamic Seasonal Promotions
                </span>
                <h3 className="font-display font-medium text-stone-900 text-3xl tracking-tight">
                  Special Wellness Offers
                </h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans">
                {/* 1. Flat 30% Off Voucher Grid (Col span 7) */}
                <div className="lg:col-span-7 bg-[#FCF8F5] border border-amber-200/80 rounded-[32px] p-8 md:p-10 flex flex-col justify-between relative overflow-hidden text-left shadow-md">
                  
                  {/* Decorative glowing gradient */}
                  <div className="absolute top-0 right-0 w-44 h-44 rounded-full bg-amber-200/20 blur-3xl pointer-events-none" />

                  <div className="space-y-4 max-w-md relative z-10">
                    <span className="px-3.5 py-1 bg-amber-100 text-amber-800 text-[9px] font-mono tracking-widest uppercase font-bold rounded-full border border-amber-200">
                      Festive Golden Hour
                    </span>
                    <h4 className="text-3xl font-display font-extrabold text-stone-900 leading-tight">
                      Enjoy flat 30% discount off all luxury orders!
                    </h4>
                    <p className="text-stone-500 text-xs sm:text-sm">
                      Copy our custom promotional voucher below and enter at validation checkout to redeem immediate 30% savings on your apothecary skincare.
                    </p>
                  </div>

                  <div className="mt-8 flex flex-col sm:flex-row items-baseline sm:items-center gap-4">
                    <div className="bg-stone-900 text-white rounded-xl px-5 py-3 font-mono text-xs tracking-widest uppercase font-bold select-all flex items-center gap-2 border border-stone-800 shadow">
                      GLOWCARE30 <Check className="w-3.5 h-3.5 text-amber-400" />
                    </div>
                    <span className="text-xs text-[#aa841e] font-mono tracking-wider font-extrabold uppercase">
                      Voucher fully validated
                    </span>
                  </div>

                  {/* Countdown Timer HUD */}
                  <div className="mt-6 pt-5 border-t border-amber-100 flex items-center justify-between text-xs font-mono text-stone-500">
                    <span>In-Stock Flash Sale ends in:</span>
                    <span className="font-extrabold text-[#aa841e] tracking-wide text-xs">{formatTimeLeft(timeLeft)}</span>
                  </div>
                </div>

                {/* 2. Buy 2 Get 1 Free Promo Anchor Card (Col span 5) */}
                <div className="lg:col-span-5 bg-gradient-to-br from-rose-50 to-[#FCEDEB] border border-rose-200/60 rounded-[32px] p-8 md:p-10 flex flex-col justify-between relative overflow-hidden text-left shadow-md">
                  
                  <div className="space-y-4 relative z-10">
                    <span className="px-3.5 py-1 bg-rose-100 text-[#b91c1c] text-[9px] font-mono tracking-widest uppercase font-bold rounded-full border border-rose-200">
                      Bestseller Bundle
                    </span>
                    <h4 className="text-3xl font-display font-extrabold text-stone-900 leading-tight">
                      Buy 2 Get 1 Free Special Offer
                    </h4>
                    <p className="text-stone-500 text-xs sm:text-sm">
                      Select two face washes, shampoos, or hair oils, and receive any third item of equal value entirely free of charge. Gifts are packed automatically.
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-rose-200 flex items-center justify-between font-mono text-[10px] uppercase font-bold text-stone-600">
                    <span>*Applied automatically at logistics</span>
                    <button
                      onClick={() => {
                        setActiveTab("shop");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="text-[#b91c1c] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      Browse Bundle <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION F: CUSTOMER REVIEWS SECTOR */}
            <section className="bg-[#FAF7F2] py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                <div className="text-center space-y-2">
                  <span className="text-[10px] font-mono tracking-widest text-[#aa841e] uppercase font-semibold">
                    Verified Customer Logbooks
                  </span>
                  <h3 className="font-display font-medium text-stone-900 text-3xl tracking-tight">
                    What our customers are saying
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
                  {MOCK_REVIEWS.map((rev) => (
                    <div
                      key={rev.id}
                      className="bg-white border border-stone-200 rounded-3xl p-6 text-left shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div>
                        {/* Rating stars */}
                        <div className="flex items-center gap-0.5 text-amber-500 mb-4">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} className="w-3.5 h-3.5 fill-amber-500" />
                          ))}
                        </div>
                        
                        <p className="text-stone-600 text-xs leading-relaxed italic">
                          "{rev.text}"
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-mono text-stone-400">
                        <span className="text-stone-800 font-bold font-sans">{rev.name}</span>
                        <span>Chennai Client</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* SECTION G: ABOUT US BRIEF CARD PANEL */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center font-sans">
                <div className="space-y-6 text-left">
                  <span className="text-[10px] font-mono tracking-widest text-[#aa841e] uppercase font-extrabold flex items-center gap-1">
                    <Award className="w-4 h-4 text-amber-500" /> GlowCare Apothecary Story
                  </span>
                  <h3 className="font-display font-extrabold text-[#1c1917] text-3.5xl md:text-4xl leading-tight tracking-tight">
                    Founded on the principles of organic purity and clean chemistry.
                  </h3>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    Under the visionary leadership of our founder **Priya Sharma**, **GlowCare Beauty Pvt Ltd** has been crafting luxury skincare and hair essentials since 2020. 
                  </p>
                  <p className="text-stone-500 text-xs sm:text-sm leading-relaxed">
                    Based in our state-of-the-art facility in **Chennai, Tamil Nadu, India**, we extract natural herbal essences using cold-pressing technologies, ensuring that live vitamins, proteins, and lipids remain active. Our formulations are free from parabens, synthetic colorants, and heavy sulfates, delivering pure nutrition directly to your epidermal layers.
                  </p>
                  
                  <div className="pt-2">
                    <button
                      onClick={() => {
                        setActiveTab("about");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="px-6 py-3 bg-stone-900 hover:bg-stone-800 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-xl transition-colors cursor-pointer"
                    >
                      Read full Chennai Story
                    </button>
                  </div>
                </div>

                <div className="relative">
                  <div className="rounded-[40px] overflow-hidden shadow-2xl aspect-[4/3] border border-stone-200">
                    <img
                      src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=800&q=80"
                      alt="Organic Herb Preparation in laboratory"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Floating Chennai tag */}
                  <div className="absolute -bottom-6 -left-6 bg-white border border-stone-200 p-5 rounded-2xl shadow-xl flex items-center gap-3">
                    <MapPin className="w-6 h-6 text-amber-600" />
                    <div className="text-left font-mono">
                      <p className="text-[9px] text-[#aa841e] uppercase tracking-widest font-extrabold">Chennai Main Lab</p>
                      <h4 className="text-stone-900 text-xs font-bold font-sans">Mylapore Showroom, TN</h4>
                    </div>
                  </div>
                </div>
              </div>
            </section>

          </div>
        )}

        {/* ROUTE TAB 2: SHOP CATALOG BOUTIQUE */}
        {activeTab === "shop" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24 space-y-10 animate-fade-in font-sans">
            
            <div className="text-left space-y-2">
              <span className="text-[10px] font-mono tracking-widest text-[#aa841e] uppercase font-semibold">
                Organic Apothecary Stock
              </span>
              <h2 className="text-3xl md:text-4.5xl font-display font-medium text-stone-900 tracking-tight">
                Shop Our Formulations
              </h2>
              <p className="text-stone-500 text-sm max-w-xl">
                Browse our clinical therapies. Experience high-moisture face wash, rosemary shampoos, sandlewood triple-milled soaps, and heat-protective hair serums.
              </p>
            </div>

            {/* Quick search & category filter layer */}
            <div className="flex flex-col md:flex-row items-center gap-4 bg-[#FAF7F2] p-4 rounded-2xl border border-stone-150 select-none">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-stone-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Inquire live inventory catalog..."
                  className="w-full bg-white border border-stone-200 focus:border-amber-500 outline-none rounded-xl pl-11 pr-4 py-3 text-xs text-stone-800 placeholder-stone-400 font-sans tracking-wide transition-colors"
                />
              </div>

              <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto text-[10px] font-mono uppercase tracking-widest font-bold text-stone-500 scrollbar-none">
                <SlidersHorizontal className="w-4 h-4 text-stone-400 shrink-0 select-none" />
                {["All", "Skincare", "Haircare", "Bodycare", "Beauty", "Personal Care"].map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-2 rounded-xl transition-colors cursor-pointer shrink-0 uppercase ${
                      selectedCategory === category
                        ? "bg-stone-900 text-white font-extrabold"
                        : "bg-white border border-stone-200 hover:bg-stone-100"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid listing */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => {
                  const isSaved = wishlist.includes(product.id);
                  return (
                    <div
                      key={product.id}
                      className="group bg-white border border-stone-200 hover:border-amber-400/60 rounded-[24px] p-4 shadow-sm hover:shadow-xl transition-all duration-300 relative flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3 select-none">
                          <span className="px-2 py-0.5 text-[8px] font-mono font-bold uppercase tracking-widest rounded bg-stone-100 text-stone-600">
                            {product.category}
                          </span>
                          
                          <button
                            onClick={() => toggleWishlist(product.id)}
                            className="p-1 rounded-full hover:bg-stone-50 text-stone-400 hover:text-rose-500"
                          >
                            <Heart className={`w-3.5 h-3.5 ${isSaved ? "fill-rose-500 text-rose-500" : ""}`} />
                          </button>
                        </div>

                        <div className="h-44 w-full rounded-xl bg-[#FAF9F6] border border-stone-100 flex items-center justify-center p-3 relative overflow-hidden">
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="max-h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                          {product.isFlashSale && (
                            <span className="absolute top-2 left-2 text-[7px] font-mono font-bold tracking-widest uppercase bg-rose-600 text-white rounded px-2 py-0.5">
                              FLASH SALE -30%
                            </span>
                          )}
                        </div>

                        <div className="mt-4 space-y-1 text-left">
                          <div className="flex items-center gap-0.5 text-amber-500 mb-1">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star
                                key={s}
                                className={`w-3 h-3 ${
                                  s <= Math.round(product.rating) ? "text-amber-550 fill-amber-500" : "text-stone-200"
                                }`}
                              />
                            ))}
                            <span className="text-[9px] text-stone-400 font-mono font-bold pl-1">({product.reviewsCount})</span>
                          </div>
                          
                          <h4 className="text-sm font-semibold text-stone-900 group-hover:text-amber-800 transition-colors truncate">
                            {product.name}
                          </h4>
                          <p className="text-stone-500 text-xs truncate">
                            {product.tagline}
                          </p>
                        </div>
                      </div>

                      <div className="border-t border-stone-100 mt-4 pt-3 flex items-center justify-between">
                        <span className="text-stone-900 font-bold font-mono text-sm">
                          {formatPrice(product.price)}
                        </span>

                        <div className="flex gap-1 text-xs">
                          <button
                            onClick={() => {
                              setInspectProduct(product);
                              setInspectVisualMode("image");
                            }}
                            className="px-2 py-1.5 hover:bg-stone-50 text-stone-600 rounded-lg text-[9px] font-mono uppercase tracking-wider font-extrabold border border-stone-150 cursor-pointer"
                          >
                            Inspect
                          </button>
                          
                          <button
                            onClick={() => startEditing3D(product)}
                            className="px-2 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-[#856404] border border-amber-100 rounded-lg text-[9px] font-mono uppercase tracking-wider font-extrabold cursor-pointer flex items-center gap-1"
                            title="Customize this product's 3D render and parameters"
                          >
                            <Palette className="w-3 h-3 text-[#aa841e]" />
                            <span>Edit 3D</span>
                          </button>
                          
                          <button
                            onClick={() => handleAddToCart(product)}
                            className="px-2.5 py-1.5 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-[9px] font-mono uppercase tracking-wider font-extrabold cursor-pointer"
                          >
                            Add
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-[#FAF7F2] border border-dashed border-stone-200 rounded-3xl p-16 text-center select-none font-mono">
                <Inbox className="w-12 h-12 text-stone-300 mx-auto mb-4" />
                <p className="text-stone-400 text-xs">
                  Zero apothecary products found corresponding to search terms.
                </p>
              </div>
            )}

            {/* Newsletter sub-card */}
            <div className="bg-stone-900 text-white rounded-[32px] p-8 md:p-12 text-left relative overflow-hidden border border-stone-850 shadow-xl">
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />
              <div className="max-w-xl space-y-4">
                <span className="text-amber-400 font-mono text-[10px] tracking-widest uppercase font-extrabold">Exclusive Member Gifting</span>
                <h3 className="text-3xl font-display font-bold leading-tight">Join our skincare list for special luxury offers & news</h3>
                <p className="text-stone-400 text-xs sm:text-sm">
                  Subscribe to receive first-hand notifications regarding new botanical extractions, Ayurvedic therapies, and Priya Sharma's skin coaching content.
                </p>

                {newsletterSubscribed ? (
                  <p className="text-amber-400 font-mono text-xs uppercase tracking-widest font-bold">
                    ✓ Welcome to our inner beauty lists! Exclusive deals will flow to your inbox soon.
                  </p>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (newsletterEmail.trim()) setNewsletterSubscribed(true);
                    }}
                    className="flex flex-col sm:flex-row gap-2 max-w-md"
                  >
                    <input
                      type="email"
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Enter your email address..."
                      className="bg-stone-950 border border-stone-800 focus:border-amber-500 outline-none rounded-xl px-4 py-3 text-xs text-white placeholder-stone-500 flex-1 font-sans"
                    />
                    <button
                      type="submit"
                      className="px-5 py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-mono tracking-widest font-extrabold uppercase rounded-xl transition-all cursor-pointer"
                    >
                      Subscribe
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        )}

        {/* ROUTE TAB 3: ABOUT US (Rich details of Priya Sharma, Est 2020, Chennai) */}
        {activeTab === "about" && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24 space-y-16 animate-fade-in font-sans text-left">
            <div className="space-y-4 text-center max-w-xl mx-auto">
              <span className="text-[10px] font-mono tracking-widest text-[#aa841e] uppercase font-bold">
                Organic Wellness Heritage
              </span>
              <h2 className="text-3xl sm:text-4.5xl font-display font-medium text-stone-900 tracking-tight leading-none">
                Our Heritage & Science
              </h2>
              <p className="text-stone-500 text-xs sm:text-sm">
                How Priya Sharma turned Indian restorative botanical knowledge into global dermatologist-tested skincare luxury.
              </p>
            </div>

            {/* Big banner photo */}
            <div className="rounded-3xl border border-stone-200 overflow-hidden shadow-2xl aspect-[21/9]">
              <img
                src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80"
                alt="GlowCare botanical preparation"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Paragraph sections */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-3 col-span-2">
                <h3 className="text-xl font-bold text-stone-900 font-display">Est. 2020 in Mylapore, Chennai</h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  GlowCare Store was established in **2020** in Chennai, Tamil Nadu, by award-winning apothecary formulator **Priya Sharma**. Initially functioning as a small wellness center custom-blending pure coconut oil, sandalwood bars, and organic aloe formulations, we quickly earned local trust.
                </p>
                <p className="text-stone-600 text-sm leading-relaxed">
                  Our core mission is addressing "skin nutrition" logically. Instead of masking epidermal blemishes using heavy synthetic silicones and artificial colors, we build clinical solutions using biological nutrients. High-potency active Kakadu plum, cold-pressed rosemary extracts, and organic Moroccan oil provide natural nutrients that strengthen hair roots and naturally stimulate skin repair.
                </p>
              </div>

              <div className="p-6 bg-stone-50 border border-stone-100 rounded-2xl space-y-4 h-fit">
                <h4 className="text-xs font-mono tracking-widest uppercase text-[#aa841e] font-extrabold">Corporate Footprint</h4>
                
                <div className="space-y-2 text-xs">
                  <p className="text-stone-500">Registered Name:</p>
                  <p className="text-stone-900 font-bold">GlowCare Beauty Pvt Ltd</p>
                  
                  <p className="text-stone-500 pt-1">Corporate Headquarters:</p>
                  <p className="text-stone-900 font-semibold leading-relaxed">4A Alpha Avenue, Dr. Radhakrishnan Salai, Mylapore, Chennai, Tamil Nadu 600004</p>
                  
                  <p className="text-stone-500 pt-1">Primary Email:</p>
                  <p className="text-stone-[#aa841e] font-mono font-bold">support@glowcarebeauty.com</p>
                  
                  <p className="text-stone-500 pt-1">Board Helpline:</p>
                  <p className="text-stone-900 font-mono font-bold">+91 98765 43210</p>
                </div>
              </div>
            </div>

            {/* Core Values Rows */}
            <div className="border-t border-stone-150 pt-12 space-y-6">
              <h3 className="text-2xl font-display font-medium text-stone-900 text-center">Our Apothecary Values</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                
                <div className="p-6 bg-white border border-stone-200 rounded-2xl text-left">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-800 mb-4 font-mono font-bold">1</div>
                  <h4 className="text-sm font-bold text-stone-900 mb-2">Sustainable Sourcing</h4>
                  <p className="text-stone-500 text-xs leading-relaxed">
                    Our sandalwood oil is cultivated ethically from sustainable forest reserves in Mysore, supporting local farmers and preventing illegal harvesting.
                  </p>
                </div>

                <div className="p-6 bg-white border border-stone-200 rounded-2xl text-left">
                  <div className="w-8 h-8 rounded-lg bg-pink-100 flex items-center justify-center text-pink-800 mb-4 font-mono font-bold">2</div>
                  <h4 className="text-sm font-bold text-stone-900 mb-2">Bio-Active Integrity</h4>
                  <p className="text-stone-500 text-xs leading-relaxed">
                    We cold-press our aloes and hair oils under temperature-controlled environments, maintaining 99% molecular freshness.
                  </p>
                </div>

                <div className="p-6 bg-white border border-stone-200 rounded-2xl text-left">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-800 mb-4 font-mono font-bold">3</div>
                  <h4 className="text-sm font-bold text-stone-900 mb-2">Dermatologist Tested</h4>
                  <p className="text-stone-500 text-xs leading-relaxed">
                    Prior to launching any formulation, it undergoes thorough clinical trials confirming hypoallergenic compatibility on sensitive skin profiles.
                  </p>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* ROUTE TAB 4: CONTACT US & LIVE GOOGLE MAPS SHOWROOMS */}
        {activeTab === "contact" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24 space-y-16 animate-fade-in font-sans">
            
            <div className="text-center space-y-2 max-w-xl mx-auto">
              <span className="text-[10px] font-mono tracking-widest text-[#aa841e] uppercase font-bold">
                Get In Touch
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-medium text-stone-900 tracking-tight">
                Connect With Our Team
              </h2>
              <p className="text-stone-500 text-sm">
                Have questions regarding custom organic skincare regimes or a recent shipment? Reach out to support.
              </p>
            </div>

            {/* Two col layouts */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Form (Col-span 5) */}
              <div className="lg:col-span-5 bg-[#FAF7F2] border border-stone-200 p-6 md:p-8 rounded-[30px] shadow-sm text-left">
                <h3 className="font-display font-extrabold text-stone-900 text-2xl tracking-tight mb-4">Send Message</h3>
                
                {contactSuccess ? (
                  <div className="p-5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-mono uppercase tracking-widest font-extrabold leading-relaxed animate-fade-in">
                    ✓ Message Dispatched successfully. Our clinical advisors will respond back shortly!
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-stone-400 mb-1.5 font-bold">Display Name</label>
                      <input
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        placeholder="e.g. Sowndhar P."
                        className="w-full bg-white border border-stone-200 focus:border-amber-500 focus:outline-none rounded-xl px-4 py-2.5 text-stone-800 text-sm font-sans"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-stone-400 mb-1.5 font-bold">Digital Mailbox</label>
                      <input
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="e.g. sowndharp24@glowcare.com"
                        className="w-full bg-white border border-stone-200 focus:border-amber-500 focus:outline-none rounded-xl px-4 py-2.5 text-stone-800 text-sm font-sans"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-stone-400 mb-1.5 font-bold">Message Details</label>
                      <textarea
                        required
                        rows={4}
                        value={contactForm.msg}
                        onChange={(e) => setContactForm({ ...contactForm, msg: e.target.value })}
                        placeholder="Detail your beauty care enquiry..."
                        className="w-full bg-white border border-stone-200 focus:border-amber-500 focus:outline-none rounded-xl px-4 py-2.5 text-stone-800 text-sm font-sans"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-mono uppercase tracking-widest font-bold transition-colors cursor-pointer shadow"
                    >
                      Dispatch Mail
                    </button>
                  </form>
                )}

                <div className="mt-8 pt-6 border-t border-stone-200 space-y-4 font-sans text-xs text-stone-500 leading-relaxed">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Helpline: +91 98765 43210</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#E8A3A8] shrink-0" />
                    <span>Support: support@glowcarebeauty.com</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Google Maps and Experience Center (Col-span 7) */}
              <div className="lg:col-span-7 space-y-6">
                <GoogleMapsMock />
              </div>

            </div>

          </div>
        )}

        {/* ROUTE TAB 5: ORDER TRACKING LOGISTICS STATUS */}
        {activeTab === "tracking" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24 animate-fade-in font-sans">
            <OrderTracker />
          </div>
        )}

        {/* ROUTE TAB 6: CUSTOMER DASHBOARD OR PROFILE */}
        {activeTab === "dashboard" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24 animate-fade-in font-sans">
            <AccountDashboard currency={currency} USD_TO_INR={USD_TO_INR} />
          </div>
        )}

      </main>

      {/* 4. FOOTER (Branding, Legal terms, and Category links) */}
      <footer className="bg-stone-900 text-stone-400 py-16 border-t border-stone-850 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-left">
            
            {/* Branding Column */}
            <div className="space-y-4">
              <h4 className="text-white font-display font-extrabold text-2xl tracking-normal">
                GlowCare<span className="text-[#aa841e]">.</span>
              </h4>
              <p className="text-stone-500 text-xs sm:text-sm leading-relaxed">
                Organic botanical formulations designed scientifically to nourish and rejuvenate deep skin cells. Free from toxins. Crafted in Chennai, India.
              </p>
              <p className="text-stone-600 text-xs">
                © {new Date().getFullYear()} GlowCare Beauty Pvt Ltd. All rights reserved.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-3">
              <h5 className="text-[11px] font-mono tracking-widest text-[#aa841e] uppercase font-bold">Categories</h5>
              <ul className="space-y-2 text-xs">
                {["Skincare", "Haircare", "Bodycare", "Beauty", "Personal Care"].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => {
                        setSelectedCategory(item);
                        setActiveTab("shop");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Assistance Links */}
            <div className="space-y-3">
              <h5 className="text-[11px] font-mono tracking-widest text-[#aa841e] uppercase font-bold">Assistance</h5>
              <ul className="space-y-2 text-xs">
                {[
                  { label: "Boutique Location Search", tab: "contact" },
                  { label: "Track My Shipment", tab: "tracking" },
                  { label: "My Customer Profile", tab: "dashboard" },
                  { label: "Read Our Apothecary Story", tab: "about" }
                ].map((item, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => {
                        setActiveTab(item.tab as any);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div className="space-y-3">
              <h5 className="text-[11px] font-mono tracking-widest text-[#aa841e] uppercase font-bold">Corporate Legal</h5>
              <ul className="space-y-2 text-xs">
                <li>
                  <button onClick={() => alert("Terms and Conditions: All local and domestic beauty supply agreements apply. Corporate GlowCare Beauty Pvt Ltd Chennai, TN.")} className="hover:text-white transition-colors cursor-pointer">
                    Terms & Conditions
                  </button>
                </li>
                <li>
                  <button onClick={() => alert("Privacy Shield: GlowCare strictly secure user details via premium encryption algorithms.")} className="hover:text-white transition-colors cursor-pointer">
                    Privacy Policy & Cookies
                  </button>
                </li>
                <li>
                  <button onClick={() => alert("GlowCare Apothecary Store operates licensed boutiques in Chennai, Mumbai, and Bengaluru.")} className="hover:text-white transition-colors cursor-pointer text-left">
                    Regulatory Licensing ID
                  </button>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </footer>

      {/* 5. DRAWER LAYER 1: SHOPPING CART DRAW PANEL */}
      {isCartOpen && (
        <div id="drawer-cart" className="fixed inset-0 z-[1000] flex justify-end font-sans">
          
          {/* Backdrop */}
          <div
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-stone-900/45 backdrop-blur-sm transition-opacity cursor-pointer duration-500"
          />

          {/* Slide out Cart Drawer panel */}
          <div className="w-full sm:w-[460px] bg-[#FCFAF7] border-l border-stone-200 h-full relative z-[1010] shadow-2xl flex flex-col justify-between overflow-hidden animate-slide-left text-left">
            
            {/* Header */}
            <div>
              <div className="p-6 bg-stone-900 text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-amber-400" />
                  <h4 className="font-display font-bold text-lg">My GlowCare Basket</h4>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1 hover:bg-stone-800 rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5 text-stone-300 hover:text-white" />
                </button>
              </div>

              {/* Items List */}
              <div className="p-6 overflow-y-auto max-h-[50vh] space-y-4">
                {cart.length > 0 ? (
                  cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="p-4 bg-white border border-stone-150 rounded-2xl flex gap-3 items-center justify-between shadow-sm animate-fade-in"
                    >
                      <div className="w-14 h-14 bg-[#FCFAF6] border border-stone-100 rounded-lg p-1.5 shrink-0 flex items-center justify-center">
                        <img
                          src={item.product.imageUrl}
                          alt={item.product.name}
                          className="max-h-full object-contain mix-blend-multiply"
                        />
                      </div>

                      <div className="flex-1 text-xs">
                        <h5 className="font-bold text-stone-900">{item.product.name}</h5>
                        <p className="text-stone-400 text-[10px] uppercase font-mono font-bold tracking-wider mt-0.5">{item.product.category}</p>
                        <p className="font-mono text-stone-700 mt-1 font-extrabold">{formatPrice(item.product.price)} each</p>
                      </div>

                      {/* Quantity counters */}
                      <div className="flex items-center gap-2 border border-stone-200 rounded-lg bg-stone-50 select-none">
                        <button
                          onClick={() => handleUpdateCartQty(item.product.id, -1)}
                          className="px-2.5 py-1 hover:bg-stone-100 cursor-pointer text-xs font-mono font-bold"
                        >
                          -
                        </button>
                        <span className="text-xs font-mono font-bold text-stone-800">{item.quantity}</span>
                        <button
                          onClick={() => handleUpdateCartQty(item.product.id, 1)}
                          className="px-2.5 py-1 hover:bg-stone-100 cursor-pointer text-xs font-mono font-bold"
                        >
                          +
                        </button>
                      </div>

                    </div>
                  ))
                ) : (
                  <div className="text-center py-10 font-mono text-stone-400 space-y-2 select-none">
                    <Inbox className="w-10 h-10 mx-auto text-stone-300" />
                    <p className="text-xs">Your basket is entirely empty.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Calculations & Checkout Forms */}
            <div className="p-6 bg-white border-t border-stone-200 space-y-5">
              
              <div className="space-y-2 text-xs font-mono text-stone-500">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-stone-800 font-bold">{formatPrice(cartSubtotal)}</span>
                </div>

                {appliedPromo && (
                  <div className="flex justify-between text-amber-700 font-extrabold uppercase">
                    <span>GlowCare Voucher 30%</span>
                    <span>-{formatPrice(cartDiscountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Express Courier Ship</span>
                  <span className="text-stone-800 font-bold">
                    {cartShippingCost === 0 ? "FREE" : formatPrice(cartShippingCost)}
                  </span>
                </div>

                <div className="flex justify-between text-sm font-bold text-stone-900 pt-2 border-t border-stone-100">
                  <span>Grand Total</span>
                  <span className="font-extrabold text-[#aa841e] font-mono">{formatPrice(cartTotalAmount)}</span>
                </div>
              </div>

              {/* Promo code field */}
              {cart.length > 0 && (
                <form onSubmit={applyPromoCode} className="flex gap-2">
                  <input
                    type="text"
                    value={promoCodeInput}
                    onChange={(e) => setPromoCodeInput(e.target.value)}
                    placeholder="ENTER KODE (e.g. GLOWCARE30)"
                    className="flex-1 bg-[#FAF6F0] border border-stone-200 focus:border-amber-500 focus:outline-none rounded-xl px-3 py-2 text-[10px] text-stone-800 placeholder-stone-450 tracking-widest font-mono select-all font-bold"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#FAF6F0] hover:bg-stone-100 text-stone-700 text-[10px] tracking-widest font-mono uppercase font-bold rounded-xl border border-stone-250 cursor-pointer"
                  >
                    Apply code
                  </button>
                </form>
              )}

              {/* Action trigger checkout buttons */}
              {cart.length > 0 && (
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setCheckoutActive(true);
                  }}
                  className="w-full py-4 bg-stone-900 hover:bg-stone-800 text-white text-[11px] font-mono tracking-widest uppercase font-extrabold rounded-xl shadow-lg cursor-pointer"
                >
                  Initiate Secure Checkout
                </button>
              )}
            </div>

          </div>
        </div>
      )}

      {/* DRAWER LAYER 2: CHROME DYNAMIC REVIEW / INSPECT MODAL WINDOW */}
      {inspectProduct && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 font-sans leading-relaxed">
          {/* Backdrop */}
          <div
            onClick={() => {
              setInspectProduct(null);
              setIsEditingProduct3D(false);
            }}
            className="absolute inset-0 bg-stone-900/60 backdrop-blur-md transition-opacity cursor-pointer duration-500"
          />

          {/* Inspect Overlay Container Frame */}
          <div className="w-full max-w-5xl max-h-[92vh] bg-white border border-stone-200 rounded-[32px] relative z-[1010] shadow-2xl text-stone-800 flex flex-col md:flex-row overflow-y-auto animate-zoom-in">
            
            {/* Close Button */}
            <button
              onClick={() => {
                setInspectProduct(null);
                setIsEditingProduct3D(false);
              }}
              className="absolute top-4 right-4 z-20 p-2 bg-white/90 text-stone-500 hover:text-stone-900 rounded-xl cursor-pointer shadow-md border border-stone-205"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Col: Photo / 3D Scene Interactive */}
            <div className="md:w-1/2 aspect-square md:aspect-auto md:h-inherit relative bg-[#FCFAF6] flex flex-col justify-between border-b md:border-b-0 md:border-r border-stone-150">
              
              <div className="p-6 md:p-8">
                <div className="flex items-center justify-between gap-2 flex-wrap sm:flex-nowrap">
                  <span className="text-[10px] font-mono tracking-widest text-[#aa841e] bg-amber-50 px-2.5 py-1 rounded border border-amber-200 select-none font-bold">
                    {isEditingProduct3D ? editForm.category : inspectProduct.category} Collection
                  </span>
                  
                  {!isEditingProduct3D && inspectProduct.imageUrl && (
                    <div className="flex bg-white border border-stone-200 p-0.5 rounded-lg shrink-0 font-mono text-[9px] tracking-wide uppercase select-none font-bold">
                      <button
                        onClick={() => setInspectVisualMode("image")}
                        className={`px-2 py-1 rounded transition-all cursor-pointer ${
                          inspectVisualMode === "image"
                            ? "bg-stone-900 text-white"
                            : "text-stone-400 hover:text-stone-700"
                        }`}
                      >
                        Photo View
                      </button>
                      <button
                        onClick={() => setInspectVisualMode("3d")}
                        className={`px-2 py-1 rounded transition-all cursor-pointer ${
                          inspectVisualMode === "3d"
                            ? "bg-stone-900 text-white"
                            : "text-stone-400 hover:text-stone-700"
                        }`}
                      >
                        3D View
                      </button>
                    </div>
                  )}

                  {isEditingProduct3D && (
                    <div className="bg-amber-100 text-amber-800 text-[9px] font-mono tracking-wider px-2 py-1 rounded border border-amber-300 font-bold select-none uppercase">
                      Live 3D Editor
                    </div>
                  )}
                </div>

                <h3 className="text-2xl sm:text-3xl font-display font-medium tracking-tight mt-3 text-stone-900 leading-tight">
                  {isEditingProduct3D ? editForm.name : inspectProduct.name}
                </h3>
                <p className="text-[#aa841e] text-xs sm:text-sm mt-1 font-mono tracking-wider font-extrabold uppercase leading-none">
                  {isEditingProduct3D ? editForm.tagline : inspectProduct.tagline}
                </p>
              </div>

              {/* presentation element (image / Three.js 3D renderer scene) */}
              <div className="w-full h-[280px] sm:h-[350px] relative overflow-hidden flex items-center justify-center bg-[#FCFAF6] select-none">
                {isEditingProduct3D ? (
                  <div className="w-full h-full animate-fade-in relative z-10 bg-[#FFF]/40">
                    <ThreeCanvas key={`${editForm.modelType}-${editForm.imageColor}`} modelType={editForm.modelType} colorHex={editForm.imageColor} />
                  </div>
                ) : inspectVisualMode === "image" && inspectProduct.imageUrl ? (
                  <div className="absolute inset-0 w-full h-full p-4 flex items-center justify-center">
                    <img
                      src={inspectProduct.imageUrl}
                      alt={inspectProduct.name}
                      className="max-w-[85%] max-h-[85%] object-contain mix-blend-multiply drop-shadow-xl"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ) : (
                  <div className="w-full h-full animate-fade-in relative z-10 bg-[#FFF]/40">
                    <ThreeCanvas key={`${inspectProduct.modelType}-${inspectProduct.imageColor}`} modelType={inspectProduct.modelType} colorHex={inspectProduct.imageColor} />
                  </div>
                )}
              </div>

              {/* bottom rates */}
              <div className="p-6 md:p-8 border-t border-stone-150 py-4 flex items-center justify-between text-xs font-mono select-none">
                <div className="text-left">
                  <span className="text-stone-400 block uppercase tracking-wider font-bold">Acquisition Rate</span>
                  <span className="text-[#1c1917] text-xl font-bold mt-0.5">{formatPrice(isEditingProduct3D ? editForm.price : inspectProduct.price)}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-stone-600 font-sans">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span className="font-extrabold text-[#1c1917]">{inspectProduct.rating}</span>
                  <span className="text-stone-400 text-[10px]">({inspectProduct.reviewsCount} verified reviews)</span>
                </div>
              </div>
            </div>

            {/* Right Col: Specifications or custom 3D Configuration workspace */}
            {isEditingProduct3D ? (
              <div className="md:w-1/2 p-6 md:p-10 space-y-6 overflow-y-auto max-h-[85vh] md:max-h-[92vh] text-left bg-stone-50/50">
                <div className="pb-4 border-b border-stone-200">
                  <div className="flex items-center gap-2 mb-1">
                    <Palette className="w-5 h-5 text-[#aa841e]" />
                    <h4 className="font-display font-medium text-lg text-stone-900">Apothecary 3D Configurator</h4>
                  </div>
                  <p className="text-xs text-stone-500 font-sans">
                    Customize this product's shape, glow matrix, and catalog metadata in real-time.
                  </p>
                </div>

                {/* 1. Custom 3D Shape Selection */}
                <div className="space-y-3">
                  <span className="block text-[11px] font-mono tracking-wider text-stone-400 uppercase font-bold">
                    3D Model Shape Template
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {[
                      { type: "facewash", label: "Dispenser Vessel" },
                      { type: "chronos", label: "Compact Jar" },
                      { type: "scope", label: "Dropper Bottle" },
                      { type: "audio", label: "Artisanal Disk" },
                      { type: "oculus", label: "Spatial Visor" },
                      { type: "footwear", label: "Kinetic Sneaker" },
                      { type: "vehicle", label: "Wedge Cruiser" },
                      { type: "apparel", label: "Energy Sphere" },
                    ].map((btn) => (
                      <button
                        key={btn.type}
                        type="button"
                        onClick={() => setEditForm((prev) => ({ ...prev, modelType: btn.type as any }))}
                        className={`p-3 rounded-xl border font-medium transition-all text-left cursor-pointer flex flex-col justify-between ${
                          editForm.modelType === btn.type
                            ? "bg-amber-600 border-amber-600 text-white shadow-md scale-[1.02]"
                            : "bg-white border-stone-200 hover:border-stone-400 text-stone-700"
                        }`}
                      >
                        <span className="block font-mono text-[10px] uppercase font-bold tracking-wider mb-1">
                          {btn.label}
                        </span>
                        <span className="text-[9px] opacity-70 font-mono block">
                          type: {btn.type}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Glow and Packaging Theme Color Picker */}
                <div className="space-y-3">
                  <span className="block text-[11px] font-mono tracking-wider text-stone-400 uppercase font-bold">
                    Luminous Glow Neon Color
                  </span>
                  <div className="flex flex-wrap gap-2.5 bg-white p-3 rounded-2xl border border-stone-150">
                    {[
                      { hex: "#ec4899", name: "Rose Pink" },
                      { hex: "#10b981", name: "Botanical Green" },
                      { hex: "#ea580c", name: "Jasmine Gold" },
                      { hex: "#7c3aed", name: "Lavender" },
                      { hex: "#06b6d4", name: "Cool Cyan" },
                      { hex: "#1c1917", name: "Obsidian Black" },
                      { hex: "#ef4444", name: "Clinical Red" },
                    ].map((col) => (
                      <button
                        key={col.hex}
                        type="button"
                        onClick={() => setEditForm((prev) => ({ ...prev, imageColor: col.hex }))}
                        title={col.name}
                        className={`w-9 h-9 rounded-full transition-all cursor-pointer relative flex items-center justify-center border-2 ${
                          editForm.imageColor === col.hex
                            ? "border-amber-600 shadow-md scale-110"
                            : "border-transparent hover:scale-105 border-stone-200"
                        }`}
                        style={{ backgroundColor: col.hex }}
                      >
                        {editForm.imageColor === col.hex && (
                          <Check className="w-4 h-4 text-white drop-shadow" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. General Form Inputs */}
                <div className="space-y-4 pt-4 border-t border-stone-200">
                  <h5 className="font-mono text-[10px] tracking-widest text-[#aa841e] uppercase font-bold">
                    Catalog Specifications Form
                  </h5>

                  <div className="space-y-1">
                    <span className="block text-[10px] font-mono tracking-wider text-stone-400 uppercase font-bold">
                      Design Title / Name
                    </span>
                    <input
                      type="text"
                      className="w-full px-3 py-2 bg-white border border-stone-220 rounded-xl font-sans text-xs focus:outline-none focus:ring-1 focus:ring-stone-900"
                      value={editForm.name}
                      onChange={(e) => setEditForm((prev) => ({ ...prev, name: e.target.value }))}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <span className="block text-[10px] font-mono tracking-wider text-stone-400 uppercase font-bold">
                        Tagline Profile
                      </span>
                      <input
                        type="text"
                        className="w-full px-3 py-2 bg-white border border-stone-220 rounded-xl font-sans text-xs focus:outline-none focus:ring-1 focus:ring-stone-900"
                        value={editForm.tagline}
                        onChange={(e) => setEditForm((prev) => ({ ...prev, tagline: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-1">
                      <span className="block text-[10px] font-mono tracking-wider text-stone-400 uppercase font-bold">
                        Acquisition Rate ({currency === "INR" ? "INR ₹ Equivalent" : "USD $"})
                      </span>
                      {currency === "INR" ? (
                        <div className="flex gap-2 items-center">
                          <input
                            type="number"
                            className="bg-white border border-stone-220 rounded-xl px-3 py-2 font-mono text-xs w-28 focus:outline-none focus:ring-1 focus:ring-stone-900"
                            value={Math.round(editForm.price * USD_TO_INR)}
                            onChange={(e) => {
                              const inrVal = parseFloat(e.target.value) || 0;
                              setEditForm((prev) => ({ ...prev, price: Number((inrVal / USD_TO_INR).toFixed(2)) }));
                            }}
                          />
                          <span className="text-[10px] text-stone-400 font-mono">(${editForm.price.toFixed(2)} USD)</span>
                        </div>
                      ) : (
                        <input
                          type="number"
                          className="w-full px-3 py-2 bg-white border border-stone-220 rounded-xl font-mono text-xs focus:outline-none focus:ring-1 focus:ring-stone-900"
                          value={editForm.price}
                          onChange={(e) => setEditForm((prev) => ({ ...prev, price: parseFloat(e.target.value) || 0 }))}
                        />
                      )}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="block text-[10px] font-mono tracking-wider text-stone-400 uppercase font-bold">
                      Apothecary Description
                    </span>
                    <textarea
                      rows={3}
                      className="w-full px-3 py-2 bg-white border border-stone-220 rounded-xl font-sans text-xs focus:outline-none focus:ring-1 focus:ring-stone-900 leading-relaxed"
                      value={editForm.description}
                      onChange={(e) => setEditForm((prev) => ({ ...prev, description: e.target.value }))}
                    />
                  </div>
                </div>

                {/* 4. Action triggers for Saving */}
                <div className="flex gap-3 pt-6 border-t border-stone-200">
                  <button
                    type="button"
                    onClick={() => setIsEditingProduct3D(false)}
                    className="flex-1 py-3 bg-stone-100 hover:bg-stone-200 border border-stone-300 text-stone-600 rounded-xl font-mono text-[10px] uppercase font-bold tracking-wider cursor-pointer transition-colors"
                  >
                    Discard Edits
                  </button>

                  <button
                    type="button"
                    onClick={save3DProductEdits}
                    className="flex-1 py-3 bg-stone-950 hover:bg-stone-900 text-white rounded-xl font-mono text-[10px] uppercase font-bold tracking-widest cursor-pointer shadow-md flex items-center justify-center gap-1.5"
                  >
                    <Check className="w-3.5 h-3.5 text-amber-500" />
                    Apply Design & Save
                  </button>
                </div>
              </div>
            ) : (
              <div className="md:w-1/2 p-6 md:p-10 space-y-8 overflow-y-auto max-h-[85vh] md:max-h-[92vh] text-left">
                
                {/* Product long details copy */}
                <div className="space-y-4">
                  <h4 className="font-mono text-[9px] tracking-widest text-[#aa841e] uppercase font-bold">Skincare Monograph</h4>
                  <p className="text-stone-600 text-sm leading-relaxed font-sans">
                    {inspectProduct.longDescription}
                  </p>
                </div>

                {/* Feature list tags outlines */}
                <div className="space-y-4 pt-2 border-t border-stone-100">
                  <h5 className="font-mono text-[9px] tracking-widest text-stone-400 uppercase font-bold">Clinical Action Credentials</h5>
                  <ul className="grid grid-cols-1 gap-2.5 text-xs text-stone-600">
                    {inspectProduct.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <div className="p-1 rounded bg-amber-50 text-amber-800 mt-0.5 flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 text-[#aa841e]" strokeWidth={3} />
                        </div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Specifications tables */}
                <div className="space-y-2 pt-2 border-t border-stone-100">
                  <h5 className="font-mono text-[9px] tracking-widest text-stone-400 uppercase font-bold">Chemical Specs Grid</h5>
                  <div className="border border-stone-150 rounded-xl overflow-hidden text-xs">
                    {inspectProduct.specs.map((item, idx) => (
                      <div key={idx} className="grid grid-cols-3 p-3 border-b border-stone-150 last:border-b-0 even:bg-stone-50">
                        <span className="font-mono font-bold text-stone-400 tracking-wide uppercase col-span-1">{item.label}</span>
                        <span className="text-stone-700 col-span-2 text-left pl-3 font-semibold">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Edit with 3D button directly inside specifications column */}
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setInspectVisualMode("3d");
                      setEditForm({
                        name: inspectProduct.name,
                        tagline: inspectProduct.tagline,
                        price: inspectProduct.price,
                        modelType: inspectProduct.modelType,
                        imageColor: inspectProduct.imageColor || "#06b6d4",
                        category: inspectProduct.category,
                        description: inspectProduct.description || "",
                      });
                      setIsEditingProduct3D(true);
                    }}
                    className="w-full py-3 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-300 text-[#aa841e] rounded-xl font-mono text-[10px] uppercase font-extrabold tracking-widest cursor-pointer transition-all flex items-center justify-center gap-2"
                  >
                    <Palette className="w-4 h-4 text-[#aa841e]" />
                    <span>Customize model with 3D Editor</span>
                  </button>
                </div>

                {/* Action buttons triggers */}
                <div className="flex gap-3 pt-4 border-t border-stone-100">
                  <button
                    onClick={() => toggleWishlist(inspectProduct.id)}
                    className="px-4 py-3 bg-[#FAF7F2] hover:bg-stone-100 border border-stone-250 text-stone-600 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <Heart className={`w-4 h-4 ${wishlist.includes(inspectProduct.id) ? "fill-rose-500 text-rose-500" : ""}`} />
                    <span className="font-mono text-[10px] uppercase font-bold tracking-wider">Save</span>
                  </button>

                  <button
                    onClick={() => {
                      handleAddToCart(inspectProduct);
                      setInspectProduct(null); // Close modal
                    }}
                    className="flex-1 py-3 bg-stone-900 hover:bg-stone-850 text-white rounded-xl font-mono text-[10px] uppercase font-bold tracking-widest cursor-pointer shadow"
                  >
                    Place Capsule in Basket
                  </button>
                </div>

                {/* CUSTOM REVIEWS LIST BOX COMPONENT */}
                <div className="pt-6 border-t border-stone-100">
                  <ReviewList
                    product={inspectProduct}
                    onAddReview={handleAddReview}
                  />
                </div>

              </div>
            )}

             {/* DRAWER LAYER 3: CHECKOUT OVERLAY WINDOW */}
      {checkoutActive && (
        <div id="modal-checkout" className="fixed inset-0 z-[1000] flex items-center justify-center p-2 sm:p-4 font-sans text-stone-800">
          
          {/* Backdrop closes checkout */}
          <div
            onClick={() => setCheckoutActive(false)}
            className="absolute inset-0 bg-stone-900/60 backdrop-blur-md transition-opacity cursor-pointer duration-500"
          />
1
          {/* Checkout Frame Body */}
          <div className="w-full max-w-5xl max-h-[95vh] bg-[#F1F3F6] border border-stone-200 rounded-3xl relative z-[1010] shadow-2xl flex flex-col overflow-hidden animate-zoom-in text-left">
            
            {/* Header top banner */}
            <div className="bg-white px-6 py-4 flex justify-between items-center border-b border-stone-200 shadow-sm shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="bg-[#2874f0] text-white p-1.5 rounded-lg select-none">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-sans font-extrabold text-stone-950 text-base md:text-lg tracking-tight">GlowCare Checkout</h3>
                  <p className="text-[10px] text-stone-400 font-mono uppercase font-bold tracking-widest">Flipkart Styled Ordered Architecture</p>
                </div>
              </div>
              
              <button
                onClick={() => {
                  setCheckoutActive(false);
                  setGeneratedOrderToken(null);
                }}
                className="p-2 bg-stone-50 hover:bg-stone-100 text-stone-500 hover:text-stone-900 rounded-full cursor-pointer transition-colors"
                id="close-checkout"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Layout body */}
            <div className="flex flex-col lg:flex-row overflow-y-auto flex-1">
              
              {/* Left Column: Flipkart sequential accordions (LG w-[65%]) */}
              <div className="lg:w-[65%] p-3 sm:p-5 space-y-4 overflow-y-auto flex-1">
                
                {generatedOrderToken ? (
                  // Success Completion page output!
                  <div className="bg-white border border-emerald-100 rounded-2xl p-8 text-center max-w-md mx-auto my-6 space-y-5 animate-fade-in font-sans leading-relaxed shadowURL shadow-sm">
                    <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto select-none border-4 border-emerald-100 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                      <Check className="w-8 h-8 text-white" strokeWidth={3} />
                    </div>
                    
                    <div>
                      <h3 className="font-sans font-extrabold text-stone-900 text-xl tracking-tight">
                         Order Placed Successfully!
                      </h3>
                      <p className="text-[10px] text-emerald-600 font-mono font-bold tracking-widest uppercase mt-1">Status: Assigned to Blue Dart Express</p>
                    </div>
                    
                    <p className="text-stone-500 text-xs sm:text-sm">
                      Congratulations, Sowndhar! Your premium hand-crafted GlowCare beauty products are being custom-packed in our gold-embossed boxes.
                    </p>

                    <div className="bg-[#FAF9F6] border border-stone-200 rounded-2xl p-4 font-mono text-xs space-y-1.5 shadow-sm">
                      <p className="text-stone-400 font-bold tracking-widest text-[9px] uppercase">Your Flipkart Bill Tracking ID</p>
                      <p className="text-[#aa841e] text-lg font-bold select-all tracking-wider">{generatedOrderToken}</p>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row justify-center gap-2">
                      <button
                        onClick={() => {
                          setCheckoutActive(false);
                          setGeneratedOrderToken(null);
                          setActiveTab("tracking");
                          // Populate search query on tracking tab automatically for user!
                          const tokenVal = generatedOrderToken;
                          setTimeout(() => {
                            const trackInput = document.querySelector('input[placeholder="e.g. GLOW-8921"]') as HTMLInputElement;
                            if (trackInput) {
                              trackInput.value = tokenVal;
                              // trigger a track action of form
                              const trackBtn = trackInput.parentElement?.nextElementSibling as HTMLButtonElement | null;
                              if (trackBtn) {
                                trackBtn.click();
                              }
                            }
                          }, 150);
                        }}
                        className="px-6 py-3 bg-[#aa841e] hover:bg-[#aa841e]/90 text-white rounded-xl text-xs font-mono uppercase tracking-widest font-bold cursor-pointer transition-all shadow-md flex items-center justify-center gap-1.5"
                      >
                        <Truck className="w-4 h-4" /> Track Flipkart Courier
                      </button>

                      <button
                        onClick={() => {
                          setCheckoutActive(false);
                          setGeneratedOrderToken(null);
                          setActiveTab("dashboard");
                        }}
                        className="px-5 py-3 border border-stone-250 bg-white hover:bg-stone-50 text-stone-600 rounded-xl text-xs font-mono uppercase tracking-widest font-bold cursor-pointer transition-colors"
                      >
                        Go to My Orders
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* STEP 1: USER LOGIN PANEL */}
                    <div className="bg-white rounded-xl shadow-sm border border-stone-150 overflow-hidden">
                      <div className={`flex items-center justify-between p-4 ${checkoutStep === 1 ? "bg-[#2874f0]/5" : "bg-white"}`}>
                        <div className="flex items-center gap-3">
                          <span className={`w-6 h-6 rounded-md flex items-center justify-center text-[11px] font-mono font-bold ${
                            checkoutStep > 1 ? "bg-emerald-500 text-white" : "bg-stone-100 text-[#2874f0]"
                          }`}>
                            {checkoutStep > 1 ? <Check className="w-3.5 h-3.5" strokeWidth={3} /> : "1"}
                          </span>
                          <div>
                            <span className="text-xs font-mono text-stone-400 font-bold uppercase tracking-wider block leading-none">Step 1</span>
                            <span className="text-sm font-sans font-extrabold text-stone-850 uppercase tracking-tight">LOGIN & IDENTIFICATION</span>
                          </div>
                        </div>
                        {checkoutStep > 1 && (
                          <button 
                            onClick={() => setCheckoutStep(1)}
                            className="bg-white border border-stone-200 hover:border-[#2874f0] text-[#2874f0] text-[10px] font-mono uppercase tracking-widest font-bold px-3 py-1.5 rounded-lg cursor-pointer transition-all hover:bg-[#2874f0]/5"
                          >
                            Change
                          </button>
                        )}
                      </div>
                      
                      {checkoutStep === 1 ? (
                        <div className="p-5 border-t border-stone-100 bg-[#FAF9F6] grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
                          <div>
                            <p className="text-xs text-stone-400 font-mono uppercase">AUTHENTICATED PROFILE</p>
                            <h4 className="text-sm font-sans font-bold text-stone-800 mt-1">{checkoutForm.name} (Sowndhar P.)</h4>
                            <p className="text-xs text-[#2874f0] font-mono mt-0.5">{checkoutForm.email}</p>
                          </div>
                          <div className="flex flex-col justify-between items-end">
                            <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded bg-amber-500 text-stone-900 uppercase">Glow VIP Member</span>
                            <button
                              onClick={() => setCheckoutStep(2)}
                              className="mt-4 px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-xs font-mono uppercase font-bold tracking-wider cursor-pointer"
                            >
                              Continue to Address
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="px-5 py-3 border-t border-stone-50 bg-[#FBFBFA] flex items-center justify-between text-xs text-stone-600 font-mono">
                          <span>Verified: <strong className="text-stone-900 font-sans">{checkoutForm.name}</strong> • +91 98401 23456</span>
                          <span className="text-stone-400 font-semibold italic text-[10px]">Active Session</span>
                        </div>
                      )}
                    </div>

                    {/* STEP 2: DELIVERY ADDRESS PANEL */}
                    <div className="bg-white rounded-xl shadow-sm border border-stone-150 overflow-hidden">
                      <div className={`flex items-center justify-between p-4 ${checkoutStep === 2 ? "bg-[#2874f0]/5 border-b border-[#2874f0]/10" : "bg-white"}`}>
                        <div className="flex items-center gap-3">
                          <span className={`w-6 h-6 rounded-md flex items-center justify-center text-[11px] font-mono font-bold ${
                            checkoutStep > 2 ? "bg-emerald-500 text-white" : checkoutStep === 2 ? "bg-[#2874f0] text-white" : "bg-stone-100 text-stone-400"
                          }`}>
                            {checkoutStep > 2 ? <Check className="w-3.5 h-3.5" strokeWidth={3} /> : "2"}
                          </span>
                          <div>
                            <span className="text-xs font-mono text-stone-400 font-bold uppercase tracking-wider block leading-none">Step 2</span>
                            <span className="text-sm font-sans font-extrabold text-stone-850 uppercase tracking-tight">DELIVERY ADDRESS</span>
                          </div>
                        </div>
                        {checkoutStep > 2 && (
                          <button 
                            onClick={() => setCheckoutStep(2)}
                            className="bg-white border border-stone-200 hover:border-[#2874f0] text-[#2874f0] text-[10px] font-mono uppercase tracking-widest font-bold px-3 py-1.5 rounded-lg cursor-pointer transition-all hover:bg-[#2874f0]/5"
                          >
                            Change
                          </button>
                        )}
                      </div>

                      {checkoutStep === 2 ? (
                        <div className="p-4 sm:p-6 bg-white space-y-4 animate-fade-in font-sans">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                            
                            <div>
                              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 mb-1 font-bold">Recipient Full Name</label>
                              <input
                                type="text"
                                required
                                value={checkoutForm.name}
                                onChange={(e) => setCheckoutForm({ ...checkoutForm, name: e.target.value })}
                                className="w-full bg-white border border-stone-200 focus:border-[#2874f0] text-stone-800 text-sm font-sans rounded-xl px-4 py-2.5 outline-none transition-colors"
                                placeholder="e.g. Sowndhar P."
                              />
                            </div>

                            <div>
                              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 mb-1 font-bold">10-Digit Indian Phone Number</label>
                              <input
                                type="tel"
                                required
                                maxLength={14}
                                value={mobileNumber}
                                onChange={(e) => setMobileNumber(e.target.value)}
                                className="w-full bg-white border border-stone-200 focus:border-[#2874f0] text-stone-800 text-sm font-mono rounded-xl px-4 py-2.5 outline-none transition-colors"
                                placeholder="e.g. 98401 23456"
                              />
                            </div>

                            <div className="sm:col-span-2">
                              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 mb-1 font-bold">Flat House No, Building, Street Road</label>
                              <input
                                type="text"
                                required
                                value={checkoutForm.address}
                                onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })}
                                className="w-full bg-white border border-stone-200 focus:border-[#2874f0] text-stone-800 text-sm font-sans rounded-xl px-4 py-2.5 outline-none transition-colors"
                                placeholder="e.g. 4A Alpha Avenue, Dr. Radhakrishnan Salai"
                              />
                            </div>

                            <div>
                              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 mb-1 font-bold">Locality / Area</label>
                              <input
                                type="text"
                                required
                                value={locality}
                                onChange={(e) => setLocality(e.target.value)}
                                className="w-full bg-white border border-stone-200 focus:border-[#2874f0] text-stone-800 text-sm font-sans rounded-xl px-4 py-2.5 outline-none transition-colors"
                                placeholder="e.g. Mylapore"
                              />
                            </div>

                            <div>
                              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 mb-1 font-bold">Landmark (Optional)</label>
                              <input
                                type="text"
                                value={landmark}
                                onChange={(e) => setLandmark(e.target.value)}
                                className="w-full bg-white border border-stone-200 focus:border-[#2874f0] text-stone-800 text-sm font-sans rounded-xl px-4 py-2.5 outline-none transition-colors"
                                placeholder="e.g. Near Mylapore Tank"
                              />
                            </div>

                            <div>
                              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 mb-1 font-bold">Pincode (6 Digits)</label>
                              <input
                                type="text"
                                required
                                maxLength={6}
                                value={checkoutForm.postalCode}
                                onChange={(e) => setCheckoutForm({ ...checkoutForm, postalCode: e.target.value })}
                                className="w-full bg-white border border-stone-200 focus:border-[#2874f0] text-stone-800 text-sm font-mono rounded-xl px-4 py-2.5 outline-none transition-colors"
                                placeholder="600004"
                              />
                            </div>

                            <div>
                              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 mb-1 font-bold">City & State</label>
                              <div className="grid grid-cols-2 gap-2">
                                <input
                                  type="text"
                                  required
                                  value={checkoutForm.city}
                                  onChange={(e) => setCheckoutForm({ ...checkoutForm, city: e.target.value })}
                                  className="w-full bg-white border border-stone-200 focus:border-[#2874f0] text-stone-800 text-xs rounded-xl px-2 py-2.5 outline-none"
                                />
                                <input
                                  type="text"
                                  required
                                  value={checkoutForm.state}
                                  onChange={(e) => setCheckoutForm({ ...checkoutForm, state: e.target.value })}
                                  className="w-full bg-white border border-stone-200 focus:border-[#2874f0] text-stone-800 text-xs rounded-xl px-2 py-2.5 outline-none"
                                />
                              </div>
                            </div>

                            <div className="sm:col-span-2 pt-2">
                              <span className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 mb-2 font-bold">Address Residence Type</span>
                              <div className="flex gap-4">
                                <label className="flex items-center gap-1.5 font-sans text-xs text-stone-750 cursor-pointer select-none">
                                  <input 
                                    type="radio" 
                                    name="addressType" 
                                    checked={addressType === "Home"}
                                    onChange={() => setAddressType("Home")}
                                    className="w-4 h-4 text-[#2874f0] accent-[#2874f0]" 
                                  />
                                  <span>🏠 HOME (All day distribution)</span>
                                </label>
                                <label className="flex items-center gap-1.5 font-sans text-xs text-stone-750 cursor-pointer select-none">
                                  <input 
                                    type="radio" 
                                    name="addressType"
                                    checked={addressType === "Work"}
                                    onChange={() => setAddressType("Work")}
                                    className="w-4 h-4 text-[#2874f0] accent-[#2874f0]" 
                                  />
                                  <span>🏢 WORK (9 AM - 5 PM distribution)</span>
                                </label>
                              </div>
                            </div>

                          </div>

                          <div className="pt-4 border-t border-stone-100 flex justify-end">
                            <button
                              type="button"
                              onClick={() => {
                                if (checkoutForm.name && checkoutForm.address && checkoutForm.postalCode && checkoutForm.city) {
                                  setCheckoutStep(3);
                                } else {
                                  alert("Please complete required address coordinates first.");
                                }
                              }}
                              className="px-6 py-3 bg-[#fb641b] hover:bg-[#fb5509] text-white font-sans text-xs uppercase font-extrabold tracking-widest rounded-lg cursor-pointer transition-all shadow-md active:translate-y-0.5"
                            >
                              Deliver Here & Continue
                            </button>
                          </div>
                        </div>
                      ) : (
                        checkoutStep > 2 && (
                          <div className="p-4 bg-[#FBFBFA] border-t border-stone-50 flex items-start gap-3 text-xs leading-relaxed">
                            <MapPin className="w-4 h-4 text-stone-400 mt-0.5 shrink-0" />
                            <div>
                              <p className="font-sans font-bold text-stone-850">
                                {checkoutForm.name} <span className="bg-stone-200 text-stone-700 rounded-md font-mono text-[9px] px-1.5 py-0.5 uppercase ml-1.5">{addressType}</span>
                              </p>
                              <p className="text-stone-500 font-sans mt-0.5">
                                {checkoutForm.address}, {locality}, {landmark ? `landmark: ${landmark}, ` : ""}{checkoutForm.city}, {checkoutForm.state} - {checkoutForm.postalCode}
                              </p>
                              <p className="font-mono text-[10px] text-stone-500 mt-1 font-semibold">Contact: {mobileNumber}</p>
                            </div>
                          </div>
                        )
                      )}
                    </div>

                    {/* STEP 3: ORDER SUMMARY */}
                    <div className="bg-white rounded-xl shadow-sm border border-stone-150 overflow-hidden">
                      <div className={`flex items-center justify-between p-4 ${checkoutStep === 3 ? "bg-[#2874f0]/5 border-b border-[#2874f0]/10" : "bg-white"}`}>
                        <div className="flex items-center gap-3">
                          <span className={`w-6 h-6 rounded-md flex items-center justify-center text-[11px] font-mono font-bold ${
                            checkoutStep > 3 ? "bg-emerald-500 text-white" : checkoutStep === 3 ? "bg-[#2874f0] text-white" : "bg-stone-100 text-stone-400"
                          }`}>
                            {checkoutStep > 3 ? <Check className="w-3.5 h-3.5" strokeWidth={3} /> : "3"}
                          </span>
                          <div>
                            <span className="text-xs font-mono text-stone-400 font-bold uppercase tracking-wider block leading-none">Step 3</span>
                            <span className="text-sm font-sans font-extrabold text-stone-850 uppercase tracking-tight">ORDER SUMMARY ({cart.reduce((sum, item) => sum + item.quantity, 0)} Items)</span>
                          </div>
                        </div>
                        {checkoutStep > 3 && (
                          <button 
                            onClick={() => setCheckoutStep(3)}
                            className="bg-white border border-stone-200 hover:border-[#2874f0] text-[#2874f0] text-[10px] font-mono uppercase tracking-widest font-bold px-3 py-1.5 rounded-lg cursor-pointer transition-all hover:bg-[#2874f0]/5"
                          >
                            Change
                          </button>
                        )}
                      </div>

                      {checkoutStep === 3 ? (
                        <div className="p-4 sm:p-5 bg-white space-y-4 animate-fade-in font-sans">
                          {cart.length > 0 ? (
                            <div className="divide-y divide-stone-100 max-h-[40vh] overflow-y-auto pr-2">
                              {cart.map((item) => (
                                <div key={item.product.id} className="py-4 flex gap-4 items-start select-none">
                                  {/* Custom color icon instead of large images */}
                                  <div 
                                    style={{ background: `linear-gradient(135deg, ${item.product.imageColor || "#ec4899"}, ${item.product.imageColor || "#ec4899"}dd)` }}
                                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-mono text-xs font-bold shadow shrink-0 capitalize border border-stone-200/50"
                                  >
                                    {item.product.category.substring(0, 2)}
                                  </div>

                                  <div className="flex-1 text-xs">
                                    <h5 className="font-sans font-extrabold text-stone-900 text-sm leading-tight">{item.product.name}</h5>
                                    <p className="text-stone-400 text-[9px] uppercase font-mono tracking-widest mt-0.5">{item.product.category}</p>
                                    <p className="font-sans text-stone-500 text-[10px] mt-1">{item.product.tagline}</p>
                                    
                                    <div className="flex items-baseline gap-2 mt-2">
                                      <span className="font-mono text-stone-900 font-bold text-sm">{formatPrice(item.product.price)} each</span>
                                      {item.product.originalPrice && (
                                        <span className="font-mono text-stone-400 line-through text-[10px]">{formatPrice(item.product.originalPrice)}</span>
                                      )}
                                    </div>
                                  </div>

                                  {/* Quantity counters */}
                                  <div className="flex items-center bg-stone-50 border border-stone-200 rounded-lg overflow-hidden font-mono text-xs">
                                    <button
                                      type="button"
                                      onClick={() => handleUpdateCartQty(item.product.id, -1)}
                                      className="px-2.5 py-1.5 hover:bg-stone-200 cursor-pointer"
                                    >
                                      -
                                    </button>
                                    <span className="px-3 py-1 bg-white border-x border-stone-200 font-bold text-stone-850">
                                      {item.quantity}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => handleUpdateCartQty(item.product.id, 1)}
                                      className="px-2.5 py-1.5 hover:bg-stone-200 cursor-pointer"
                                    >
                                      +
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-stone-400 font-mono text-xs text-center py-6">Your basket is empty. Close checkout and add organic products!</p>
                          )}

                          <div className="p-3.5 bg-amber-50/50 border border-amber-100 rounded-xl flex items-center justify-between text-xs font-mono text-amber-800">
                            <span className="flex items-center gap-1.5">
                              <Award className="w-4 h-4 text-amber-600 font-bold" /> Estimated Delivery by Tomorrow
                            </span>
                            <span className="text-[10px] text-amber-700 bg-amber-100 px-2 py-0.5 rounded uppercase font-bold tracking-wider">Blue Dart Express</span>
                          </div>

                          <div className="pt-4 border-t border-stone-100 flex justify-between items-center">
                            <span className="text-[11px] font-mono text-stone-400">Order verification email will route to: {checkoutForm.email}</span>
                            <button
                              type="button"
                              disabled={cart.length === 0}
                              onClick={() => setCheckoutStep(4)}
                              className="px-6 py-3 bg-[#fb641b] hover:bg-[#fb5509] disabled:bg-stone-300 text-white font-sans text-xs uppercase font-extrabold tracking-widest rounded-lg cursor-pointer transition-all shadow-md"
                            >
                              Confirm Summary & Continue
                            </button>
                          </div>
                        </div>
                      ) : (
                        checkoutStep > 3 && (
                          <div className="px-5 py-3 border-t border-stone-50 bg-[#FBFBFA] text-xs text-stone-600 font-mono flex justify-between">
                            <span>Package: <strong className="text-stone-900 font-sans">{cart.reduce((sum, item) => sum + item.quantity, 0)} Items</strong> ready for transit.</span>
                            <span className="text-stone-450">Estimated Weight: 1.2kg</span>
                          </div>
                        )
                      )}
                    </div>

                    {/* STEP 4: PAYMENT OPTIONS PANEL */}
                    <div className="bg-white rounded-xl shadow-sm border border-stone-150 overflow-hidden">
                      <div className={`flex items-center gap-3 p-4 ${checkoutStep === 4 ? "bg-[#2874f0]/5 border-b border-[#2874f0]/10" : "bg-white"}`}>
                        <span className={`w-6 h-6 rounded-md flex items-center justify-center text-[11px] font-mono font-bold ${
                          checkoutStep === 4 ? "bg-[#2874f0] text-white" : "bg-stone-50 text-stone-450 border border-stone-200"
                        }`}>
                          4
                        </span>
                        <div>
                          <span className="text-xs font-mono text-stone-400 font-bold uppercase tracking-wider block leading-none">Step 4</span>
                          <span className="text-sm font-sans font-extrabold text-stone-850 uppercase tracking-tight">PAYMENT OPTIONS</span>
                        </div>
                      </div>

                      {checkoutStep === 4 && (
                        <div className="p-4 sm:p-6 bg-white space-y-6 animate-fade-in font-sans">
                          <p className="text-stone-500 text-xs">Choose your preferred transaction system securely below. Backed with end-to-end payment encryption.</p>
                          
                          <div className="space-y-3">
                            
                            {/* COD option */}
                            <label className={`p-4 bg-stone-50/50 border rounded-2xl cursor-pointer flex items-start gap-3 transition-colors ${
                              paymentMethod === "cod" ? "border-amber-500 bg-amber-50/10" : "border-stone-200 hover:bg-stone-50"
                            }`}>
                              <input 
                                type="radio" 
                                name="paymentOpt" 
                                checked={paymentMethod === "cod"}
                                onChange={() => setPaymentMethod("cod")}
                                className="mt-0.5 w-4.5 h-4.5 text-amber-600 accent-amber-600 cursor-pointer" 
                              />
                              <div>
                                <span className="block text-stone-950 font-bold text-xs font-sans uppercase tracking-wider leading-none">💵 CASH ON DELIVERY (COD)</span>
                                <span className="block text-[11px] text-stone-500 mt-1">Pay with Indian Cash Currency or scan dynamic UPI QR code on recipient handoff. Safe & verified.</span>
                              </div>
                            </label>

                            {/* UPI option */}
                            <label className={`p-4 bg-stone-50/50 border rounded-2xl cursor-pointer flex items-start gap-3 transition-colors ${
                              paymentMethod === "upi" ? "border-[#2874f0] bg-[#2874f0]/5" : "border-stone-200 hover:bg-stone-50"
                            }`}>
                              <input 
                                type="radio" 
                                name="paymentOpt" 
                                checked={paymentMethod === "upi"}
                                onChange={() => setPaymentMethod("upi")}
                                className="mt-0.5 w-4.5 h-4.5 text-[#2874f0] accent-[#2874f0] cursor-pointer" 
                              />
                              <div className="flex-1">
                                <span className="block text-stone-950 font-bold text-xs font-sans uppercase tracking-wider leading-none">📱 UPI (Google Pay, BHIM, PayTM, PhonePe)</span>
                                <span className="block text-[11px] text-stone-500 mt-1">Dynamic BHIM API system. Instant auto-settlement.</span>
                                
                                {paymentMethod === "upi" && (
                                  <div className="mt-3 p-3 bg-white border border-stone-200 rounded-xl inline-flex flex-col items-center gap-1 text-[11px] font-mono shadow-sm animate-fade-in">
                                    <div className="w-24 h-24 bg-stone-200 border border-stone-300 rounded flex items-center justify-center font-bold text-stone-400 font-mono text-[9px] text-center p-2">
                                      DYNAMIC QR PLACEHOLDER
                                    </div>
                                    <span className="text-stone-600 font-bold mt-1 text-[9px]">glowcarestore@upibank</span>
                                  </div>
                                )}
                              </div>
                            </label>

                            {/* NetBanking option */}
                            <label className={`p-4 bg-stone-50/50 border rounded-2xl cursor-pointer flex items-start gap-3 transition-colors ${
                              paymentMethod === "netbanking" ? "border-stone-800 bg-stone-50" : "border-stone-200 hover:bg-stone-50"
                            }`}>
                              <input 
                                type="radio" 
                                name="paymentOpt" 
                                checked={paymentMethod === "netbanking"}
                                onChange={() => setPaymentMethod("netbanking")}
                                className="mt-0.5 w-4.5 h-4.5 text-stone-900 accent-stone-900 cursor-pointer" 
                              />
                              <div>
                                <span className="block text-stone-950 font-bold text-xs font-sans uppercase tracking-wider leading-none">🏦 INDIAN NET BANKING SECURE</span>
                                <span className="block text-[11px] text-stone-500 mt-1">Pay using State Bank of India, Indian Overseas Bank, ICICI Bank, HDFC, or Axis.</span>
                              </div>
                            </label>

                            {/* Cards pay */}
                            <label className={`p-4 bg-stone-50/50 border rounded-2xl cursor-pointer flex items-start gap-3 transition-colors ${
                              paymentMethod === "card" ? "border-amber-600 bg-amber-50/5" : "border-stone-200 hover:bg-stone-50"
                            }`}>
                              <input 
                                type="radio" 
                                name="paymentOpt" 
                                checked={paymentMethod === "card"}
                                onChange={() => setPaymentMethod("card")}
                                className="mt-0.5 w-4.5 h-4.5 text-amber-700 accent-amber-700 cursor-pointer" 
                              />
                              <div className="flex-1">
                                <span className="block text-stone-950 font-bold text-xs font-sans uppercase tracking-wider leading-none">💳 CREDIT / DEBIT / ATM CHIP CARD</span>
                                <span className="block text-[11px] text-stone-500 mt-1">Visa, MasterCard, RuPay, and American Express accepted with 3D Secure OTP authentication.</span>

                                {paymentMethod === "card" && (
                                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 text-xs animate-fade-in font-sans">
                                    <div className="sm:col-span-2">
                                      <label className="block text-[9px] font-mono uppercase text-stone-400 mb-1 font-bold">Secure Card Number</label>
                                      <input 
                                        type="text" 
                                        required
                                        className="w-full bg-white border border-stone-200 rounded-lg p-2 font-mono text-xs focus:border-amber-600 focus:outline-none"
                                        placeholder="4242 4242 4242 4242"
                                      />
                                    </div>
                                    <div>
                                      <div className="grid grid-cols-2 gap-2">
                                        <div>
                                          <label className="block text-[9px] font-mono uppercase text-stone-400 mb-1 font-bold">Expiry</label>
                                          <input 
                                            type="text" 
                                            required
                                            className="w-full bg-white border border-stone-200 rounded-lg p-2 text-center font-mono text-xs focus:border-amber-600 focus:outline-none"
                                            placeholder="12/28"
                                          />
                                        </div>
                                        <div>
                                          <label className="block text-[9px] font-mono uppercase text-stone-400 mb-1 font-bold">CVV</label>
                                          <input 
                                            type="text" 
                                            required
                                            maxLength={3}
                                            className="w-full bg-white border border-stone-200 rounded-lg p-2 text-center font-mono text-xs focus:border-amber-600 focus:outline-none"
                                            placeholder="***"
                                          />
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </label>

                          </div>

                          <div className="pt-4 border-t border-stone-100">
                            <form onSubmit={submitMockCheckout}>
                              <button
                                type="submit"
                                disabled={isSubmittingOrder || cart.length === 0}
                                className="w-full py-4 bg-[#fb641b] hover:bg-[#fb5509] disabled:bg-stone-300 text-white font-sans text-xs font-bold tracking-widest uppercase rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg"
                              >
                                {isSubmittingOrder ? (
                                  <>
                                    <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping inline-block" /> Packing Apothecary Shipment...
                                  </>
                                ) : (
                                  `Confirm Flipkart Order & Pay ${formatPrice(cartTotalAmount)}`
                                )}
                              </button>
                            </form>
                            <p className="text-center text-[10px] text-stone-400 font-mono mt-3 uppercase tracking-wider select-none">🔐 256-Bit SSL Secured Checkout Gateway</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </>
                )}

              </div>

              {/* Right Column: Flipkart-style PRICE DETAILS Sidebar (LG w-[35%]) */}
              <div className="lg:w-[35%] p-3 sm:p-5 border-t lg:border-t-0 lg:border-l border-stone-150 bg-white shadow-inner flex flex-col shrink-0">
                <div className="bg-[#FAF9F6] border border-stone-150 rounded-2xl p-4 sm:p-6 sticky top-4 text-xs font-sans">
                  
                  <h4 className="text-[11px] font-mono text-stone-400 font-bold uppercase tracking-widest pb-3 border-b border-stone-150 select-none">
                    PRICE DETAILS
                  </h4>

                  <div className="space-y-3.5 py-4 border-b border-stone-150 border-dashed text-stone-600">
                    <div className="flex justify-between items-center">
                      <span>Price ({cart.reduce((sum, item) => sum + item.quantity, 0)} Items)</span>
                      <span className="font-mono text-stone-850 font-bold">{formatPrice(cartSubtotal)}</span>
                    </div>

                    {appliedPromo && (
                      <div className="flex justify-between items-center text-emerald-600 font-bold">
                        <span>GlowCare coupon discount (30% off)</span>
                        <span className="font-mono">-{formatPrice(cartDiscountAmount)}</span>
                      </div>
                    )}

                    {!appliedPromo && (
                      <div className="p-2.5 bg-amber-500/5 border border-amber-300/30 rounded-xl space-y-2 flex flex-col mt-1">
                        <p className="text-[9px] text-amber-800 font-bold uppercase tracking-wider">HAVE A COUPON CODE?</p>
                        <form onSubmit={applyPromoCode} className="flex gap-1.5">
                          <input 
                            type="text"
                            placeholder="GLOWCARE30"
                            value={promoCodeInput}
                            onChange={(e) => setPromoCodeInput(e.target.value)}
                            className="bg-white border border-stone-200 uppercase rounded-md px-2.5 py-1 text-[10px] flex-1 font-mono outline-none tracking-wide focus:border-[#2874f0]" 
                          />
                          <button 
                            type="submit"
                            className="bg-stone-900 hover:bg-stone-850 text-white rounded-md text-[9px] px-3 font-mono tracking-wider font-extrabold uppercase cursor-pointer transition-colors"
                          >
                            Apply
                          </button>
                        </form>
                      </div>
                    )}

                    <div className="flex justify-between items-center">
                      <span>Delivery Charges</span>
                      <span className="text-emerald-600 font-bold">
                        {cartShippingCost === 0 ? "FREE" : formatPrice(cartShippingCost)}
                      </span>
                    </div>
                  </div>

                  <div className="py-4 border-b border-stone-150 border-dashed text-sm flex justify-between items-center text-stone-900 font-extrabold">
                    <span>Total Amount Payable</span>
                    <span className="font-mono text-base text-[#aa841e] font-black">{formatPrice(cartTotalAmount)}</span>
                  </div>

                  <div className="pt-4 text-emerald-600 font-mono font-bold text-[11px] leading-relaxed select-none">
                    🎁 You will save {formatPrice(appliedPromo ? cartDiscountAmount : (cartSubtotal * 0.1 || (cartTotalAmount * 0.1)))} on this luxurious organic wellness order!
                  </div>

                  {/* Trust indicator */}
                  <div className="border-t border-stone-100 mt-6 pt-5 flex items-center gap-3 text-stone-400 text-[10px] leading-relaxed uppercase font-mono select-none">
                    <Shield className="w-8 h-8 text-[#2874f0] shrink-0" />
                    <span>Safe and Secure Payments. Easy 7-day botanical product replacement.</span>
                  </div>

                </div>
              </div>

            </div>

          </div>
        </div>
      )}     </div>
        </div>
      )}

      {/* EXCLUSIVE BEAUTY CAMPAIGN / PROMOTIONAL POP-UP AD */}
      {showAdPopup && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 font-sans leading-relaxed">
          {/* Backdrop with elegant glassmorphism */}
          <div
            onClick={() => {
              setShowAdPopup(false);
              sessionStorage.setItem("glowcare_ad_dismissed", "true");
            }}
            className="absolute inset-0 bg-stone-950/80 backdrop-blur-md transition-opacity duration-500 cursor-pointer"
          />

          {/* Premium Luxury Advertisement Frame */}
          <div className="relative bg-white w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border border-stone-200 flex flex-col md:flex-row z-10 animate-fade-in max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-visible">
            
            {/* Close Button badge */}
            <button
              onClick={() => {
                setShowAdPopup(false);
                sessionStorage.setItem("glowcare_ad_dismissed", "true");
              }}
              className="absolute top-4 right-4 z-20 p-2 bg-stone-900 text-white hover:bg-amber-600 rounded-full cursor-pointer shadow-lg transition-colors border border-stone-800"
              aria-label="Close coupon advertisement overlay"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Column: Luminous Gamified Wheel / Premium Product Banner Visual */}
            <div className="md:w-1/2 bg-stone-950 p-6 md:p-10 text-white flex flex-col justify-between relative overflow-hidden shrink-0 border-r border-stone-800 min-h-[360px] md:min-h-[480px]">
              
              {/* background ambient blur rings */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-amber-500/20 blur-[80px]" />
              
              <div className="relative z-10 space-y-2">
                <span className="text-[10px] uppercase tracking-widest font-mono text-amber-400 font-extrabold bg-amber-950/60 px-3 py-1 rounded-full border border-amber-500/30 inline-block">
                  Apothecary Festive Campaign India
                </span>
                <h3 className="text-2xl md:text-3xl font-display font-light tracking-tight text-white leading-tight">
                  The GlowCare <br /><span className="text-amber-400 font-bold">Wheel of Beauty</span>
                </h3>
                <p className="text-zinc-400 text-[11px] font-sans">
                  Spin the apothecary wheel to unlock verified luxury voucher codes, free serums, and expedited delivery coupons!
                </p>
              </div>

              {/* INTERACTIVE WHEEL COMPONENT OR WINNERS DISPLAY */}
              <div className="relative z-10 flex flex-col items-center justify-center my-6 py-2">
                <div className="relative w-48 h-48 md:w-56 md:h-56">
                  {/* Outer glowing frame */}
                  <div className={`absolute inset-0 rounded-full border-4 border-amber-500/30 shadow-[0_0_25px_rgba(245,158,11,0.2)] ${wheelSpinning ? "animate-spin" : ""}`} style={{ animationDuration: wheelSpinning ? '0.5s' : '15s', animationIterationCount: wheelSpinning ? 'infinite' : 'infinite', animationTimingFunction: 'linear' }}>
                    {/* Visual slices pointers for absolute gorgeousness */}
                    {wheelSlices.map((sl, index) => {
                      const rotation = index * (360 / wheelSlices.length);
                      return (
                        <div
                          key={index}
                          className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-amber-600/40 origin-center"
                          style={{ transform: `rotate(${rotation}deg)` }}
                        />
                      );
                    })}
                  </div>

                  {/* Inner wheel contents overlay representation */}
                  <div className="absolute inset-2 bg-stone-900 rounded-full flex items-center justify-center overflow-hidden border border-amber-500/40 shadow-inner">
                    {wheelSpinning ? (
                      <div className="text-center px-4 animate-pulse">
                        <Award className="w-8 h-8 text-amber-400 mx-auto animate-bounce mb-1" />
                        <span className="font-mono text-[9px] uppercase tracking-widest text-[#aa841e] font-bold block">Refining Elixir...</span>
                      </div>
                    ) : wheelChoice !== null ? (
                      <div className="text-center px-3 animate-fade-in">
                        <span className="text-[8px] font-mono uppercase tracking-widest text-amber-500 font-bold block">Reward Claimed!</span>
                        <p className="font-sans text-xs font-extrabold text-white leading-snug mt-1 max-w-[140px] mx-auto">
                          {wheelSlices[wheelChoice].label}
                        </p>
                        <span className="inline-block mt-2 bg-amber-500 text-stone-950 font-mono text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
                          {wheelSlices[wheelChoice].value}
                        </span>
                      </div>
                    ) : (
                      <div className="text-center px-4">
                        <Award className="w-8 h-8 text-amber-400/80 mx-auto mb-1 animate-pulse" />
                        <span className="font-mono text-[9px] uppercase tracking-widest text-stone-400 font-black block">Spin Wheel Below</span>
                      </div>
                    )}
                  </div>

                  {/* Center Hub Indicator */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-amber-500 text-stone-950 font-black rounded-full shadow-lg border-2 border-stone-950 flex items-center justify-center text-[10px] z-20">
                    ✦
                  </div>

                  {/* Top Pointer arrow indicator */}
                  <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-12 border-l-transparent border-r-transparent border-t-amber-500 z-35 animate-bounce" />
                </div>

                {/* Spin Controller Trigger */}
                <button
                  onClick={spinBeautyWheel}
                  disabled={wheelSpinning}
                  className="mt-5 px-6 py-2.5 bg-amber-500 hover:bg-amber-400 disabled:bg-stone-800 text-stone-950 disabled:text-stone-600 font-mono text-[10px] tracking-widest uppercase font-extrabold rounded-xl shadow-lg hover:shadow-amber-500/20 active:scale-95 transition-all cursor-pointer select-none"
                >
                  {wheelSpinning ? "Spinning Model..." : "✦ SPIN APOTHECARY WHEEL ✦"}
                </button>
              </div>

              {/* Chennai local office trust guarantee lines */}
              <div className="relative z-10 pt-2 border-t border-stone-800/80 text-[9px] text-zinc-500 font-mono flex items-center justify-between">
                <span>Verified @ Chennai Apothecary Hub</span>
                <span>ID: {wheelChoice !== null ? `GLOW-W-${wheelChoice}` : "PENDING SPIN"}</span>
              </div>
            </div>

            {/* Right Column: Premium Skincare Campaign advertisement details & offers copy */}
            <div className="md:w-1/2 p-6 md:p-10 flex flex-col justify-between text-left space-y-6">
              
              <div className="space-y-4">
                <div className="flex items-center gap-1.5 text-amber-600 text-[10px] font-mono uppercase font-black tracking-widest bg-amber-50 w-fit px-2.5 py-1 rounded border border-amber-200">
                  <Flame className="w-3 h-3 text-amber-600 animate-pulse" />
                  <span>Limited Campaign Advertising Banner</span>
                </div>

                <h4 className="text-3xl font-display font-medium text-stone-900 leading-tight">
                  Reveal Natural Splendor
                </h4>
                
                <p className="text-stone-500 text-xs leading-relaxed font-sans">
                  Enjoy supreme, organic luxury skin solutions direct from Chennai's award-winning beauty retailer. Sign up & acquire instant store credits valid across our entire 3D interactive catalog.
                </p>

                {/* Advertisement static campaign coupon highlight */}
                <div className="bg-stone-50 p-4 rounded-2xl border border-stone-150 relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-red-500 text-white px-2 py-0.5 rounded-bl-xl font-mono text-[8px] font-extrabold uppercase tracking-wide">
                    HOT PROMO
                  </div>
                  <span className="block text-[9px] font-mono text-stone-400 uppercase tracking-widest font-bold">Today's Standard Voucher Invite</span>
                  <div className="flex items-center justify-between mt-2 flex-wrap gap-2">
                    <div>
                      <span className="text-xl font-mono font-black text-stone-900 tracking-wide">GLOWCARE25</span>
                      <span className="block text-[10px] text-zinc-500 font-sans">Get 25% Flat off off any cleanser pill</span>
                    </div>
                    <button
                      onClick={() => handleCopyCode("GLOWCARE25")}
                      className="px-3.5 py-1.5 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-[9px] font-mono uppercase tracking-widest font-extrabold cursor-pointer transition-colors"
                    >
                      {copiedCode ? "Copied! ✓" : "Copy Coupon"}
                    </button>
                  </div>
                </div>

                {/* Mini interactive email field to claim specific promo codes */}
                <div className="space-y-2 pt-2">
                  <span className="block text-[9px] font-mono text-stone-400 uppercase tracking-widest font-bold">Unveil Exclusive Chennai VIP Ads & Launches</span>
                  {adSubscribed ? (
                    <div className="p-3 bg-amber-500/10 text-[#856404] text-xs rounded-xl border border-amber-200 font-sans font-semibold flex items-center gap-1.5 animate-fade-in">
                      <Check className="w-4 h-4 text-emerald-600" strokeWidth={3} />
                      <span>Thank you! Ad invite successfully claimed. Coupon GLOWCARE25 is applied to your shopping bag!</span>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (adEmail.trim()) {
                          setAdSubscribed(true);
                          setAppliedPromo("GLOWCARE25");
                          setPromoCodeInput("GLOWCARE25");
                        }
                      }}
                      className="flex gap-1.5"
                    >
                      <input
                        type="email"
                        required
                        placeholder="Enter email to claim customized voucher"
                        value={adEmail}
                        onChange={(e) => setAdEmail(e.target.value)}
                        className="flex-1 bg-stone-50 border border-stone-220 text-[#1c1917] rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-stone-900 font-sans"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-mono text-[9px] tracking-widest uppercase font-black rounded-xl cursor-pointer"
                      >
                        Claim Now
                      </button>
                    </form>
                  )}
                </div>
              </div>

              {/* Core Satisfaction Credentials indicators (Anti-AI-Slop, Purely Real Value Indicators) */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-stone-150 text-center select-none">
                <div className="space-y-1">
                  <span className="block text-stone-900 text-sm font-black font-mono">100%</span>
                  <span className="block text-[8px] text-stone-400 uppercase tracking-widest font-mono">Bio-Botanical</span>
                </div>
                <div className="space-y-1 border-x border-stone-200">
                  <span className="block text-stone-900 text-sm font-black font-mono">Tamil Nadu</span>
                  <span className="block text-[8px] text-stone-400 uppercase tracking-widest font-mono">Local Apothecary</span>
                </div>
                <div className="space-y-1">
                  <span className="block text-stone-900 text-sm font-black font-mono">Free Ship</span>
                  <span className="block text-[8px] text-stone-400 uppercase tracking-widest font-mono">Across Chennai</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* FLOAT STICKY ADVERTISEMENT / PROMO GIFT PILL */}
      <div className="fixed bottom-24 left-6 z-[800] select-none animate-bounce" style={{ animationDuration: '4s' }}>
        <button
          onClick={() => {
            setShowAdPopup(true);
            setWheelChoice(null);
          }}
          className="bg-stone-950 hover:bg-amber-500 text-amber-500 hover:text-stone-950 pr-4 pl-3 py-2.5 rounded-full border border-amber-500/40 shadow-[0_10px_30px_rgba(245,158,11,0.25)] flex items-center gap-1.5 transition-all text-xs font-mono uppercase tracking-widest font-bold cursor-pointer group hover:scale-105"
          title="Open Promotional Ad Campaign & Spin Beauty Wheel"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
          </span>
          <Award className="w-4 h-4 text-amber-500 group-hover:text-stone-950 animate-pulse" />
          <span>🎁 Spin & Win Promo</span>
        </button>
      </div>

      {/* 6. CONCURRENT FLOATING CHAT ASSISTANT PANEL */}
      <AIChatbot />

    </div>
  );
}
