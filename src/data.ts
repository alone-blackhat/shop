import { Product } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "glow-facewash",
    name: "GlowNaturally Radiant Face Wash",
    tagline: "Botanical Cleansing & Cellular Radiance",
    category: "Skincare",
    price: 18,
    originalPrice: 25,
    rating: 4.8,
    reviewsCount: 312,
    description: "Deep purifying foaming cleanser packed with organic aloe nectar, white tea extracts, and vitamin micro-beads.",
    longDescription: "Elevate your morning routine with the GlowNaturally Radiant Face Wash. Formulated specifically to remove deep impurities while shielding the skin's natural moisture barrier, it releases gentle botanical oxygen bubbles. Infused with cold-pressed rosehip seed oil and organic chamomile, this luxurious wash leaves your skin looking exceptionally bright, hydrated, and refreshed.",
    specs: [
      { label: "Active Base", value: "Organic Aloe Leaf Juice, White Tea Extract" },
      { label: "pH Level", value: "Highly balanced 5.5 pH formula" },
      { label: "Skin Compatibility", value: "Dry, Oily, Sensitive, and Combination skin" },
      { label: "Volume", value: "200ml / 6.7 fl oz" }
    ],
    features: [
      "Instantly washes away excess sebum and urban pollutants",
      "Vitamin micro-beads burst on contact to nourish skin cells",
      "No parabens, sulfates, phthalates or synthetic fragrances",
      "Leaves skin plump, radiant and perfectly clean with zero tightness"
    ],
    colorTheme: "from-[#fbcfe8] to-[#f472b6]", // soft pink
    imageColor: "#ec4899",
    modelType: "facewash",
    isBestSeller: true,
    imageUrl: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
    reviews: [
      {
        id: "rev-fw-1",
        userName: "Elena R.",
        rating: 5,
        date: "May 29, 2026",
        comment: "This face wash has completely transformed my skin texture! Inside a week, my chronic dry patches vanished, and I have a natural, dewy glow. Smells divine too."
      },
      {
        id: "rev-fw-2",
        userName: "Vijay Kumar",
        rating: 4.6,
        date: "May 18, 2026",
        comment: "Very gentle on my sensitive skin. No breakouts or tight feeling. A bottle easily lasts me about 2 months, so it is high value."
      }
    ]
  },
  {
    id: "glow-shampoo",
    name: "Herbal Essence Revitalizing Shampoo",
    tagline: "Active Rosemary & Tea Tree Scalp Therapy",
    category: "Haircare",
    price: 22,
    rating: 4.7,
    reviewsCount: 198,
    description: "Invigorating hair and scalp cleanser formulated with therapeutic rosemary oil, tea tree nectar, and keratin proteins.",
    longDescription: "Our Herbal Essence Revitalizing Shampoo delivers a stimulating herbal bath for your hair. Deeply purifying hair follicles, it stimulates root micro-circulation, promoting stronger and shinier growth. Organic neem and tea tree naturally combat flakes, while vegan liquid keratin reconstructs structural hair shafts for rich, bouncy locks.",
    specs: [
      { label: "Key Botanicals", value: "Rosemary Oil, Tea Tree Leaf, Neem Essence" },
      { label: "Hair Targets", value: "Root Strengthening, Frizz Control, Anti-Dandruff" },
      { label: "Scent Profile", value: "Invigorating herbal mint, eucalyptus, and pine" },
      { label: "Volume", value: "300ml / 10.1 fl oz" }
    ],
    features: [
      "Stimulates hair roots to decrease daily hair fall",
      "Calms itchy scalps and reduces flakes within a few washes",
      "Adds luminous shine and bouncy texture to flat hair",
      "Safe for color-treated and chemically straightened hair"
    ],
    colorTheme: "from-emerald-200 to-teal-400", // botanical green
    imageColor: "#10b981",
    modelType: "facewash",
    isBestSeller: true,
    imageUrl: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=600&q=80",
    reviews: [
      {
        id: "rev-sh-1",
        userName: "Meera Krishnan",
        rating: 5,
        date: "June 02, 2026",
        comment: "After struggling with postpartum hair fall, this shampoo has been a lifesaver. My hair feels much thicker, and the refreshing tingling sensation in the shower is incredibly relaxing!"
      }
    ]
  },
  {
    id: "glow-aloe",
    name: "Organic Aloe Vera Soothing Gel",
    tagline: "Cold-Pressed Fresh Epidermal Hydrator",
    category: "Skincare",
    price: 14,
    originalPrice: 20,
    rating: 4.9,
    reviewsCount: 412,
    description: "Pure multi-purpose soothing gel crafted from 99% organic cold-pressed aloe leaf juice for instant skin calling.",
    longDescription: "Experience the cooling touch of nature with our Organic Aloe Vera Soothing Gel. Harvested at peak maturity and immediately cold-pressed, this light, non-sticky gel delivers instantaneous subcutaneous hydration. Extremely effective in soothing sunburns, shaving irritation, or dry winter skin. It functions as an organic moisturizer, hair mask, or calming body gel.",
    specs: [
      { label: "Aloe Concentration", value: "99% Pure Certified Organic Aloe Vera" },
      { label: "Texture Type", value: "Lightweight, ultra-fast absorbing cooling gel" },
      { label: "Additives", value: "Zero artificial colors, zero synthetic alcohol" },
      { label: "Volume", value: "250ml / 8.4 fl oz" }
    ],
    features: [
      "Provides immediate cooling and relief to sun-damaged or irritated skin",
      "Soothes itching, bug bites, and post-shave dermal friction",
      "Locks in hydration without a sticky or heavy residue",
      "Can be used as an overnight facial spa mask for deep plumping"
    ],
    colorTheme: "from-green-100 to-emerald-300",
    imageColor: "#059669",
    modelType: "chronos", // jar compact representation
    imageUrl: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=600&q=80",
    reviews: [
      {
        id: "rev-al-1",
        userName: "Ananya Nair",
        rating: 5,
        date: "June 03, 2026",
        comment: "Absolute pure gold! I use this as my daily moisturizer under makeup, and it keeps my skin matte but glowing all day. The best aloe gel in India."
      }
    ]
  },
  {
    id: "glow-serum",
    name: "Pure Glow Argan Hair Serum",
    tagline: "Luminous Silk & Heat-Shield Protection",
    category: "Haircare",
    price: 26,
    rating: 4.8,
    reviewsCount: 165,
    description: "Premium nourishing serum blending luxury Moroccan Argan Oil, almond extracts, and protective liquid vitamin E.",
    longDescription: "Transform fragile, lifeless hair into high-fashion glossy silk. Our Pure Glow Argan Hair Serum wraps every single hair fiber in a microscopic weightless shield. Preventing damage from styling heat up to 230°C, it seals cuticles to banish humidity-induced frizz. Infused with almond and jojoba extracts, it adds a stunning, healthy light dissipation to hair.",
    specs: [
      { label: "Main Oil", value: "Premium Virgin Cold-Pressed Moroccan Argan Oil" },
      { label: "Heat Shield", value: "Thermo-Protection Up to 450°F / 230°C" },
      { label: "Application Style", value: "Pump dispenser dropper on damp or dry hair" },
      { label: "Volume", value: "100ml / 3.4 fl oz" }
    ],
    features: [
      "Banishes frizz and tames stubborn flyaways instantly",
      "Adds a brilliant reflective glossy shine without feeling greasy",
      "Conditions dry split-ends to prevent structural breakage",
      "Halves blow-drying time while shielding under styling tools"
    ],
    colorTheme: "from-amber-200 to-yellow-500", // warm gold
    imageColor: "#b45309",
    modelType: "scope", // luxury dropper bottle
    isBestSeller: true,
    imageUrl: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80",
    reviews: [
      {
        id: "rev-sr-1",
        userName: "Devi Shastry",
        rating: 4.9,
        date: "May 25, 2026",
        comment: "My hair goes from wild and frizzy to absolute glass parlor-finish in literally three drops! A must-have hair accessory."
      }
    ]
  },
  {
    id: "glow-cream",
    name: "Vitamin C Radiance Face Cream",
    tagline: "Squalane & Kakadu Plum Ultimate Brightening Cream",
    category: "Skincare",
    price: 34,
    originalPrice: 48,
    rating: 4.9,
    reviewsCount: 524,
    description: "Luxurious skin brightening moisturizer designed to fade hyperpigmentation, boost collagen, and unlock glowing youthfulness.",
    longDescription: "Our Vitamin C Radiance Cream is a restorative masterpiece. Combining active stabilized Vitamin C (extracted from ultra-potent Australian Kakadu plums) with vegan squalane and clinical hyaluronic acid, it targets age spots, fine lines, and uneven skin tone. This creamy velvet elixir penetrates deep dermal layers to lock in moisture, boosting cellular renewal for an eternal youthful glow.",
    specs: [
      { label: "Vit C Potency", value: "10% Stabilized Active Vitamin C" },
      { label: "Moisture Block", value: "Plant-Derived Vegan Squalane, 2% Hyaluronic Acid" },
      { label: "Target Profile", value: "Wrinkles, Dark Spots, Skin Brightness, Firmness" },
      { label: "Volume", value: "50g / 1.7 oz luxury glass jar" }
    ],
    features: [
      "Fades dark spots, sun damage, and acne markings within 14 days",
      "Triggers high natural collagen synthesis for firmer, younger-looking skin",
      "Provides rich clinical 24-hour hydration with a lightweight texture",
      "Fortified with powerful antioxidants to shield skin against urban pollution"
    ],
    colorTheme: "from-[#fed7aa] to-[#fdba74]", // soft orange/rose gold
    imageColor: "#ea580c",
    modelType: "chronos", // luxurious cream jar
    isBestSeller: true,
    isFlashSale: true,
    imageUrl: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=600&q=80",
    reviews: [
      {
        id: "rev-cr-1",
        userName: "Priyanka S.",
        rating: 5,
        date: "June 04, 2026",
        comment: "This cream is worth every single rupee! My stubborn pigmentation around the cheeks has faded so much. People keep telling me my face looks incredibly glowing."
      }
    ]
  },
  {
    id: "glow-lotion",
    name: "Shea Butter Velvet Body Lotion",
    tagline: "24-Hour Deep Lipid Hydration Shield",
    category: "Bodycare",
    price: 19,
    rating: 4.6,
    reviewsCount: 220,
    description: "Deeply moisturizing body lotion formulated with natural raw African Shea Butter, almond milk, and vitalizing Vitamin B5.",
    longDescription: "Soothe your dry skin into gorgeous velvet. The Shea Butter Velvet Body Lotion provides a highly nourishing barrier that restores dry and cracked skin. Sourced from organic raw African shea nuts, it is enriched with sweet almond milk and D-panthenol (Vitamin B5) which absorb instantaneously, locking in soft, soothing scent notes of warm vanilla and coconut cream.",
    specs: [
      { label: "Nourishing Base", value: "Organic Raw Shea Butter, Sweet Almond Milk" },
      { label: "Vitamins Added", value: "Vitamin B5 (Panthenol), Vitamin E" },
      { label: "Moisture Duration", value: "Clinically proven 24-Hour protective lock" },
      { label: "Volume", value: "400ml / 13.5 fl oz XL pump bottle" }
    ],
    features: [
      "Relieves dry, peeling, and scaly winter skin instantly",
      "Fast-absorbing formula with zero sticky or slippery feel",
      "Heals dry elbows, knees, and heels with regular daily application",
      "Leaves body with a lingering premium warm scent of sweet shea and cocoa"
    ],
    colorTheme: "from-pink-100 to-rose-200",
    imageColor: "#fda4af",
    modelType: "facewash", // sleek dispenser bottle
    imageUrl: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=600&q=80",
    reviews: [
      {
        id: "rev-lo-1",
        userName: "Sarah Henderson",
        rating: 5,
        date: "May 30, 2026",
        comment: "The scent is pure comfort! It sinks right into my skin, leaving it incredibly soft. My dry winter skin has never felt so hydrated."
      }
    ]
  },
  {
    id: "glow-soap",
    name: "Sandalwood Botanical Luxury Soap",
    tagline: "Ayurvedic Restorative Cold-Processed Soap Bar",
    category: "Personal Care",
    price: 12,
    rating: 4.8,
    reviewsCount: 88,
    description: "Handcrafted, triple-milled coconut oil and sandalwood soap bar that gently cleanses while leaving a meditative premium aroma.",
    longDescription: "An artisanal masterpiece for your bath. Every bar of Sandalwood Botanical Luxury Soap is carefully handcrafted in small batches, cold-processed over 6 weeks. Fusing pure Mysore Sandalwood extract, organic virgin coconut oil, and vitamin-rich saffron, it produces a dense, skin-pampering foam that purifies while preserving natural lipids.",
    specs: [
      { label: "Processing Style", value: "Artisanal cold-processed, triple-milled soap block" },
      { label: "Key Fragrance", value: "Pure Mysore Sandalwood oil, Saffron, Cardamom" },
      { label: "Oils Base", value: "Virgin Coconut Oil, Kokum Butter, Castor Seed Extract" },
      { label: "Weight", value: "150g / 5.3 oz solid bar" }
    ],
    features: [
      "Deeply antimicrobial sandalwood naturally fights minor skin blemishes",
      "Luxurious rich lather leaves skin beautifully supple and moist",
      "Calming Ayurvedic aroma reduces stress and soothes mental fatigue",
      "100% biodegradable, cruelty-free, and wrapped in recycled gold foil"
    ],
    colorTheme: "from-[#fed7aa] to-[#f59e0b]",
    imageColor: "#b45309",
    modelType: "audio", // round disk shape represents artisanal soap disk beautifully
    imageUrl: "https://images.unsplash.com/photo-1607006342411-12f6d52a4cf5?auto=format&fit=crop&w=600&q=80",
    reviews: [
      {
        id: "rev-sp-1",
        userName: "Rohan Diwan",
        rating: 5,
        date: "May 15, 2026",
        comment: "This is a real luxury soap. The scent smells authentic and earthy, completely different from drugstore soaps. Leaves a wonderful aroma in the entire bathroom."
      }
    ]
  },
  {
    id: "glow-conditioner",
    name: "Macadamia Silk Deep Conditioner",
    tagline: "Ultra-Rich Botanical Keratin Conditioning Mask",
    category: "Haircare",
    price: 24,
    rating: 4.7,
    reviewsCount: 142,
    description: "High-potency moisture conditioning mask containing Australian macadamia seed oils and natural oat proteins.",
    longDescription: "Rescue dehydrated, chemically damaged, or dry hair. The Macadamia Silk Deep Conditioner delivers instant reconstruction. Infused with pure cold-extracted Australian macadamia seed oil, jojoba wax, and hydrolyzed oat amino acids, it deeply conditions structural scales to restore hair elasticities and minimize frizz.",
    specs: [
      { label: "Key Hydrator", value: "Raw Macadamia Integrifolia Oil, Jojoba Liquid Wax" },
      { label: "Bond Therapy", value: "Hydrolyzed Oats Peptide, Wheat Dermal Keratin" },
      { label: "Active Lock", value: "Seals cuticles to shield moisture for up to 72 hours" },
      { label: "Volume", value: "250ml / 8.4 fl oz premium jar" }
    ],
    features: [
      "Provides rich salon-grade conditioning nourishment in just 3 minutes",
      "Increases hair elasticity, drastically reducing splits and breaks",
      "Detangles thick hair seamlessly, making combing completely painless",
      "Exquisite natural aroma of vanilla bean and toasted macadamia"
    ],
    colorTheme: "from-[#ddd6fe] to-[#c084fc]",
    imageColor: "#7c3aed",
    modelType: "chronos", // cosmetic jar representation
    imageUrl: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=600&q=80",
    reviews: [
      {
        id: "rev-cd-1",
        userName: "Krupa Patel",
        rating: 4.8,
        date: "June 01, 2026",
        comment: "Absolute magic in a jar! My hair is usually very dry and static-heavy, but this conditioner tamed it completely on the first try. It feels like silk now!"
      }
    ]
  },
  {
    id: "glow-makeup",
    name: "GlowCare Velvet Rose Eye Palette",
    tagline: "12-Shade Luminous Mineral Palette",
    category: "Beauty",
    price: 38,
    originalPrice: 45,
    rating: 4.9,
    reviewsCount: 205,
    description: "Premium high-pigment mineral makeup eye shadow palette styling standard rose golds, shimmers, and earthy velvet tones.",
    longDescription: "Achieve breathless editorial elegance. The GlowCare Velvet Rose Eye Palette contains 12 ultra-pigmented professional mineral pressed shadow pans. Ranging from exquisite soft pink matte backdrops to rich glittering gold and deep dark charcoal rose accents, each shadows blends like butter, formulated with skin-safe mica and nourishing vitamin E.",
    specs: [
      { label: "Shades Count", value: "12 high-performance luxury shades" },
      { label: "Pigmentation", value: "Infused mineral pressed powder with vitamin E" },
      { label: "Finish Types", value: "6 Velvet Mattes, 4 Shimmering Metallics, 2 Multiverse Glitters" },
      { label: "Safety Profile", value: "Hypoallergenic, talc-free, cruelty-free, vegan" }
    ],
    features: [
      "Flawless blendability with rich, immediate color release in one stroke",
      "Crease-free and smudge-proof wear lasting up to 14 active hours",
      "Includes premium dual-headed application brush made with soft vegan bristles",
      "Housed in a beautiful gold-plated case with an integrated high-definition mirror"
    ],
    colorTheme: "from-[#fcd34d] to-[#ec4899]",
    imageColor: "#db2777",
    modelType: "chronos",
    imageUrl: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80",
    reviews: [
      {
        id: "rev-mu-1",
        userName: "Tanya Joseph",
        rating: 5,
        date: "June 04, 2026",
        comment: "This palette is stunning! The shimmers look so luxurious on the eyes, and they don't crease at all even in Chennai's humid weather. Truly professional grade."
      }
    ]
  },
  {
    id: "glow-hairoil",
    name: "Botanical Hair Nourishing Oil",
    tagline: "Ayurvedic 18-Herb Restoratives & Growth Stimulator",
    category: "Haircare",
    price: 18,
    rating: 4.8,
    reviewsCount: 304,
    description: "Premium therapeutic root hair oil infused with Bhringraj, Brahmi, Gooseberry, and pure virgin coconut milk extracts.",
    longDescription: "Feed your hair scalp with the absolute peak of ancient Ayurvedic knowledge. The GlowCare Botanical Hair Oil incorporates 18 nutrient-rich herbs slow-boiled with pure coconut milk, sesame oil, and sweet almond oil extracts over 3 days. It penetrates deep scalp layers to arrest root premature aging, strengthening hair follicles, and stimulating dense growth.",
    specs: [
      { label: "Herbal Core", value: "Bhringraj, Brahmi, Amalaki (Gooseberry), Hibiscus Flower" },
      { label: "Base Carrier", value: "Organic Virgin Coconut Milk Oil, Sweet Almond Oil" },
      { label: "Scalp Benefits", value: "Combats dryness, tames hair fall, prevents splits" },
      { label: "Volume", value: "150ml / 5.1 fl oz premium bottle with tip applicator" }
    ],
    features: [
      "Dramatically reduces daily hair fall and breakage within 3 weeks",
      "Deeply conditions dry scalp skin, effectively removing dandruff flakes",
      "Rich in natural iron and carotene to maintain healthy hair density",
      "Comes with an orthodontic easy-scalp comb applicator for pleasant greaseless delivery"
    ],
    colorTheme: "from-teal-100 to-emerald-400",
    imageColor: "#047857",
    modelType: "scope", // dropper oil shape
    imageUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
    reviews: [
      {
        id: "rev-ho-1",
        userName: "Aarav Rao",
        rating: 5,
        date: "June 03, 2026",
        comment: "This hair oil is fantastic. It doesn't feel heavy or sticky like standard oils, wash-off is super easy, and my hair feels exceptionally soft after wash. Smells authentic."
      }
    ]
  }
];

export const SPECIAL_OFFERS = {
  title: "GLOWCARE LUXURY REVEAL",
  subtitle: "FLAT 30% FESTIVE DISCOUNT & BUY 2 GET 1 OFFERS",
  code: "GLOWCARE30",
  discountPercentage: 30,
  endsInMs: 36000000 // 10 Hours of initial countdown
};

export const MOCK_REVIEWS = [
  { id: "1", name: "Ananya Nair", text: "GlowCare skincare products are pure heaven! The Vitamin C Face Cream is extremely light but fades dark patches incredibly fast.", rating: 5, category: "Skincare" },
  { id: "2", name: "Sarah Henderson", text: "The Argan Hair Serum feels weightless and shields my frizz under Chennai heat. Incredible customer care too!", rating: 5, category: "Haircare" },
  { id: "3", name: "Meera Krishnan", text: "I ordered the Sandalwood Luxury Soap and Herbal Shampoo. Delivery reached Chennai within 24 hours. Phenomenal packaging!", rating: 5, category: "Personal Care" }
];
