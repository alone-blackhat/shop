import React, { useState, useEffect } from "react";
import { 
  Search, 
  MapPin, 
  Check, 
  X, 
  Star, 
  FileText, 
  RotateCcw, 
  XCircle, 
  Truck, 
  AlertCircle, 
  ArrowLeft,
  Calendar,
  Layers,
  HelpCircle,
  Clock,
  Printer,
  Gift,
  Award,
  Sparkles,
  Share2,
  DollarSign,
  Percent,
  ClipboardCheck,
  TrendingUp,
  Coins,
  QrCode,
  Map,
  Grid,
  Trash2,
  Plus
} from "lucide-react";

interface OrderItemParsed {
  name: string;
  quantity: number;
  category: string;
  price: number;
  color: string;
}

interface FlipkartOrdersProps {
  currency?: "USD" | "INR";
  USD_TO_INR?: number;
  onTrackNavigate?: (trackingCode: string) => void;
}

export default function FlipkartOrders({ currency = "INR", USD_TO_INR = 83, onTrackNavigate }: FlipkartOrdersProps) {
  const [orders, setOrders] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [timeFilter, setTimeFilter] = useState<string>("all");
  
  // High-fidelity Platform Toggle
  const [orderPlatformTab, setOrderPlatformTab] = useState<"orders" | "supercoins" | "amazon_rewards" | "meesho_reseller">("orders");

  // Flipkart SuperCoins States
  const [superCoins, setSuperCoins] = useState<number>(240);
  const [unlockedCoupons, setUnlockedCoupons] = useState<any[]>([]);
  const [priceLockedItems, setPriceLockedItems] = useState<any[]>([]);
  const [priceLockSuccess, setPriceLockSuccess] = useState<string | null>(null);

  // Amazon Rewards States
  const [amazonPayBalance, setAmazonPayBalance] = useState<number>(350);
  const [scratchCards, setScratchCards] = useState<any[]>([
    { id: 1, title: "Super Saver Skin Hydrator Card", cashback: 120, scratched: false, prize: "₹120 Amazon Pay Cashback" },
    { id: 2, title: "Organic Hair Serum Gift", cashback: 250, scratched: false, prize: "₹250 Amazon Pay Cashback" },
    { id: 3, title: "Special Festive Treat Box", cashback: 450, scratched: false, prize: "₹450 Amazon Pay Cashback" },
  ]);
  const [selectedGiftOrder, setSelectedGiftOrder] = useState<any | null>(null);
  const [giftRecipient, setGiftRecipient] = useState("");
  const [giftMessage, setGiftMessage] = useState("");
  const [giftPaperTheme, setGiftPaperTheme] = useState<"classic" | "royal" | "gold">("royal");
  const [giftSuccessAlert, setGiftSuccessAlert] = useState(false);

  // Meesho Reseller States
  const [selectedResellerOrder, setSelectedResellerOrder] = useState<any | null>(null);
  const [meeshoMarginType, setMeeshoMarginType] = useState<"flat" | "percent">("flat");
  const [meeshoMarginValue, setMeeshoMarginValue] = useState<number>(150);
  const [resellerBuyerName, setResellerBuyerName] = useState("");
  const [resellerBuyerPhone, setResellerBuyerPhone] = useState("");
  const [resellerCustomNotes, setResellerCustomNotes] = useState("");
  const [resellerSuccessAlert, setResellerSuccessAlert] = useState(false);
  const [flyerCopiedAlert, setFlyerCopiedAlert] = useState(false);
  
  // Selected order details view
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);
  
  // Interactive Modal States
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [returnReason, setReturnReason] = useState("");
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [userRating, setUserRating] = useState<number>(0);
  const [userReview, setUserReview] = useState("");
  const [ratingSuccess, setRatingSuccess] = useState(false);

  // Load orders from localStorage
  const loadOrders = () => {
    const saved = localStorage.getItem("glowcare_orders");
    if (saved) {
      try {
        setOrders(JSON.parse(saved));
      } catch (err) {
        console.error("Error reading saved orders in FlipkartOrders", err);
      }
    } else {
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
            { title: "Order Placed & Confirmed", desc: "Approved and prep.", date: "May 28, 2026 - 09:00 AM", done: true },
            { title: "Delivered & Signed", desc: "Handover safely completed.", date: "May 30, 2026 - 12:30 PM", done: true }
          ]
        },
      ];
      localStorage.setItem("glowcare_orders", JSON.stringify(defaultOrders));
      setOrders(defaultOrders);
    }
  };

  useEffect(() => {
    loadOrders();
    const storedCoins = localStorage.getItem("flipkart_supercoins");
    if (storedCoins) {
      setSuperCoins(parseInt(storedCoins, 10));
    } else {
      localStorage.setItem("flipkart_supercoins", "240");
    }
    const storedAmazonPay = localStorage.getItem("amazon_pay_balance");
    if (storedAmazonPay) {
      setAmazonPayBalance(parseInt(storedAmazonPay, 10));
    } else {
      localStorage.setItem("amazon_pay_balance", "350");
    }
    const storedCoupons = localStorage.getItem("unlocked_coupons");
    if (storedCoupons) {
      try {
        setUnlockedCoupons(JSON.parse(storedCoupons));
      } catch (e) {}
    }
    const storedLocked = localStorage.getItem("price_locked_items");
    if (storedLocked) {
      try {
        setPriceLockedItems(JSON.parse(storedLocked));
      } catch (e) {}
    }
  }, []);

  const formatPrice = (usdAmount: number) => {
    if (currency === "INR") {
      const inrAmount = Math.round(usdAmount * USD_TO_INR);
      return `₹${inrAmount.toLocaleString("en-IN")}`;
    }
    return `$${usdAmount.toFixed(usdAmount % 1 === 0 ? 0 : 2)}`;
  };

  // Helper to parse item details and link with matching styles
  const parseItems = (itemsString: string): OrderItemParsed[] => {
    if (!itemsString) return [];
    
    // items looks like: "Vitamin C Radiance Cream x1 • Shea Butter Lotion x2"
    return itemsString.split(" • ").map((itemStr) => {
      const parts = itemStr.split(" x");
      const name = parts[0] || "Luxury Item";
      const quantity = parseInt(parts[1] || "1", 10);
      
      // Determine dummy attributes based on catalog definitions
      let category = "Skincare";
      let price = 20.00;
      let color = "#1c1917";

      const lowerName = name.toLowerCase();
      if (lowerName.includes("wash") || lowerName.includes("face")) {
        category = "Skincare - Face";
        price = 18.00;
        color = "#ec4899";
      } else if (lowerName.includes("shampoo") || lowerName.includes("conditioner")) {
        category = "Hair Therapy";
        price = lowerName.includes("shampoo") ? 22.00 : 24.00;
        color = "#10b981";
      } else if (lowerName.includes("gel") || lowerName.includes("aloe")) {
        category = "Organics - Face / Body";
        price = 14.00;
        color = "#84cc16";
      } else if (lowerName.includes("serum") || lowerName.includes("argan")) {
        category = "Hair Radiance";
        price = 26.00;
        color = "#f59e0b";
      } else if (lowerName.includes("cream") || lowerName.includes("vitamin")) {
        category = "Luminous Glow";
        price = 34.00;
        color = "#aa841e";
      } else if (lowerName.includes("lotion") || lowerName.includes("shea")) {
        category = "Body Nourishing";
        price = 19.00;
        color = "#a855f7";
      } else if (lowerName.includes("soap") || lowerName.includes("sandalwood")) {
        category = "Ayurvedic Restorative";
        price = 12.00;
        color = "#f43f5e";
      }

      return { name, quantity, category, price, color };
    });
  };

  // Filter logic
  const filteredOrders = orders.filter((order) => {
    const matchesSearch = 
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
      order.items.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = 
      statusFilter === "all" ||
      (statusFilter === "on_the_way" && order.status === "In Transit") ||
      (statusFilter === "delivered" && order.status === "Delivered") ||
      (statusFilter === "cancelled" && order.status === "Cancelled") ||
      (statusFilter === "returned" && order.status === "Returned");

    const matchesTime = 
      timeFilter === "all" ||
      (timeFilter === "last_30" && order.date.includes("2026")) || // Mock rule
      (timeFilter === "2026" && order.date.includes("2026")) ||
      (timeFilter === "2025" && order.date.includes("2025"));

    return matchesSearch && matchesStatus && matchesTime;
  });

  // Action: Cancel order
  const handleCancelConfirm = () => {
    if (!selectedOrder) return;
    
    const updated = orders.map((ord) => {
      if (ord.id === selectedOrder.id) {
        return {
          ...ord,
          status: "Cancelled",
          timeline: [
            ...ord.timeline.map((t: any) => ({ ...t, done: t.title.includes("Placed") })),
            {
              title: "Order Cancelled",
              desc: `Cancelled successfully. Reason: ${cancelReason || "Cancelled by user"}. Refund processed to source wallet.`,
              date: new Date().toLocaleDateString("en-IN") + " - Just Now",
              done: true
            }
          ]
        };
      }
      return ord;
    });

    localStorage.setItem("glowcare_orders", JSON.stringify(updated));
    setOrders(updated);
    
    // Update active details view
    const match = updated.find((o) => o.id === selectedOrder.id);
    setSelectedOrder(match || null);
    
    setShowCancelModal(false);
    setCancelReason("");
  };

  // Action: Return order
  const handleReturnConfirm = () => {
    if (!selectedOrder) return;

    const updated = orders.map((ord) => {
      if (ord.id === selectedOrder.id) {
        return {
          ...ord,
          status: "Returned",
          timeline: [
            ...ord.timeline,
            {
              title: "Return Initiated",
              desc: `Reason: ${returnReason || "Product not suited"}. Blue Dart courier pickup scheduled within 24 hours.`,
              date: new Date().toLocaleDateString("en-IN") + " - Request Received",
              done: true
            }
          ]
        };
      }
      return ord;
    });

    localStorage.setItem("glowcare_orders", JSON.stringify(updated));
    setOrders(updated);

    const match = updated.find((o) => o.id === selectedOrder.id);
    setSelectedOrder(match || null);

    setShowReturnModal(false);
    setReturnReason("");
  };

  // Action: Submit review rating
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userRating === 0) return;
    
    setRatingSuccess(true);
    setTimeout(() => {
      setRatingSuccess(false);
      setUserRating(0);
      setUserReview("");
    }, 3000);
  };

  // Flipkart action: Claim discount coupons with SuperCoins
  const handleClaimCoupon = (cost: number, code: string, title: string) => {
    if (superCoins < cost) return;
    const newCoins = superCoins - cost;
    setSuperCoins(newCoins);
    localStorage.setItem("flipkart_supercoins", String(newCoins));
    
    const newCoupon = {
      title,
      code,
      cost,
      claimedOn: new Date().toLocaleDateString("en-IN")
    };
    const updated = [newCoupon, ...unlockedCoupons];
    setUnlockedCoupons(updated);
    localStorage.setItem("unlocked_coupons", JSON.stringify(updated));
  };

  // Flipkart action: Pay 10 SuperCoins to lock low prices for 7 days
  const handleLockPrice = (itemName: string, originalInrPrice: number) => {
    if (superCoins < 10) {
      setPriceLockSuccess("Insufficient SuperCoins! You need 10 SuperCoins.");
      setTimeout(() => setPriceLockSuccess(null), 3000);
      return;
    }
    const newCoins = superCoins - 10;
    setSuperCoins(newCoins);
    localStorage.setItem("flipkart_supercoins", String(newCoins));

    const newLock = {
      itemName,
      lockedPrice: Math.round(originalInrPrice * 0.85), // 15% discount price locked
      originalPrice: originalInrPrice,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString("en-IN"),
      lockId: "LCK-" + Math.floor(1000 + Math.random() * 9000)
    };
    const updated = [newLock, ...priceLockedItems];
    setPriceLockedItems(updated);
    localStorage.setItem("price_locked_items", JSON.stringify(updated));

    setPriceLockSuccess(`Price of "${itemName}" successfully locked at a guaranteed 15% discount for 7 days! Spent 10 SuperCoins.`);
    setTimeout(() => setPriceLockSuccess(null), 5000);
  };

  // Amazon action: Scratch card reveal cashback
  const handleScratchCard = (id: number, cashback: number) => {
    const updatedCards = scratchCards.map(c => {
      if (c.id === id) return { ...c, scratched: true };
      return c;
    });
    setScratchCards(updatedCards);
    
    const newBal = amazonPayBalance + cashback;
    setAmazonPayBalance(newBal);
    localStorage.setItem("amazon_pay_balance", String(newBal));
  };

  // Amazon action: Wrap selected shipment as Gift
  const handleWrapGiftSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGiftOrder || !giftRecipient) return;
    setGiftSuccessAlert(true);
    setTimeout(() => {
      setGiftSuccessAlert(false);
      setSelectedGiftOrder(null);
      setGiftRecipient("");
      setGiftMessage("");
    }, 4000);
  };

  // Meesho action: Create customized reseller flyer for copy-paste to WhatsApp
  const handleCopyResellerFlyer = (order: any, calculatedPrice: number) => {
    const itemsList = parseItems(order.items);
    const itemNames = itemsList.map(i => i.name).join(", ");
    
    const flyerText = `🛍️ *EXCLUSIVE BOUTIQUE DEAL* 🛍️\n\n` +
      `Hello ${resellerBuyerName || "Valued Customer"},\n\n` +
      `We are excited to share this hand-crafted organic care consignment curation with you!\n\n` +
      `✨ *Featured Collection:* ${itemNames}\n` +
      `🎁 *Total Curated Lot:* 100% Genuine Certified Ingredients\n` +
      `⭐️ *Quality Assured* by Skin & Hair Experts\n` +
      `🚚 *Express Delivery:* Dispatched within 24 hours (Free COD available)\n\n` +
      `💥 *Special Price for You:* ₹${calculatedPrice.toLocaleString("en-IN")} only!\n` +
      `(Regular retail value: ₹${Math.round(calculatedPrice * 1.35).toLocaleString("en-IN")})\n\n` +
      `${resellerCustomNotes ? `📝 *Seller's Note:* "${resellerCustomNotes}"\n` : ""}\n` +
      `💬 To lock in this exclusive price check, please reply directly or call us at ${resellerBuyerPhone || "our boutique number"}.\n\n` +
      `_Thank you for supporting our reselling boutique!_`;
    
    navigator.clipboard.writeText(flyerText);
    setFlyerCopiedAlert(true);
    setTimeout(() => setFlyerCopiedAlert(false), 3000);
  };

  // Meesho action: Place Resell order
  const handleConfirmResellSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedResellerOrder) return;
    setResellerSuccessAlert(true);
    setTimeout(() => {
      setResellerSuccessAlert(false);
      setSelectedResellerOrder(null);
      setResellerBuyerName("");
      setResellerBuyerPhone("");
      setResellerCustomNotes("");
    }, 4000);
  };

  return (
    <div className="bg-[#f1f3f6] min-h-screen pb-12 font-sans text-stone-800">
      
      {/* Search and Top Stats bar when not in detail view */}
      {!selectedOrder ? (
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 pt-6">
          
          {/* ================= HIGH-FIDELITY PLATFORM SUB-TABS ================= */}
          <div className="bg-[#2874f0]/5 border border-[#2874f0]/10 p-1.5 rounded-2xl mb-6 shadow-sm flex flex-col md:flex-row gap-2 select-none">
            <div className="flex-1 grid grid-cols-2 md:flex md:flex-row gap-1.5">
              <button
                onClick={() => {
                  setOrderPlatformTab("orders");
                  setSelectedOrder(null);
                }}
                className={`flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  orderPlatformTab === "orders"
                    ? "bg-[#2874f0] text-white shadow-md shadow-blue-500/0 scale-[1.02]"
                    : "bg-white text-stone-600 hover:text-stone-900 border border-stone-150 hover:bg-stone-50"
                }`}
              >
                <Layers className="w-4 h-4" />
                Flipkart Orders Tracker
              </button>
              
              <button
                onClick={() => {
                  setOrderPlatformTab("supercoins");
                  setSelectedOrder(null);
                }}
                className={`flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  orderPlatformTab === "supercoins"
                    ? "bg-[#ffc200] text-stone-950 shadow-md shadow-yellow-500/20 scale-[1.02]"
                    : "bg-white text-stone-600 hover:text-stone-900 border border-stone-150 hover:bg-stone-50"
                }`}
              >
                <Coins className="w-4 h-4 text-amber-600 fill-amber-500" />
                SuperCoin Zone
              </button>

              <button
                onClick={() => {
                  setOrderPlatformTab("amazon_rewards");
                  setSelectedOrder(null);
                }}
                className={`flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  orderPlatformTab === "amazon_rewards"
                    ? "bg-[#232f3e] text-white shadow-md shadow-slate-900/25 scale-[1.02]"
                    : "bg-white text-stone-600 hover:text-stone-900 border border-stone-150 hover:bg-stone-50"
                }`}
              >
                <Gift className="w-4 h-4 text-[#ff9900]" />
                Amazon Pay & Gifting
              </button>

              <button
                onClick={() => {
                  setOrderPlatformTab("meesho_reseller");
                  setSelectedOrder(null);
                }}
                className={`flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  orderPlatformTab === "meesho_reseller"
                    ? "bg-[#ff2b85] text-white shadow-md shadow-pink-500/10 scale-[1.02]"
                    : "bg-white text-stone-600 hover:text-stone-900 border border-stone-150 hover:bg-stone-50"
                }`}
              >
                <Percent className="w-4 h-4" />
                Meesho Reseller Hub
              </button>
            </div>
          </div>

          {orderPlatformTab === "orders" && (
            <>
              {/* Header Title with Flipkart branding accents */}
          <div className="bg-white p-5 rounded-2xl border border-stone-200/80 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="bg-[#2874f0] text-white p-2.5 rounded-xl">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-stone-900 leading-none">My Orders Section</h2>
                <p className="text-[11px] text-stone-400 font-mono tracking-widest uppercase font-bold mt-1">GlowCare Luxury Consignment & Delivery</p>
              </div>
            </div>
            
            <div className="flex gap-3 text-xs font-mono">
              <div className="bg-stone-50 border border-stone-150 px-3 py-2 rounded-xl text-center">
                <span className="block text-stone-400 uppercase text-[9px] font-bold">Total Placed</span>
                <strong className="text-stone-800 text-sm font-bold">{orders.length}</strong>
              </div>
              <div className="bg-emerald-50 border border-emerald-100 px-3 py-2 rounded-xl text-center">
                <span className="block text-emerald-600 uppercase text-[9px] font-bold">Delivered</span>
                <strong className="text-emerald-800 text-sm font-bold">
                  {orders.filter(o => o.status === "Delivered").length}
                </strong>
              </div>
              <div className="bg-blue-50 border border-blue-100 px-3 py-2 rounded-xl text-center">
                <span className="block text-[#2874f0] uppercase text-[9px] font-bold">On the Way</span>
                <strong className="text-stone-800 text-sm font-bold">
                  {orders.filter(o => o.status === "In Transit").length}
                </strong>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            
            {/* Filter Sidebar Column */}
            <div className="w-full lg:w-64 shrink-0 space-y-4">
              <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm">
                <h3 className="font-extrabold text-[#1c1917] text-sm uppercase tracking-wider pb-3 border-b border-stone-100 mb-4">
                  Filters
                </h3>
                
                {/* Status Options */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-mono text-stone-400 font-bold uppercase tracking-widest">Order Status</h4>
                  <div className="space-y-2">
                    {[
                      { id: "all", label: "All Orders" },
                      { id: "on_the_way", label: "On the Way" },
                      { id: "delivered", label: "Delivered" },
                      { id: "cancelled", label: "Cancelled" },
                      { id: "returned", label: "Returned" }
                    ].map((opt) => (
                      <label key={opt.id} className="flex items-center gap-2.5 text-xs text-stone-700 cursor-pointer hover:text-stone-900 font-medium font-sans">
                        <input
                          type="radio"
                          name="statusFilter"
                          checked={statusFilter === opt.id}
                          onChange={() => setStatusFilter(opt.id)}
                          className="w-4 h-4 text-[#2874f0] accent-[#2874f0] cursor-pointer"
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="border-t border-stone-100 my-4 pt-4 space-y-3">
                  <h4 className="text-[10px] font-mono text-stone-400 font-bold uppercase tracking-widest">Order Time</h4>
                  <div className="space-y-2">
                    {[
                      { id: "all", label: "Anytime" },
                      { id: "last_30", label: "Last 30 Days" },
                      { id: "2026", label: "Year 2026" },
                      { id: "2025", label: "Year 2025" }
                    ].map((opt) => (
                      <label key={opt.id} className="flex items-center gap-2.5 text-xs text-stone-750 cursor-pointer hover:text-stone-900 font-medium font-sans">
                        <input
                          type="radio"
                          name="timeFilter"
                          checked={timeFilter === opt.id}
                          onChange={() => setTimeFilter(opt.id)}
                          className="w-4 h-4 text-[#2874f0] accent-[#2874f0] cursor-pointer"
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

              </div>
            </div>

            {/* Orders Items List column */}
            <div className="flex-1 space-y-3">
              
              {/* Search Orders */}
              <div className="bg-white p-3 rounded-2xl border border-stone-100 flex items-center shadow-sm">
                <Search className="w-5 h-5 text-stone-400 ml-2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search your orders here (e.g. GLOW-8921 or Vitamin C)..."
                  className="w-full bg-transparent border-none outline-none px-3 py-2 text-xs text-stone-800 placeholder-stone-400 font-sans"
                />
              </div>

              {/* Items display */}
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => {
                  const itemsList = parseItems(order.items);
                  
                  return (
                    <div 
                      key={order.id}
                      onClick={() => setSelectedOrder(order)}
                      className="bg-white border border-stone-200/80 rounded-2xl p-5 hover:shadow-md cursor-pointer transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:border-stone-300"
                    >
                      {/* Left Block: Product Detail summary */}
                      <div className="flex-1 flex gap-4">
                        {/* Circle visual represent */}
                        <div className="flex flex-col gap-1 items-center shrink-0">
                          {itemsList.map((item, idx) => (
                            <div 
                              key={idx}
                              style={{ background: `linear-gradient(135deg, ${item.color}, ${item.color}cc)` }}
                              className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-mono text-[10px] font-bold shadow-sm border border-stone-100 shrink-0 select-none uppercase"
                            >
                              {item.category.substring(0, 2)}
                            </div>
                          ))}
                        </div>

                        <div className="space-y-1.5 flex-1 select-none">
                          <span className="inline-block text-[9px] font-mono font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded tracking-widest uppercase">
                            ID: {order.id}
                          </span>
                          <h4 className="font-sans font-extrabold text-stone-900 text-sm leading-snug">
                            {order.items}
                          </h4>
                          <p className="text-[10px] text-stone-400 font-mono">
                            Formatted Delivery Location: {order.shippingAddress?.city || "Chennai, IN"}
                          </p>
                          <div className="flex items-center gap-3 pt-1">
                            <span className="font-mono font-bold text-xs text-[#aa841e] bg-stone-50 border border-stone-150 px-2.5 py-1 rounded-lg">
                              Bill value: {formatPrice(order.amount)}
                            </span>
                            <span className="text-[10px] text-stone-400 font-mono">Date: {order.date}</span>
                          </div>
                        </div>
                      </div>

                      {/* Middle Block: Status indicator */}
                      <div className="flex items-center gap-2 select-none shrink-0 min-w-[150px]">
                        <span className={`w-2.5 h-2.5 rounded-full animate-pulse ${
                          order.status === "Delivered" 
                            ? "bg-emerald-500" 
                            : order.status === "Cancelled" 
                              ? "bg-rose-500" 
                              : "bg-amber-500"
                        }`} />
                        <div>
                          <p className="text-xs font-sans font-extrabold text-stone-900">
                            {order.status === "In Transit" ? "On the Way" : order.status}
                          </p>
                          <p className="text-[10px] text-stone-400 font-mono">
                            {order.status === "Delivered" 
                              ? `Delivered on ${order.estimatedDelivery}`
                              : order.status === "Cancelled"
                                ? "Cancellation Confirmed"
                                : `Expected by ${order.estimatedDelivery}`}
                          </p>
                        </div>
                      </div>

                      {/* Right Block: Actions */}
                      <div className="flex sm:flex-col gap-2 w-full md:w-auto shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-stone-100 justify-end select-none">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedOrder(order);
                          }}
                          className="flex-1 sm:flex-none text-center bg-stone-50 hover:bg-[#2874f0]/5 text-stone-700 hover:text-[#2874f0] font-sans text-[11px] font-bold uppercase tracking-wider px-4 py-2 rounded-xl border border-stone-200 hover:border-[#2874f0]/20 transition-all cursor-pointer shadow-sm"
                        >
                          Details & Actions
                        </button>
                      </div>

                    </div>
                  );
                })
              ) : (
                <div className="bg-white border border-stone-250 p-12 text-center rounded-2xl shadow-sm">
                  <p className="text-stone-500 text-sm font-sans mb-1">No orders found matching parameters.</p>
                  <p className="text-stone-400 text-xs font-mono">Try adjusting status filters or clearing search input.</p>
                </div>
              )}

            </div>

          </div>
            </>
          )}

          {/* ================= OPTION 2: FLIPKART SUPERCOIN ZONE ================= */}
          {orderPlatformTab === "supercoins" && (
            <div className="space-y-6 animate-fade-in text-stone-800">
              {/* Supercoin Ledger Header */}
              <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-3xl p-6 text-white shadow-md flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="bg-white/10 p-3 rounded-2xl border border-white/10 backdrop-blur-md animate-bounce">
                    <Coins className="w-10 h-10 text-yellow-300 fill-yellow-300" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-mono tracking-widest text-[#ffdf7e] font-extrabold text-[10px]">Exclusive Member Reward Program</span>
                    <h2 className="text-2xl font-black tracking-normal mt-0.5">Flipkart SuperCoin Zone</h2>
                    <p className="text-xs text-stone-100/90 leading-normal max-w-lg mt-1">
                      Earn 50 SuperCoins on each completed luxury organic care shipment! Burn SuperCoins here to unlock secret 15% discount vouchers or lock current low rates.
                    </p>
                  </div>
                </div>

                <div className="bg-stone-950/40 backdrop-blur-lg px-6 py-4 rounded-2xl border border-white/5 text-center shrink-0 min-w-[200px]">
                  <span className="text-[10px] text-yellow-300 font-mono uppercase tracking-widest font-black block">Active Balances</span>
                  <div className="flex items-center justify-center gap-1.5 mt-1.5 text-white">
                    <Coins className="w-6 h-6 text-yellow-100 fill-yellow-400" />
                    <span className="text-2xl font-mono font-black text-white">{superCoins}</span>
                  </div>
                  
                  <button 
                    onClick={() => {
                      const newCoins = superCoins + 20;
                      setSuperCoins(newCoins);
                      localStorage.setItem("flipkart_supercoins", String(newCoins));
                      alert("🌞 Claimed Daily Reward! +20 SuperCoins have been successfully added to your membership balance card.");
                    }}
                    className="mt-3 w-full bg-yellow-400 hover:bg-yellow-300 text-stone-950 text-[10px] font-extrabold uppercase tracking-widest py-1.5 rounded-lg transition-transform hover:scale-[1.03] cursor-pointer"
                  >
                    Claim Daily Bonus (+20)
                  </button>
                </div>
              </div>

              {priceLockSuccess && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2.5 animate-fade-in shadow">
                  <Check className="w-5 h-5 text-emerald-550" strokeWidth={3} /> {priceLockSuccess}
                </div>
              )}

              {/* Grid 2 Columns: Coupon Rewards Hub & Price Locks */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Burn SuperCoins Store */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm">
                    <div className="flex items-center gap-2 mb-4 border-b border-stone-100 pb-3">
                      <Award className="w-5 h-5 text-amber-500" />
                      <h3 className="font-extrabold text-stone-900 text-base font-sans">Redeem SuperCoins Store</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { title: "Flat 15% VIP Coupon Code", cost: 50, code: "GCCOIN15", desc: "Applicable on any luxury formulation on next order checkout." },
                        { title: "Free Sandalwood Restorative Soap", cost: 80, code: "FREESANDAL", desc: "Redeem directly for a complimentary organic soap bar." },
                        { title: "Flat ₹450 Travel Discount Ticket", cost: 120, code: "FLIPFLIGHT450", desc: "Joint promotion partner Cleartrip flight ticket reward." },
                        { title: "Complimentary Pure Glow Hair Serum", cost: 200, code: "FREEHAIRHAIR", desc: "Instant free premium full-sized argan formulation." }
                      ].map((offer, idx) => {
                        const canClaim = superCoins >= offer.cost;
                        return (
                          <div key={idx} className="border-2 border-dashed border-stone-200 hover:border-amber-400 focus-within:border-amber-400 p-4 rounded-2xl space-y-3 transition-colors bg-stone-50/50 flex flex-col justify-between">
                            <div>
                              <div className="flex justify-between items-start gap-1">
                                <h4 className="font-sans font-extrabold text-stone-900 text-sm leading-tight">{offer.title}</h4>
                                <span className="bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg shrink-0 flex items-center gap-1">
                                  <Coins className="w-3 h-3 text-amber-500 fill-amber-500" /> {offer.cost}
                                </span>
                              </div>
                              <p className="text-stone-550 text-[11px] leading-relaxed mt-1.5">{offer.desc}</p>
                            </div>

                            <button
                              disabled={!canClaim}
                              onClick={() => {
                                handleClaimCoupon(offer.cost, offer.code, offer.title);
                                alert(`🎉 Claimed! Promo Card "${offer.title}" is now unlocked! Copy the code: ${offer.code} on checkout.`);
                              }}
                              className={`mt-4 w-full py-2 rounded-xl text-center text-xs font-bold uppercase tracking-wider transition-all select-none cursor-pointer ${
                                canClaim
                                  ? "bg-amber-500 hover:bg-amber-600 text-white shadow-xs"
                                  : "bg-stone-150 text-stone-400 cursor-not-allowed"
                              }`}
                            >
                              {canClaim ? "Claim with SuperCoins" : "Insufficient Coins"}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Unlocked vouchers ledger */}
                  <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm">
                    <h3 className="font-sans font-extrabold text-stone-900 text-sm uppercase tracking-wider border-b border-stone-100 pb-3 mb-3">
                      Your Unlocked Discount Cards ({unlockedCoupons.length})
                    </h3>
                    
                    {unlockedCoupons.length > 0 ? (
                      <div className="space-y-2.5">
                        {unlockedCoupons.map((coupon, idx) => (
                          <div key={idx} className="flex justify-between items-center p-3 bg-emerald-50/55 border border-emerald-100 rounded-xl">
                            <div>
                              <p className="text-xs font-sans font-extrabold text-stone-900">{coupon.title}</p>
                              <span className="text-[9.5px] font-mono font-bold text-stone-400 uppercase">Unlocked: {coupon.claimedOn}</span>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="bg-white hover:bg-stone-50 text-stone-800 font-mono text-xs font-black uppercase tracking-wider px-3 py-1.5 border border-dashed border-stone-250 rounded shadow-xs select-all">
                                {coupon.code}
                              </span>
                              <button 
                                onClick={() => {
                                  navigator.clipboard.writeText(coupon.code);
                                  alert("Copied discount code with success!");
                                }}
                                className="text-[10px] text-[#2874f0] font-bold hover:underline cursor-pointer"
                              >
                                Copy
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-stone-400 text-xs text-center py-6 font-semibold uppercase font-mono tracking-widest text-[9.5px]">
                        No redeemed coupons on record. Burn some coins to unlock!
                      </p>
                    )}
                  </div>

                </div>

                {/* Right Side: Flipkart Price Lock Platform */}
                <div className="space-y-4">
                  <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm space-y-4">
                    <div className="flex items-center gap-2 border-b border-stone-100 pb-3">
                      <Clock className="w-5 h-5 text-amber-500 fill-amber-300" />
                      <h3 className="font-extrabold text-[#1c1917] text-base leading-none font-sans">Instant Price Lock</h3>
                    </div>
                    
                    <p className="text-stone-500 text-xs leading-normal">
                      Slightly low on cash today? Protect special active deals! Use <strong>10 SuperCoins</strong> to Lock the current 15% discount offer on luxury botanical cosmetics for <strong>7 full days</strong>.
                    </p>

                    <div className="space-y-3">
                      <span className="block text-[10px] font-mono uppercase tracking-widest text-stone-400 font-bold">Protectable Products</span>
                      
                      {[
                        { name: "Vitamin C Radiance Face Cream", price: 2822 },
                        { name: "Pure Glow Argan Hair Serum", price: 2158 },
                        { name: "Shea Butter Velvet Body Lotion", price: 1577 }
                      ].map((item, idx) => {
                        const lockedMatch = priceLockedItems.find(l => l.itemName === item.name);
                        return (
                          <div key={idx} className="p-3 bg-stone-50 border border-stone-200 rounded-xl space-y-2 animate-fade-in shadow-xs">
                            <div className="flex justify-between items-start">
                              <span className="text-xs font-bold font-sans text-stone-850 leading-tight max-w-[75%]">{item.name}</span>
                              <span className="font-mono text-xs font-extrabold text-stone-900">₹{item.price}</span>
                            </div>

                            {lockedMatch ? (
                              <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 p-2 rounded-lg text-[10.5px] font-mono font-semibold flex items-center justify-between shadow-inner">
                                <span>🔒 Locked: ₹{lockedMatch.lockedPrice}</span>
                                <span className="text-stone-500 text-[9px]">Exp: {lockedMatch.expiresAt}</span>
                              </div>
                            ) : (
                              <button
                                onClick={() => handleLockPrice(item.name, item.price)}
                                className="w-full py-1.5 bg-[#2874f0] hover:bg-[#2874f0]/90 text-white font-mono text-[10px] font-bold uppercase tracking-wider rounded-lg shadow-sm transition-transform hover:scale-[1.02] cursor-pointer"
                              >
                                Lock Price (10 SuperCoins)
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Active lock ledger listing */}
                  <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm animate-fade-in">
                    <h3 className="font-sans font-extrabold text-stone-900 text-sm uppercase tracking-wider border-b border-stone-100 pb-2 mb-3">
                      Active Locks ({priceLockedItems.length})
                    </h3>

                    {priceLockedItems.length > 0 ? (
                      <div className="space-y-3">
                        {priceLockedItems.map((lock, idx) => (
                          <div key={idx} className="p-3 border border-stone-150 rounded-xl relative overflow-hidden bg-[#FAF9F6] shadow-sm flex flex-col justify-between">
                            <div className="absolute right-0 top-0 bg-[#ffc200] text-stone-950 font-mono text-[8.5px] font-extrabold px-1.5 py-0.5 uppercase rounded-bl tracking-widest">
                              ACTIVE
                            </div>
                            <p className="text-xs font-extrabold text-stone-900 pr-10 leading-tight">{lock.itemName}</p>
                            
                            <div className="flex justify-between font-mono text-[10.5px] mt-2.5 text-stone-600 border-t border-stone-100 pt-2 pb-1">
                              <span>Locked: <strong className="text-amber-800">₹{lock.lockedPrice}</strong></span>
                              <span>MSRP: <del>₹{lock.originalPrice}</del></span>
                            </div>

                            <span className="block text-[9px] font-mono text-stone-400 uppercase mt-1 leading-none font-bold">
                              CODE: {lock.lockId} • Expires: {lock.expiresAt}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-stone-400 text-xs text-center py-6 font-semibold uppercase font-mono tracking-widest text-[9.5px]">
                        No active locked values in safe.
                      </p>
                    )}
                  </div>

                </div>

              </div>
            </div>
          )}

          {/* ================= OPTION 3: AMAZON PAY & GIFTING HUB ================= */}
          {orderPlatformTab === "amazon_rewards" && (
            <div className="space-y-6 animate-fade-in text-stone-800">
              {/* Amazon pay card header */}
              <div className="bg-[#232f3e] text-white rounded-3xl p-6 shadow-md flex flex-col lg:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="bg-amber-400 p-3 rounded-2xl text-stone-950 animate-pulse shadow-sm">
                    <Gift className="w-10 h-10 fill-[#232f3e]" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-mono text-amber-400 tracking-widest font-black text-[10px]">Interactive Gift envelopes & Cashbacks</span>
                    <h2 className="text-2xl font-black mt-0.5 tracking-tight flex items-center gap-2 font-sans">
                      Amazon Pay & Gift wrap Center
                    </h2>
                    <p className="text-xs text-stone-300 leading-normal max-w-lg mt-1">
                      Play scratch-and-win card matches to credit cashback, wrap existing orders as pristine gift bundles, and check live GPS delivery truck transiting coordinates!
                    </p>
                  </div>
                </div>

                {/* Amazon Pay Balance */}
                <div className="bg-stone-900 shadow px-6 py-4 rounded-2xl border border-stone-850 text-right shrink-0 min-w-[210px] select-none">
                  <span className="text-[10px] text-stone-400 font-mono uppercase tracking-widest font-bold block">Amazon Pay Balance</span>
                  <div className="flex items-center justify-end gap-1.5 mt-1.5 text-white">
                    <span className="text-2xl font-mono font-black">₹{amazonPayBalance.toLocaleString("en-IN")}</span>
                  </div>
                  <span className="text-[9px] text-amber-400 font-mono mt-2 block font-semibold uppercase">100% Secure Shopping Wallet</span>
                </div>
              </div>

              {giftSuccessAlert && (
                <div className="p-4 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-2xl text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 anim-fade shadow">
                  <Check className="w-5 h-5 text-emerald-500" strokeWidth={3} /> Order successfully gift-wrapped! Standard greeting slips will print automatically.
                </div>
              )}

              {/* Grid block */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Scratch Cards & Driver Transit Track column */}
                <div className="lg:col-span-2 space-y-6">
                  
                  {/* Scratch cards console block */}
                  <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm animate-fade-in">
                    <div className="flex items-center gap-2 mb-3 border-b border-stone-100 pb-3">
                      <Sparkles className="w-5 h-5 text-[#ff9900]" />
                      <h3 className="font-extrabold text-stone-900 text-base font-sans">Scratch Card Corner (TAP TO WIN)</h3>
                    </div>
                    
                    <p className="text-stone-500 text-xs mb-4">You have earned 3 Amazon Pay Promotional Scratch Cards based on orders history checks! Scratch cards below to reveal secret cashback multipliers.</p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {scratchCards.map((card) => (
                        <div 
                          key={card.id} 
                          onClick={() => {
                            if (!card.scratched) {
                              handleScratchCard(card.id, card.cashback);
                              alert(`🌟 Jackpot! Scratched Card and won ₹${card.cashback} credited instantly to your Amazon Pay wallet.`);
                            }
                          }}
                          className={`h-40 rounded-2xl border relative overflow-hidden transition-all duration-300 transform select-none flex flex-col justify-between p-4 cursor-pointer text-center ${
                            card.scratched 
                              ? "bg-gradient-to-br from-emerald-50 to-green-100 border-green-200 scale-95 shadow-inner" 
                              : "bg-gradient-to-br from-stone-700 to-stone-900 hover:from-stone-800 hover:to-neutral-950 border-stone-850 hover:scale-[1.02] shadow-sm shadow-stone-850/10"
                          }`}
                        >
                          {card.scratched ? (
                            <>
                              <div className="bg-emerald-500 text-white font-mono text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider inline-block mx-auto mt-1 mb-1 shadow-xs">
                                SCRATCHED
                              </div>
                              <div className="my-auto space-y-1">
                                <span className="block text-2xl font-mono font-black text-stone-900">₹{card.cashback}</span>
                                <span className="block text-[10px] text-emerald-880 font-bold tracking-tight">CASHBACK WON</span>
                              </div>
                              <p className="text-[9.5px] text-stone-400 font-medium font-sans border-t border-green-200/10 pt-1.5 leading-none">Added to Pay wallet</p>
                            </>
                          ) : (
                            <>
                              <div className="bg-amber-400 text-stone-950 font-mono text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider inline-block mx-auto mt-1 mb-1">
                                TAP TO SCRATCH
                              </div>
                              <div className="my-auto flex flex-col items-center gap-1.5">
                                <Sparkles className="w-8 h-8 text-amber-300 animate-pulse animate-infinite" />
                                <span className="text-[11px] text-stone-300 leading-tight font-extrabold px-1 font-sans">{card.title}</span>
                              </div>
                              <p className="text-[9.5px] text-stone-450 font-mono border-t border-stone-800/80 pt-1.5 whitespace-nowrap">Click to scratch foil</p>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Driver Route Live GPS Progress bar */}
                  <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm space-y-4">
                    <div className="flex items-center gap-2 border-b border-stone-100 pb-3">
                      <MapPin className="w-5 h-5 text-amber-500 fill-amber-200" />
                      <h3 className="font-extrabold text-[#1c1917] text-base font-sans">GPS Shipment Transit Tracker</h3>
                    </div>

                    <div className="p-4 bg-stone-50 border border-stone-200 rounded-2xl flex flex-col md:flex-row gap-5 items-center justify-between shadow-xs">
                      <div className="flex items-center gap-3">
                        <div className="bg-[#ff9900] p-2.5 rounded-xl text-stone-950 shadow-xs">
                          <Truck className="w-6 h-6 text-stone-900" />
                        </div>
                        <div>
                          <p className="text-xs uppercase font-mono tracking-widest text-[#232f3e] font-black text-[9px]">Live Delivery Agent Assigned</p>
                          <h4 className="font-sans font-extrabold text-stone-900 text-sm">Satish Kumar (Blue Dart Express Partner)</h4>
                          <span className="block text-[10px] text-stone-500 mt-0.5">⭐ 4.8 Rating (1,240 Deliveries) • Mobile ID check: +91 91234 56789</span>
                        </div>
                      </div>

                      <button 
                        onClick={() => alert("📞 Connecting to local Blue Dart Agent Satish Kumar (+91 91234 56789)...")}
                        className="py-2 px-4 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer shadow transition-all shrink-0"
                      >
                        Call Agent
                      </button>
                    </div>

                    {/* Highly stylized visual vector roadmap tracker */}
                    <div className="relative pt-6 pb-2 px-1 text-center select-none">
                      
                      {/* Connection Route pipe */}
                      <div className="absolute left-[30px] right-[30px] h-2 bg-stone-150 top-11 rounded-full overflow-hidden">
                        <div className="w-[85%] h-full bg-gradient-to-r from-emerald-500 to-amber-500 rounded-full animate-pulse" />
                      </div>

                      <div className="grid grid-cols-4 relative z-10 text-center gap-1.5">
                        {[
                          { title: "Sorted Facility", tag: "Completed", icon: Check, color: "bg-emerald-500 text-white border-emerald-400" },
                          { title: "Guindy Transit", tag: "Completed", icon: Check, color: "bg-emerald-500 text-white border-emerald-400" },
                          { title: "Delivery Hub", tag: "Arrived", icon: Check, color: "bg-emerald-500 text-white border-emerald-400" },
                          { title: "Assigned To Driver", tag: "1.2 km away", icon: Truck, color: "bg-amber-500 text-white border-amber-400 animate-bounce" }
                        ].map((point, idx) => (
                          <div key={idx} className="flex flex-col items-center">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 font-mono text-xs font-bold leading-none ${point.color} mb-3 shadow`}>
                              <point.icon className="w-4 h-4" />
                            </div>
                            <h5 className="font-sans font-extrabold text-[9.5px] uppercase text-stone-850 max-w-[80px] leading-tight mx-auto">{point.title}</h5>
                            <span className="text-[8.5px] font-mono font-bold text-stone-400 uppercase mt-1 leading-none">{point.tag}</span>
                          </div>
                        ))}
                      </div>

                    </div>
                  </div>

                </div>

                {/* Gifting Packaging Desk Station */}
                <div className="space-y-4">
                  <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm">
                    <div className="flex items-center gap-2 mb-3 border-b border-stone-100 pb-3">
                      <Gift className="w-5 h-5 text-[#ff9900]" />
                      <h3 className="font-extrabold text-[#1c1917] text-base leading-none font-sans">Amazon Gift Slip Maker</h3>
                    </div>

                    <p className="text-stone-500 text-xs mb-4">Send a luxury skincare consignment directly to loved ones. Type custom birthday greetings and choose wrapping styles.</p>

                    <form onSubmit={handleWrapGiftSubmit} className="space-y-4 text-xs font-sans">
                      
                      {/* Select order dropdown */}
                      <div>
                        <label className="block text-[10px] font-mono uppercase tracking-widest text-[#232f3e] mb-1.5 font-bold">Select Active Order</label>
                        <select 
                          className="w-full bg-stone-50 border border-stone-250 py-2.5 px-3 rounded-xl focus:border-amber-400 focus:outline-none text-xs text-stone-850"
                          value={selectedGiftOrder ? selectedGiftOrder.id : ""}
                          onChange={(e) => {
                            const match = orders.find(o => o.id === e.target.value);
                            setSelectedGiftOrder(match || null);
                          }}
                          required
                        >
                          <option value="">-- Choose active consignment --</option>
                          {orders.map(o => (
                            <option key={o.id} value={o.id}>{o.id} ({o.items.split(" • ")[0].split(" x")[0].substring(0,25)}...)</option>
                          ))}
                        </select>
                      </div>

                      {/* Recipient */}
                      <div>
                        <label className="block text-[10px] font-mono uppercase tracking-widest text-[#232f3e] mb-1.5 font-bold">Recipient's Name</label>
                        <input 
                          type="text" 
                          placeholder="Recipient Full Name (e.g. Grandma P.)" 
                          value={giftRecipient} 
                          onChange={(e) => setGiftRecipient(e.target.value)}
                          className="w-full bg-stone-50 border border-stone-250 py-2.5 px-3 rounded-xl focus:border-amber-400 focus:outline-none text-xs text-stone-850 text-stone-800"
                          required
                        />
                      </div>

                      {/* Sentiment Sentiment */}
                      <div>
                        <label className="block text-[10px] font-mono uppercase tracking-widest text-[#232f3e] mb-1.5 font-bold">Heartfelt Gift message</label>
                        <textarea 
                          rows={2}
                          placeholder="Happy Anniversary! Enjoy these certified botanical glow care routines..." 
                          value={giftMessage} 
                          onChange={(e) => setGiftMessage(e.target.value)}
                          className="w-full bg-stone-50 border border-stone-250 p-3 rounded-xl focus:border-amber-400 focus:outline-none text-xs text-stone-850"
                        />
                      </div>

                      {/* Wrap Paper Styles */}
                      <div>
                        <label className="block text-[10px] font-mono uppercase tracking-widest text-stone-400 mb-2 font-bold">Wrapping theme</label>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { id: "royal", label: "Royal Blue", bg: "bg-blue-600" },
                            { id: "gold", label: "Velvet Gold", bg: "bg-amber-500" },
                            { id: "classic", label: "Eco Kraft", bg: "bg-stone-500" }
                          ].map((theme) => (
                            <button
                              key={theme.id}
                              type="button"
                              onClick={() => setGiftPaperTheme(theme.id as any)}
                              className={`p-2 rounded-xl border text-center transition-all flex flex-col items-center gap-1.5 cursor-pointer ${
                                giftPaperTheme === theme.id 
                                  ? "border-amber-500 bg-amber-50 font-bold scale-[1.04] shadow-xs" 
                                  : "bg-white border-stone-200 hover:bg-stone-50"
                              }`}
                            >
                              <span className={`w-6 h-6 rounded-full block shadow-inner ${theme.bg}`} />
                              <span className="text-[9px] font-mono uppercase leading-tight font-black">{theme.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <button 
                        type="submit" 
                        disabled={!selectedGiftOrder || !giftRecipient}
                        className="w-full mt-2 py-3 bg-stone-900 disabled:bg-stone-200 text-white font-mono text-[11px] font-bold uppercase tracking-wider rounded-xl hover:bg-stone-850 cursor-pointer shadow-sm transition-all"
                      >
                        Wrap & Secure Shipment (₹50)
                      </button>

                    </form>
                  </div>

                  {/* Amazon style printable gift ticket card preview */}
                  <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm animate-fade-in">
                    <h3 className="font-sans font-extrabold text-stone-900 text-sm uppercase tracking-wider border-b border-stone-100 pb-2 mb-3">
                      Gift Wrapper Envelope
                    </h3>
                    
                    {selectedGiftOrder ? (
                      <div className={`p-4 border-[3px] border-double rounded-xl relative ${
                        giftPaperTheme === "royal" 
                          ? "bg-blue-50 border-blue-200 text-blue-900" 
                          : giftPaperTheme === "gold" 
                            ? "bg-amber-50 border-amber-300 text-amber-900" 
                            : "bg-stone-50 border-stone-300 text-stone-800"
                      } space-y-3 shadow-xs`}>
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[9px] uppercase font-mono tracking-widest font-black block text-stone-400">Premium Gift Wrap</span>
                            <h4 className="font-extrabold text-sm font-sans">For: {giftRecipient || "[Recipient Name]"}</h4>
                          </div>
                          <Gift className="w-5 h-5 antialiased text-[#ff9900]" />
                        </div>
                        
                        <p className="text-xs italic leading-relaxed border-t border-stone-200/40 pt-2 mb-2 font-medium font-sans">
                          "{giftMessage || "A special organic gift curated especially for you. Enjoy these formulas!"}"
                        </p>

                        <div className="border-t border-stone-200/40 pt-2 space-y-1 text-[10px] font-mono text-stone-500">
                          <p>📦 <strong>Consignment ID:</strong> {selectedGiftOrder.id}</p>
                          <p>🏡 <strong>Ship Address:</strong> {selectedGiftOrder.shippingAddress?.address}, {selectedGiftOrder.shippingAddress?.city}</p>
                        </div>

                        {/* Barcode representation */}
                        <div className="pt-3 border-t border-stone-200/40 flex flex-col items-center select-none">
                          <div className="flex gap-[1.5px] items-stretch h-6 select-none">
                            {[1,2,1,4,1,1,2,1,1,2,3,1,1,2,1,2,2].map((w, i) => (
                              <div key={i} className={`h-full ${i % 2 === 0 ? "bg-stone-850" : "bg-transparent"}`} style={{ width: `${w * 1.5}px` }} />
                            ))}
                          </div>
                          <span className="font-mono text-[8px] text-stone-400 mt-1 tracking-wider uppercase font-extrabold">*{selectedGiftOrder.id}-GIFT*</span>
                        </div>
                      </div>
                    ) : (
                      <p className="text-stone-400 text-xs text-center py-6 font-semibold uppercase font-mono tracking-widest text-[9px]">
                        Choose active order above to inspect wrapper.
                      </p>
                    )}
                  </div>

                </div>

              </div>
            </div>
          )}

          {/* ================= OPTION 4: MEESHO RESELLER WORKSPACE ================= */}
          {orderPlatformTab === "meesho_reseller" && (
            <div className="space-y-6 animate-fade-in text-stone-800">
              {/* Meesho Reselling banner */}
              <div className="bg-[#ff2b85] text-white rounded-3xl p-6 shadow-md flex flex-col lg:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="bg-white p-3 rounded-2xl text-[#ff2b85] shadow-xs">
                    <Percent className="w-10 h-10 fill-[#ff2b85]" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-mono text-pink-200 tracking-widest font-black text-[10px]">Meesho Social Reseller Workspace</span>
                    <h2 className="text-2xl font-black mt-0.5 tracking-tight font-sans">Meesho Reseller Studio</h2>
                    <p className="text-xs text-[#FFF0F5] leading-normal max-w-lg mt-1">
                      Direct supply dropshipping! Sell these formulations to your networks on WhatsApp or Facebook, add custom profit margins, and Meesho will deliver without Meesho branding under your own name.
                    </p>
                  </div>
                </div>

                {/* Stats badge */}
                <div className="bg-stone-900/35 px-6 py-4 rounded-2xl border border-white/5 text-center shrink-0 min-w-[210px] select-none">
                  <span className="text-[10px] text-pink-200 font-mono uppercase tracking-widest font-black block">Active Resell Orders</span>
                  <div className="text-xl font-mono font-black text-white mt-1">
                    {orders.filter(o => o.status === "Delivered").length} Deals Closed
                  </div>
                  <span className="text-[9.5px] text-pink-100/80 font-mono mt-1.5 block uppercase">₹ Earned: ₹{(orders.filter(o => o.status === "Delivered").length * 350).toLocaleString("en-IN")} Commissions</span>
                </div>
              </div>

              {resellerSuccessAlert && (
                <div className="p-4 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-2xl text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2.5 animate-fade-in shadow">
                  <Check className="w-5 h-5 text-emerald-555" strokeWidth={3} /> Meesho Resell Order logged! We've generated direct billing sheets and prepared the white-label shipping slips.
                </div>
              )}

              {flyerCopiedAlert && (
                <div className="p-4 bg-pink-50 border border-pink-150 text-[#ff2b85] rounded-2xl text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2.5 animate-fade-in shadow">
                  <Check className="w-5 h-5" strokeWidth={3} /> WhatsApp Broadcasting Flyer copied to your native clipboard successfully! Start reselling.
                </div>
              )}

              {/* Grid 2 column panels */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Margin Calculator block */}
                <div className="lg:col-span-2 space-y-6">
                  
                  {/* Select Order & Add Margin */}
                  <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm">
                    <div className="flex items-center gap-2 mb-3 border-b border-stone-100 pb-3">
                      <TrendingUp className="w-5 h-5 text-[#ff2b85]" />
                      <h3 className="font-extrabold text-stone-900 text-base font-sans">Boutique Profit Margin Calculator</h3>
                    </div>

                    <p className="text-stone-500 text-xs mb-4">Choose a catalog consignment item, specify your margin, and Meesho instantly computes the wholesale rate vs reseller customer pricing.</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs font-sans">
                      
                      {/* Left selects inputs */}
                      <div className="space-y-4">
                        <div>
                          <label className="block text-[10px] font-mono uppercase tracking-widest text-[#232f3e] mb-1.5 font-bold">Select Base Wholesale Item</label>
                          <select 
                            className="w-full bg-stone-50 border border-stone-250 py-3 px-3 rounded-xl focus:border-[#ff2b85] focus:outline-none text-xs text-stone-850"
                            value={selectedResellerOrder ? selectedResellerOrder.id : ""}
                            onChange={(e) => {
                              const match = orders.find(o => o.id === e.target.value);
                              setSelectedResellerOrder(match || null);
                            }}
                          >
                            <option value="">-- Choose Wholesale item --</option>
                            {orders.map(o => (
                              <option key={o.id} value={o.id}>{o.id} - ({Math.round(o.amount * USD_TO_INR)} INR)</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono uppercase tracking-widest text-[#232f3e] mb-1.5 font-bold">Commission Margin Buffer Type</label>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => setMeeshoMarginType("flat")}
                              className={`py-2 px-3 rounded-xl border text-center font-mono text-[10.5px] uppercase tracking-wider font-extrabold transition-colors cursor-pointer ${
                                meeshoMarginType === "flat"
                                  ? "bg-[#ff2b85] text-white border-[#ff2b85] shadow-xs"
                                  : "bg-white text-stone-650 border-stone-200 hover:bg-stone-50"
                              }`}
                            >
                              Flat Price Add (₹)
                            </button>
                            <button
                              type="button"
                              onClick={() => setMeeshoMarginType("percent")}
                              className={`py-2 px-3 rounded-xl border text-center font-mono text-[10.5px] uppercase tracking-wider font-extrabold transition-colors cursor-pointer ${
                                meeshoMarginType === "percent"
                                  ? "bg-[#ff2b85] text-white border-[#ff2b85] shadow-xs"
                                  : "bg-white text-stone-650 border-stone-200 hover:bg-stone-50"
                              }`}
                            >
                              Percentage (%)
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono uppercase tracking-widest text-[#232f3e] mb-1.5 font-bold">
                            Margin Buffer Value ({meeshoMarginType === "flat" ? "₹" : "%"})
                          </label>
                          <input 
                            type="number" 
                            value={meeshoMarginValue} 
                            onChange={(e) => setMeeshoMarginValue(Math.max(0, parseInt(e.target.value, 10) || 0))}
                            className="w-full bg-[#FAF9F6] border border-stone-250 py-3 px-3 rounded-xl focus:border-[#ff2b85] focus:outline-none text-xs text-stone-800"
                          />
                        </div>
                      </div>

                      {/* Right calculation visual cards */}
                      <div>
                        {selectedResellerOrder ? (
                          (() => {
                            const procurementCost = Math.round(selectedResellerOrder.amount * USD_TO_INR);
                            const finalCommission = meeshoMarginType === "flat" 
                              ? meeshoMarginValue 
                              : Math.round(procurementCost * (meeshoMarginValue / 100));
                            const customerPrice = procurementCost + finalCommission;

                            return (
                              <div className="bg-stone-50/50 p-4 border border-stone-150 rounded-2xl relative space-y-4 animate-fade-in shadow-xs">
                                <h4 className="font-mono text-[10px] text-stone-400 uppercase tracking-widest font-bold border-b border-stone-100 pb-2">Calculation Breakdown</h4>
                                
                                <div className="space-y-2 text-xs font-mono text-stone-550">
                                  <div className="flex justify-between">
                                    <span>Procurement Price (Wholesale)</span>
                                    <span className="text-stone-850 font-bold">₹{procurementCost.toLocaleString("en-IN")}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Added Commission Profit</span>
                                    <span className="text-emerald-600 font-extrabold">+ ₹{finalCommission.toLocaleString("en-IN")}</span>
                                  </div>
                                  <div className="flex justify-between border-t border-stone-200 pt-2 pb-1 text-sm font-sans font-extrabold text-stone-900">
                                    <span>Customer Quotation Price</span>
                                    <span className="text-[#ff2b85] text-base">₹{customerPrice.toLocaleString("en-IN")}</span>
                                  </div>
                                </div>

                                <div className="bg-[#ff2b85]/5 border border-[#ff2b85]/10 p-3 rounded-xl text-center shadow-inner">
                                  <span className="text-[9.5px] text-stone-400 uppercase tracking-widest font-mono font-bold block">Your Net Earnings (Keep 100%)</span>
                                  <span className="font-sans text-xl font-black text-[#ff2b85] mt-1 block">₹{finalCommission.toLocaleString("en-IN")}</span>
                                  <span className="text-[9.5px] text-[#ff2b85]/80 font-mono mt-1.5 block">Deposited on delivery release!</span>
                                </div>
                              </div>
                            );
                          })()
                        ) : (
                          <div className="border border-stone-200 border-dashed rounded-2xl p-8 text-center h-full flex flex-col justify-center text-stone-400 uppercase tracking-wide text-[9.5px] select-none leading-relaxed font-mono">
                            Please select wholesale base item from left dropdown checklist to check calculations.
                          </div>
                        )}
                      </div>

                    </div>
                  </div>

                  {/* WhatsApp group flyers directory */}
                  <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm space-y-4 bg-[#FAF9F6] border-stone-300/40">
                    <div className="flex items-center gap-2 border-b border-stone-150 pb-3">
                      <Share2 className="w-5 h-5 text-emerald-500 fill-emerald-100" />
                      <h3 className="font-extrabold text-stone-900 text-sm font-sans">Instant WhatsApp Direct Broadcasting Flyer Builder</h3>
                    </div>

                    {selectedResellerOrder ? (
                      (() => {
                        const inrBase = Math.round(selectedResellerOrder.amount * USD_TO_INR);
                        const commission = meeshoMarginType === "flat" 
                          ? meeshoMarginValue 
                          : Math.round(inrBase * (meeshoMarginValue / 100));
                        const calculatedCustomerPrice = inrBase + commission;

                        return (
                          <div className="space-y-4 text-xs font-sans animate-fade-in">
                            <p className="text-[#645f5a]">Copy pre-formatted marketing text with beautiful emojis to publish directly on your seller WhatsApp Groups, Telegram channels, or Facebook Marketplace cards.</p>

                            <div className="p-4 bg-stone-900 text-stone-200 rounded-xl relative overflow-hidden font-mono text-[10.5px] leading-relaxed max-h-72 overflow-y-auto border border-stone-800 shadow">
                              <span className="absolute right-3 top-3 bg-white/10 text-stone-450 px-2 py-0.5 rounded text-[8px] tracking-widest font-black uppercase">FLYER MATCH</span>
                              <p>🛍️ *EXCLUSIVE BOUTIQUE DEAL* 🛍️</p>
                              <p>Hello {resellerBuyerName || "Valued Customer"},</p>
                              <br />
                              <p>We are excited to share this hand-crafted organic care consignment curation with you!</p>
                              <br />
                              <p>✨ *Featured Collection:* {parseItems(selectedResellerOrder.items).map(i => i.name).join(", ")}</p>
                              <p>🎁 *Total Curated Lot:* 100% Genuine Certified Ingredients</p>
                              <p>⭐️ *Quality Assured* by Skin & Hair Experts</p>
                              <p>🚚 *Express Delivery:* Dispatched within 24 hours (Free COD available)</p>
                              <br />
                              <p>💥 *Special Price for You:* ₹{calculatedCustomerPrice.toLocaleString("en-IN")} only!</p>
                              <p>(Regular retail value: ₹{Math.round(calculatedCustomerPrice * 1.35).toLocaleString("en-IN")})</p>
                              <br />
                              {resellerCustomNotes ? <p>📝 *Seller's Note:* "{resellerCustomNotes}"</p> : ""}
                              <p>💬 To lock in this exclusive price check, please reply directly or call us at {resellerBuyerPhone || "our boutique number"}.</p>
                              <br />
                              <p>_Thank you for supporting our reselling boutique!_</p>
                            </div>

                            <div className="flex justify-between items-center bg-stone-100 p-2 border border-stone-200 rounded-xl">
                              <span className="text-[10px] font-mono text-stone-400 font-bold uppercase tracking-widest pl-2">Clipboard Share tool</span>
                              <button 
                                onClick={() => handleCopyResellerFlyer(selectedResellerOrder, calculatedCustomerPrice)}
                                className="py-2 px-5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-mono font-bold uppercase tracking-wider shadow-sm transition-all cursor-pointer"
                              >
                                Copy Flyer Text
                              </button>
                            </div>
                          </div>
                        );
                      })()
                    ) : (
                      <p className="text-stone-400 text-xs text-center py-6 font-semibold uppercase font-mono tracking-widest text-[10px]">
                        Please select wholesale base item above to build marketing flyer.
                      </p>
                    )}
                  </div>

                </div>

                {/* Direct shipping logistics card */}
                <div className="space-y-4">
                  <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm">
                    <div className="flex items-center gap-2 mb-3 border-b border-stone-150 pb-3">
                      <ClipboardCheck className="w-5 h-5 text-[#ff2b85]" />
                      <h3 className="font-extrabold text-[#1c1917] text-base leading-none font-sans">White-Label Delivery Form</h3>
                    </div>

                    <p className="text-[#645f5a] text-xs mb-4 select-none">Meesho ships white-labeled parcels. Shipped directly with your boutique name as the sender, completely keeping Meesho tags hidden!</p>

                    <form onSubmit={handleConfirmResellSubmit} className="space-y-4 text-xs font-sans">
                      
                      <div>
                        <label className="block text-[10px] font-mono uppercase tracking-widest text-[#232f3e] mb-1.5 font-bold">Buyer Full Name</label>
                        <input 
                          type="text" 
                          placeholder="Buyer Name (e.g. Grandma Devi)" 
                          value={resellerBuyerName} 
                          onChange={(e) => setResellerBuyerName(e.target.value)}
                          className="w-full bg-[#FAF9F6] border border-stone-250 py-2.5 px-3 rounded-xl focus:border-[#ff2b85] focus:outline-none text-xs text-stone-880 text-stone-800"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono uppercase tracking-widest text-[#232f3e] mb-1.5 font-bold">Buyer WhatsApp Number</label>
                        <input 
                          type="text" 
                          placeholder="e.g. +91 98401 54321" 
                          value={resellerBuyerPhone} 
                          onChange={(e) => setResellerBuyerPhone(e.target.value)}
                          className="w-full bg-[#FAF9F6] border border-stone-250 py-2.5 px-3 rounded-xl focus:border-[#ff2b85] focus:outline-none text-xs text-stone-880 text-stone-800"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono uppercase tracking-widest text-[#232f3e] mb-1.5 font-bold">Seller Custom Notes</label>
                        <textarea 
                          rows={2}
                          placeholder="Add custom packing labels (e.g. Fragile skin formulations request)" 
                          value={resellerCustomNotes} 
                          onChange={(e) => setResellerCustomNotes(e.target.value)}
                          className="w-full bg-[#FAF9F6] border border-stone-250 p-3 rounded-xl focus:border-[#ff2b85] focus:outline-none text-xs text-stone-850"
                        />
                      </div>

                      <button 
                        type="submit" 
                        disabled={!selectedResellerOrder || !resellerBuyerName}
                        className="w-full mt-2 py-3 bg-[#ff2b85] hover:bg-[#d01c66] disabled:bg-stone-200 text-white font-mono text-[11px] font-bold uppercase tracking-wider rounded-xl cursor-pointer shadow-sm transition-all"
                      >
                        Confirm White-Label Resell
                      </button>

                    </form>
                  </div>

                  {/* Packaging Visual Mock Card */}
                  <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm space-y-3">
                    <h3 className="font-sans font-extrabold text-stone-900 text-sm uppercase tracking-wider border-b border-stone-100 pb-2 mb-2">
                      White-Label Shipping Slip
                    </h3>

                    {selectedResellerOrder ? (
                      <div className="border border-stone-250 p-4 rounded-xl bg-[#FAF9F6] border-amber-900/10 space-y-3 border-2 border-dashed relative animate-zoom-in shadow-xs">
                        <span className="absolute top-2 right-2 bg-stone-900 text-white text-[7.5px] font-mono font-extrabold tracking-widest px-1.5 py-0.5 rounded uppercase font-bold">
                          No Brand Tag
                        </span>
                        
                        <div className="font-mono text-[9px] text-stone-500 space-y-1">
                          <p className="border-b border-stone-200 pb-1.5"><strong>SENDER BRAND:</strong> GlowCare Boutique Outlet Inc.</p>
                          <p className="pt-0.5"><strong>ITEM RECIPIENT:</strong> {resellerBuyerName || "[Customer Name]"}</p>
                          <p><strong>RECIPIENT CONTACT:</strong> {resellerBuyerPhone || "[Phone]"}</p>
                        </div>

                        <div className="border-t border-stone-200 pt-2 font-sans text-xs">
                          <span className="block text-[8px] font-mono uppercase tracking-widest text-[#ff2b85] font-black leading-none mb-1">Deliverer Dispatch Package</span>
                          <span className="block text-[11px] font-bold text-stone-800 leading-normal">{selectedResellerOrder.items.split(" • ")[0].split(" x")[0]}</span>
                        </div>

                        {/* Direct Shipping indicator logo */}
                        <div className="bg-stone-150 h-10 rounded-xl mt-3 flex items-center justify-center text-[10px] font-mono font-bold text-stone-500 text-center gap-1 font-semibold">
                          🔒 SHIPPED VIA MEESHO WHITE-LABEL
                        </div>
                      </div>
                    ) : (
                      <p className="text-stone-400 text-xs text-center py-6 font-semibold uppercase font-mono tracking-widest text-[9.5px]">
                        Choose active wholesale item above to preview slip.
                      </p>
                    )}
                  </div>

                </div>

              </div>
            </div>
          )}

        </div>
      ) : (
        
        /* ================= DETAILED ORDER VIEW (FLIPKART STYLE CLONE) ================= */
        <div className="max-w-6xl mx-auto px-2 sm:px-4 lg:px-8 pt-6 animate-fade-in font-sans">
          
          {/* Back Navigation header */}
          <button
            onClick={() => setSelectedOrder(null)}
            className="mb-4 inline-flex items-center gap-1.5 text-xs text-stone-600 hover:text-stone-900 font-semibold cursor-pointer select-none py-1.5 px-3 bg-white rounded-xl border border-stone-200"
          >
            <ArrowLeft className="w-4 h-4 text-stone-500" /> Back to My Orders
          </button>

          {/* Master Detail Frame Card */}
          <div className="space-y-5">
            
            {/* Top Bar ID & Estimate summary */}
            <div className="bg-white p-5 rounded-2xl border border-stone-150 flex flex-col sm:flex-row justify-between sm:items-center gap-4 shadow-sm select-none">
              <div>
                <span className="text-[10px] text-[#2874f0] font-mono font-bold tracking-widest uppercase">Flipkart Consignment</span>
                <h3 className="text-lg font-sans font-extrabold text-stone-950 mt-0.5 flex items-center gap-2">
                  Order ID: <span className="font-mono tracking-wide">{selectedOrder.id}</span>
                </h3>
                <p className="text-[11.5px] text-stone-400 mt-1">Transaction completed on: <strong>{selectedOrder.date}</strong></p>
              </div>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowInvoiceModal(true)}
                  className="px-4 py-2 bg-stone-50 hover:bg-stone-100 text-stone-750 font-sans font-bold text-xs rounded-xl border border-stone-200 flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                >
                  <FileText className="w-4 h-4 text-[#aa841e]" /> Download Tax Invoice
                </button>
              </div>
            </div>

            {/* Three Cards Layout: Address, More Actions, Order Value */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              
              {/* Delivery Address Card */}
              <div className="bg-white p-5 rounded-2xl border border-stone-150 shadow-sm leading-relaxed flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-mono font-bold text-stone-400 uppercase tracking-widest border-b border-stone-100 pb-2 mb-3">
                     Delivery Address
                  </h4>
                  <p className="font-sans font-extrabold text-stone-900 text-sm">
                    {selectedOrder.shippingAddress?.fullName || "Sowndhar P."}
                  </p>
                  <p className="text-stone-600 text-xs mt-1.5">
                    {selectedOrder.shippingAddress?.address || "4A Alpha Avenue, Dr. Radhakrishnan Salai"}
                  </p>
                  <p className="text-stone-600 text-xs">
                    {selectedOrder.shippingAddress?.city || "Chennai, Tamil Nadu"} - {selectedOrder.shippingAddress?.postalCode || "600004"}
                  </p>
                </div>
                
                <div className="pt-3 mt-4 border-t border-stone-50 font-mono text-[10.5px] text-stone-500 font-semibold uppercase">
                  Mobile Hub Contact: {selectedOrder.shippingAddress?.phone || "+91 98401 23456"}
                </div>
              </div>

              {/* Logistics & More Actions Card */}
              <div className="bg-white p-5 rounded-2xl border border-stone-150 shadow-sm flex flex-col justify-between leading-relaxed">
                <div>
                  <h4 className="text-xs font-mono font-bold text-stone-400 uppercase tracking-widest border-b border-stone-100 pb-2 mb-3">
                     More Actions & Policies
                  </h4>
                  <ul className="space-y-2 text-xs text-stone-600">
                    <li className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-emerald-600 font-bold shrink-0" />
                      <span>7 Days Replacement Policy available</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Dispatched via priority Blue Dart Express</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-[#2874f0] shrink-0" />
                      <span className="font-medium cursor-pointer hover:underline text-[#2874f0]">GlowCare Support Helpdesk (24x7)</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-stone-100 flex gap-2">
                  {selectedOrder.status === "In Transit" && (
                    <button
                      onClick={() => setShowCancelModal(true)}
                      className="flex-1 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 hover:text-rose-700 font-sans text-[10.5px] font-bold uppercase tracking-wider rounded-xl border border-rose-100 transition-colors cursor-pointer shadow-sm text-center flex items-center justify-center gap-1"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Cancel Consignment
                    </button>
                  )}

                  {selectedOrder.status === "Delivered" && (
                    <button
                      onClick={() => setShowReturnModal(true)}
                      className="flex-1 py-2 bg-amber-50 hover:bg-amber-100 text-amber-700 font-sans text-[10.5px] font-bold uppercase tracking-wider rounded-xl border border-amber-200/50 transition-colors cursor-pointer shadow-sm text-center flex items-center justify-center gap-1"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Return / Replace
                    </button>
                  )}

                  {(selectedOrder.status === "Cancelled" || selectedOrder.status === "Returned") && (
                    <div className="w-full text-center py-2 px-3 bg-stone-50 border border-stone-200 text-stone-500 font-mono text-[9px] uppercase font-bold tracking-widest rounded-xl">
                      {selectedOrder.status === "Cancelled" ? "Refund processed successfully" : "Pickup courier dispatched"}
                    </div>
                  )}
                </div>
              </div>

              {/* Order total detail */}
              <div className="bg-white p-5 rounded-2xl border border-stone-150 shadow-sm leading-relaxed flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-mono font-bold text-stone-400 uppercase tracking-widest border-b border-stone-100 pb-2 mb-3">
                     Consignment Price Summary
                  </h4>
                  <div className="space-y-2 text-xs font-mono text-stone-500">
                    <div className="flex justify-between">
                      <span>Total Item Value</span>
                      <span className="text-stone-850 font-bold">{formatPrice(selectedOrder.amount)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Express package fee</span>
                      <span className="text-emerald-600 font-bold">FREE</span>
                    </div>
                    <div className="flex justify-between text-stone-800 text-sm font-sans font-bold border-t border-stone-100 pt-2">
                      <span>Grand Total Amount</span>
                      <span className="text-[#aa841e] font-mono font-black text-base">{formatPrice(selectedOrder.amount)}</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-stone-50 border border-stone-150 text-[10.5px] font-mono rounded-xl mt-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 mt-0.5" />
                  <span className="text-stone-650">Paid via Secure Card Portal</span>
                </div>
              </div>

            </div>

            {/* ITEM DETAILS ROW AND INTERACTIVE FLIPKART MILESTONE TIMELINE */}
            <div className="bg-white rounded-2xl border border-stone-150 shadow-sm p-4 sm:p-6 space-y-8 select-none">
              
              {/* Product items in this consignment */}
              <div className="space-y-4">
                <h4 className="font-sans font-extrabold text-stone-900 text-base border-b border-stone-100 pb-3">
                  Consignment Items ({parseItems(selectedOrder.items).length})
                </h4>
                
                <div className="divide-y divide-stone-100">
                  {parseItems(selectedOrder.items).map((item, idx) => (
                    <div key={idx} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="flex gap-3.5 items-center">
                        <div 
                          style={{ background: `linear-gradient(135deg, ${item.color}, ${item.color}cc)` }}
                          className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-[10px] font-mono font-bold border border-stone-150 shadow shrink-0 select-none uppercase"
                        >
                          {item.category.substring(0, 2)}
                        </div>
                        <div>
                          <h5 className="font-sans font-extrabold text-stone-900 text-sm leading-tight">{item.name}</h5>
                          <p className="text-[10px] text-stone-400 font-mono mt-0.5 uppercase tracking-wide">{item.category}</p>
                          <p className="text-xs text-stone-600 font-medium font-sans mt-1">Quantity: <strong className="font-mono text-stone-850 font-bold">{item.quantity}x</strong></p>
                        </div>
                      </div>

                      <div className="flex items-baseline gap-4">
                        <div>
                          <span className="text-xs font-mono text-stone-400 block sm:text-right leading-none">Price per unit</span>
                          <span className="text-sm font-sans font-extrabold text-stone-900 mt-1 block sm:text-right">{formatPrice(item.price)}</span>
                        </div>
                        <div>
                          <span className="text-xs font-mono text-stone-400 block sm:text-right leading-none">Subtotal price</span>
                          <span className="text-base font-mono font-extrabold text-[#aa841e] mt-1 block sm:text-right">{formatPrice(item.price * item.quantity)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Flipkart Progress Tracker bar segment */}
              <div className="border-t border-stone-100 pt-6">
                <h4 className="font-sans font-extrabold text-stone-900 text-base mb-8">
                  Checkpoints & Shipment Tracker
                </h4>
                
                {/* Horizontal progress timeline for desktop (vertical on small mobile screens) */}
                <div className="relative pl-6 sm:pl-0 sm:pt-4">
                  
                  {/* Global line spanning across stages on desktop, vertical on mobile */}
                  <div className="absolute left-[11px] top-4 bottom-4 w-[2px] bg-stone-150 sm:left-4 sm:right-4 sm:h-[3px] sm:w-auto sm:top-5 sm:bottom-auto select-none" />
                  
                  {/* Colored progress bar underneath, dynamically computed */}
                  <div 
                    style={{ 
                      width: selectedOrder.status === 'Cancelled' 
                        ? '25%' 
                        : selectedOrder.status === 'Returned'
                          ? '100%'
                          : selectedOrder.status === 'Delivered' 
                            ? '100%' 
                            : '50%' 
                    }}
                    className="hidden sm:block absolute left-4 h-[3px] bg-emerald-500 top-5 transition-all duration-700 shadow-sm" 
                  />

                  <div className="flex flex-col sm:flex-row justify-between relative z-10 gap-8 sm:gap-4">
                    
                    {selectedOrder.timeline?.map((step: any, idx: number) => {
                      const isComplete = step.done;
                      
                      return (
                        <div key={idx} className="flex sm:flex-col sm:items-center sm:text-center gap-3 sm:gap-2 group flex-1">
                          
                          {/* Dot item block */}
                          <div className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 border transition-all ${
                            isComplete 
                              ? "bg-emerald-500 border-emerald-400 text-white shadow-sm" 
                              : "bg-white border-stone-250 text-stone-400"
                          }`}>
                            {isComplete ? <Check className="w-3.5 h-3.5" strokeWidth={3} /> : <span className="text-[10px] font-mono leading-none">{idx+1}</span>}
                          </div>

                          {/* Detail item text */}
                          <div className="space-y-1">
                            <h5 className={`font-sans font-extrabold text-xs uppercase tracking-tight ${isComplete ? "text-stone-900" : "text-stone-400"}`}>
                              {step.title}
                            </h5>
                            <p className="text-[11px] text-stone-500 leading-normal max-w-xs sm:mx-auto">
                              {step.desc}
                            </p>
                            <span className="block text-[9.5px] font-mono text-stone-400 uppercase mt-1 leading-none">
                              {step.date}
                            </span>
                          </div>

                        </div>
                      );
                    })}

                  </div>

                </div>

              </div>

            </div>

            {/* LIVE CUSTOMER RATINGS DRAWER */}
            <div className="bg-[#FAF9F6] border border-stone-200 p-5 sm:p-6 rounded-2xl shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                <h4 className="font-sans font-extrabold text-stone-900 text-base leading-none">Rate & Review Consignment Items</h4>
              </div>
              <p className="text-xs text-stone-500 leading-normal">
                How is your luxury botanical care experience? Rate individual formulation containers to help other skin specialists. Your organic remarks affect formulas.
              </p>

              {ratingSuccess && (
                <div className="p-3.5 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-xl text-xs font-mono uppercase tracking-wider flex items-center gap-2 animate-fade-in font-bold shrink-0">
                  <Check className="w-4 h-4 text-emerald-500" /> Feedback Logged & Synced with glowcare servers!
                </div>
              )}

              <form onSubmit={handleReviewSubmit} className="space-y-4 animate-fade-in text-xs font-sans">
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-widest text-stone-400 mb-2 font-bold">Select Active Star Rating</span>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setUserRating(star)}
                        className="p-1 hover:scale-110 transition-transform cursor-pointer"
                      >
                        <Star className={`w-8 h-8 ${
                          star <= userRating 
                            ? "text-amber-500 fill-amber-500" 
                            : "text-stone-200 hover:text-amber-300"
                        }`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-stone-400 mb-1.5 font-bold">Review Description (Optional)</label>
                  <textarea
                    rows={2}
                    value={userReview}
                    onChange={(e) => setUserReview(e.target.value)}
                    placeholder="Describe textures, fragrance, hydration delivery, or formulation notes..."
                    className="w-full bg-white border border-stone-200 focus:border-[#2874f0] focus:outline-none rounded-xl p-3 text-stone-850 text-xs font-sans leading-relaxed transition-colors outline-none"
                  />
                </div>

                <div className="flex justify-end pr-0.5">
                  <button
                    type="submit"
                    disabled={userRating === 0}
                    className="px-5 py-2.5 bg-stone-900 disabled:bg-stone-250 text-white font-sans text-xs uppercase font-extrabold tracking-wider rounded-lg hover:bg-stone-800 cursor-pointer shadow-sm transition-colors"
                  >
                    Submit Review Remarks
                  </button>
                </div>
              </form>
            </div>

          </div>

        </div>

      )}

      {/* ================= MODAL DIALOGS ================= */}

      {/* 1. CANCEL CONSIGNMENT MODAL */}
      {showCancelModal && (
        <div className="fixed inset-0 z-[1050] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm cursor-pointer" onClick={() => setShowCancelModal(false)} />
          <div className="bg-white rounded-2xl border border-stone-250 shadow-2xl relative z-20 w-full max-w-md p-6 font-sans leading-relaxed text-left animate-zoom-in">
            <h4 className="text-[#1c1917] font-extrabold text-base leading-none mb-3">Cancel Luxury Consignment</h4>
            <p className="text-xs text-stone-500 mb-4">Are you sure you want to request cancellation for <strong>{selectedOrder?.id}</strong>? Refund will immediately post back to your profile reward points card.</p>
            
            <div className="space-y-3">
              <label className="block text-[10px] font-mono uppercase tracking-widest text-stone-400 font-bold">Select Cancellation Reason</label>
              {[
                "Change of shipping address coordinates",
                "Long transit estimate requested",
                "Decided to order alternative product line",
                "Applied wrong promotion voucher",
                "Accidentally placed redundant items"
              ].map((reason) => (
                <label key={reason} className="flex items-center gap-2.5 text-xs text-stone-750 cursor-pointer select-none">
                  <input
                    type="radio"
                    name="cReason"
                    checked={cancelReason === reason}
                    onChange={() => setCancelReason(reason)}
                    className="w-4 h-4 text-[#2874f0] accent-[#2874f0] cursor-pointer"
                  />
                  <span>{reason}</span>
                </label>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-stone-100 flex justify-end gap-2 text-xs font-mono font-bold uppercase tracking-wider">
              <button
                onClick={() => setShowCancelModal(false)}
                className="px-4 py-2.5 border border-stone-250 text-stone-500 rounded-xl cursor-pointer"
              >
                No, Keep Order
              </button>
              <button
                onClick={handleCancelConfirm}
                disabled={!cancelReason}
                className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 disabled:bg-stone-200 text-white rounded-xl cursor-pointer transition-colors"
              >
                Confirm Cancel Shipment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. RETURN REMARKS MODAL */}
      {showReturnModal && (
        <div className="fixed inset-0 z-[1050] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm cursor-pointer" onClick={() => setShowReturnModal(false)} />
          <div className="bg-white rounded-2xl border border-stone-250 shadow-2xl relative z-20 w-full max-w-md p-6 font-sans leading-relaxed text-left animate-zoom-in">
            <h4 className="text-[#1c1917] font-extrabold text-base leading-none mb-3">Initiate Return & Product Pickup</h4>
            <p className="text-xs text-stone-500 mb-4">Request product return for order <strong>{selectedOrder?.id}</strong>. Pack original item containers securely inside transit boxes.</p>

            <div className="space-y-3 font-sans text-xs">
              <label className="block text-[10px] font-mono uppercase tracking-widest text-stone-400 font-bold">Nature of Request</label>
              {[
                "Physical damage to botanical formula container",
                "Product does not match epidermal profile",
                "Shipped incorrect capsule/bottle type",
                "Formula expiration date expired",
                "Decided or changed preference after testing"
              ].map((reason) => (
                <label key={reason} className="flex items-center gap-2.5 text-stone-750 cursor-pointer select-none">
                  <input
                    type="radio"
                    name="retReason"
                    checked={returnReason === reason}
                    onChange={() => setReturnReason(reason)}
                    className="w-4 h-4 text-[#2874f0] accent-[#2874f0] cursor-pointer"
                  />
                  <span>{reason}</span>
                </label>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-stone-100 flex justify-end gap-2 text-xs font-mono font-bold uppercase tracking-wider">
              <button
                onClick={() => setShowReturnModal(false)}
                className="px-4 py-2.5 border border-stone-250 text-stone-500 rounded-xl cursor-pointer"
              >
                Cancel Request
              </button>
              <button
                onClick={handleReturnConfirm}
                disabled={!returnReason}
                className="px-4 py-2.5 bg-amber-600 hover:bg-amber-700 disabled:bg-stone-200 text-white rounded-xl cursor-pointer"
              >
                Request Return Pickup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. DOWNLOAD TAX INVOICE PRINT OVERLAY */}
      {showInvoiceModal && selectedOrder && (
        <div className="fixed inset-0 z-[1050] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm cursor-pointer" onClick={() => setShowInvoiceModal(false)} />
          <div className="bg-white rounded-2xl border border-stone-300 shadow-2xl relative z-20 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 text-left animate-zoom-in leading-relaxed font-sans text-stone-800">
            
            {/* Header branding */}
            <div className="flex justify-between items-start border-b border-stone-200 pb-5 mb-5 select-none">
              <div>
                <h2 className="text-xl font-black text-stone-900 tracking-normal">GlowCare Organic Consignments</h2>
                <p className="text-[10px] text-stone-400 font-mono">GST INVOICE CODE: 33AAACG3819A1ZM</p>
                <p className="text-xs text-stone-500 mt-1">4A Alpha Avenue, Dr. Radhakrishnan Salai, Chennai, TN, 600004</p>
              </div>
              <button onClick={() => setShowInvoiceModal(false)} className="p-1 rounded-full hover:bg-stone-50 text-stone-400 hover:text-stone-900 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Invoice Meta Table */}
            <div className="grid grid-cols-2 gap-4 text-xs font-sans pb-5 border-b border-stone-100 select-none">
              <div>
                <p className="font-mono text-[9.5px] text-stone-400 uppercase tracking-widest font-bold">Invoice Recipient (Billed To)</p>
                <h4 className="font-bold text-stone-900 mt-1">{selectedOrder.shippingAddress?.fullName || "Sowndhar P."}</h4>
                <p className="text-stone-500 mt-1 leading-normal">
                  {selectedOrder.shippingAddress?.address || "4A Dr. Radhakrishnan Salai"}, 
                  <br /> {selectedOrder.shippingAddress?.city || "Chennai, Tamil Nadu"} - {selectedOrder.shippingAddress?.postalCode || "600004"}
                </p>
                <p className="mt-1 font-mono text-stone-500 font-semibold">{selectedOrder.shippingAddress?.phone || "+91 98401 23456"}</p>
              </div>

              <div>
                <p className="font-mono text-[9.5px] text-stone-400 uppercase tracking-widest font-bold text-right">Consignment Receipt Details</p>
                <p className="text-right mt-1"><strong>Invoice Number:</strong> <span className="font-mono text-[#2874f0] font-bold">INV-{selectedOrder.id}</span></p>
                <p className="text-right"><strong>Order Date:</strong> {selectedOrder.date}</p>
                <p className="text-right"><strong>Payment Mode:</strong> Secure Bank Wallet Pay</p>
                <p className="text-right"><strong>Consignment Status:</strong> {selectedOrder.status}</p>
              </div>
            </div>

            {/* Calculations Item Breakdown list */}
            <div className="py-5 select-none font-sans">
              <h5 className="font-mono text-[9.5px] text-stone-400 uppercase tracking-widest font-bold mb-3">Itemized Tax Calculations</h5>
              <div className="border border-stone-200 rounded-xl overflow-hidden text-xs">
                
                {/* Header row */}
                <div className="bg-stone-50 border-b border-stone-250 p-3 grid grid-cols-12 gap-2 text-[10px] font-mono text-stone-400 uppercase font-bold text-left">
                  <div className="col-span-6">Formulation Name</div>
                  <div className="col-span-2 text-center">Unit Price</div>
                  <div className="col-span-2 text-center">Qty</div>
                  <div className="col-span-2 text-right">Sum</div>
                </div>

                {/* Items rows */}
                <div className="divide-y divide-stone-100 p-1 bg-white">
                  {parseItems(selectedOrder.items).map((item, idx) => (
                    <div key={idx} className="p-2 grid grid-cols-12 gap-2 items-center text-left">
                      <div className="col-span-6">
                        <strong className="text-stone-900 block font-bold">{item.name}</strong>
                        <span className="text-[10px] text-stone-400 font-mono tracking-widest uppercase">{item.category}</span>
                      </div>
                      <div className="col-span-2 text-center font-mono">{formatPrice(item.price)}</div>
                      <div className="col-span-2 text-center font-mono">{item.quantity}x</div>
                      <div className="col-span-2 text-right font-mono font-bold text-stone-900">{formatPrice(item.price * item.quantity)}</div>
                    </div>
                  ))}
                </div>

              </div>
            </div>

            {/* Sub and IGST formulas */}
            <div className="text-xs font-mono text-stone-500 space-y-2 max-w-xs ml-auto text-right select-none border-t border-stone-100 pt-4">
              <div className="flex justify-between">
                <span>Total Taxable Amount</span>
                <span>{formatPrice(selectedOrder.amount * 0.82)}</span>
              </div>
              <div className="flex justify-between text-emerald-600 font-extrabold text-[10px]">
                <span>Integrated GST (18%)</span>
                <span>{formatPrice(selectedOrder.amount * 0.18)}</span>
              </div>
              <div className="flex justify-between text-stone-900 font-sans font-extrabold text-sm border-t border-stone-150 pt-2 pb-2">
                <span>Tax Paid Grand Total</span>
                <span className="text-[#aa841e] font-mono font-black text-base">{formatPrice(selectedOrder.amount)}</span>
              </div>
            </div>

            {/* Disclaimer & Actions bottom banner */}
            <p className="text-[9.5px] text-stone-400 font-mono leading-relaxed select-none border-t border-stone-100 pt-4 text-center">
              This tax invoice is digitally signed and generated from GlowCare's headquarters in Chennai, India. No physical authentication signature is requireable under CGST/SGST bylaws.
            </p>

            <div className="mt-6 pt-4 border-t border-stone-150 flex justify-between gap-3 text-xs font-mono font-bold uppercase select-none">
              <button 
                onClick={() => window.print()}
                className="px-4 py-2.5 bg-[#2874f0] hover:bg-[#2874f0]/90 text-white rounded-xl shadow-sm cursor-pointer transition-colors flex items-center gap-1.5"
              >
                <Printer className="w-4 h-4" /> Print Document
              </button>
              <button 
                onClick={() => setShowInvoiceModal(false)}
                className="px-4 py-2.5 border border-stone-250 hover:bg-stone-50 text-stone-600 rounded-xl cursor-pointer"
              >
                Go Back
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
