/* ============================================================
   APORAJITA BD CRAFT | অপরাজিতা বিডি ক্রাফট
   Interactive Website Script (Bilingual EN/BN, Gallery, Reels, Lightbox)
   ============================================================ */

const WA_NUMBER = "8801714621089";
const CATALOGUE_URL = "https://drive.google.com/file/d/1aVIdpkXHQfq5tOo2RYQ9dilcog8GmdA1/view?usp=sharing";

const GALLERY_ITEMS = [
  // Editorial
  { slug: "editorial-trio-festive", cat: "editorial", landscape: false, titleEn: "Festive Heritage Trio", titleBn: "উৎসবের ঐতিহ্যবাহী শাড়ি কালেকশন", subEn: "Marigold, Ash Grey & Deep Wine", subBn: "বাসন্তী, ছাই ও গাঢ় মেরুন" },
  { slug: "editorial-trio-garden", cat: "editorial", landscape: false, titleEn: "Garden Editorial Trio", titleBn: "প্রকৃতির সান্নিধ্যে শাড়ি সিরিজ", subEn: "Handcrafted Sarees", subBn: "হাতে তৈরি শাড়ি" },
  { slug: "editorial-duo-marigold-wine", cat: "editorial", landscape: false, titleEn: "Marigold & Wine Duo", titleBn: "বাসন্তী ও ওয়াইন মেরুন জুটি", subEn: "Handloom Sarees", subBn: "তাঁতের শাড়ি" },
  { slug: "editorial-trio-studio", cat: "editorial", landscape: false, titleEn: "Studio Heritage Trio", titleBn: "স্টুডিও এডিটোরিয়াল কালেকশন", subEn: "Charcoal, Terracotta & Indigo", subBn: "চারকোল, টেরাকোটা ও নীল" },

  // Sarees
  { slug: "saree-olive-garden", cat: "sarees", landscape: false, titleEn: "Olive Botanical Print Saree", titleBn: "অলিভ বোটানিক্যাল প্রিন্ট শাড়ি", subEn: "Handcrafted Saree", subBn: "হস্তশিল্প শাড়ি" },
  { slug: "saree-olive-seated", cat: "sarees", landscape: false, titleEn: "Olive Green Saree Look", titleBn: "অলিভ সবুজ শাড়ি লুক", subEn: "Classic Drape", subBn: "ক্লাসিক ড্রেপ" },
  { slug: "saree-charcoal-portrait", cat: "sarees", landscape: false, titleEn: "Charcoal Motif Saree", titleBn: "চারকোল নকশা শাড়ি", subEn: "Evening Heritage", subBn: "সন্ধ্যার ঐতিহ্য" },
  { slug: "saree-charcoal-balcony", cat: "sarees", landscape: false, titleEn: "Charcoal Saree Full Drape", titleBn: "চারকোল শাড়ি ফুল লুক", subEn: "Soft Handloom", subBn: "নরম তাঁত" },
  { slug: "saree-slate-namaste", cat: "sarees", landscape: false, titleEn: "Slate Geometric Saree", titleBn: "স্লেট জ্যামিতিক শাড়ি", subEn: "Warm Artisan Spirit", subBn: "কারিগরের ভালোবাসা" },
  { slug: "saree-blush-balcony", cat: "sarees", landscape: false, titleEn: "Blush Rose Print Saree", titleBn: "ব্লাশ গোলাপি প্রিন্ট শাড়ি", subEn: "Everyday Elegance", subBn: "প্রতিদিনের আভিজাত্য" },
  { slug: "saree-blush-rickshaw", cat: "sarees", landscape: false, titleEn: "Blush Rose — Rickshaw Art", titleBn: "ব্লাশ গোলাপি ও রিকশা আর্ট", subEn: "Bangladesh Heritage", subBn: "বাংলার ঐতিহ্য" },
  { slug: "saree-indigo-drape", cat: "sarees", landscape: false, titleEn: "Royal Indigo Saree Drape", titleBn: "রয়্যাল ইন্ডিগো শাড়ি", subEn: "Traditional Block Motif", subBn: "ঐতিহ্যবাহী ব্লক নকশা" },
  { slug: "saree-indigo-portrait", cat: "sarees", landscape: false, titleEn: "Royal Indigo Portrait", titleBn: "রয়্যাল ইন্ডিগো পোর্ট্রেট", subEn: "Handcrafted Cotton", subBn: "হাতে বোনা সুতি" },
  { slug: "saree-terracotta-balcony", cat: "sarees", landscape: false, titleEn: "Terracotta Earth Saree", titleBn: "টেরাকোটা মাটির রঙের শাড়ি", subEn: "Natural Earth Tone", subBn: "প্রাকৃতিক মাটির রঙ" },
  { slug: "saree-terracotta-rickshaw", cat: "sarees", landscape: false, titleEn: "Terracotta — Rickshaw Art", titleBn: "টেরাকোটা ও রিকশা আর্ট", subEn: "Heritage Story", subBn: "ঐতিহ্যের গল্প" },
  { slug: "saree-charcoal-steps", cat: "sarees", landscape: false, titleEn: "Charcoal Editorial Drape", titleBn: "চারকোল এডিটোরিয়াল লুক", subEn: "Modern Silhouette", subBn: "আধুনিক উপস্থাপনা" },
  { slug: "saree-ash-garden", cat: "sarees", landscape: false, titleEn: "Ash Grey Classic Saree", titleBn: "ছাই রঙের ক্লাসিক শাড়ি", subEn: "Subtle Artisan Print", subBn: "সৌম্য কারুপ্রিন্ট" },
  { slug: "saree-marigold-portrait", cat: "sarees", landscape: false, titleEn: "Marigold Festive Saree", titleBn: "বাসন্তী হলুদ উৎসবের শাড়ি", subEn: "Radiant Handloom", subBn: "উজ্জ্বল তাঁত" },
  { slug: "saree-wine-garden", cat: "sarees", landscape: false, titleEn: "Deep Wine Maroon Saree", titleBn: "গাঢ় ওয়াইন মেরুন শাড়ি", subEn: "Signature Brand Tone", subBn: "ব্র্যান্ডের সিগনেচার রঙ" },
  { slug: "saree-wine-drape", cat: "sarees", landscape: false, titleEn: "Wine Saree Flowing Drape", titleBn: "ওয়াইন মেরুন শাড়ির ড্রেপ", subEn: "Handwoven Grace", subBn: "হাতে বোনা সৌন্দর্য" },

  // Three-Piece & Textiles
  { slug: "set-indigo-flatlay", cat: "textiles", landscape: true, titleEn: "Royal Indigo Three-Piece Set", titleBn: "রয়্যাল ইন্ডিগো থ্রি-পিস সেট", subEn: "Styled on Handwoven Shataranji", subBn: "হাতে বোনা শতরঞ্জির ওপর" },
  { slug: "set-indigo-dupatta", cat: "textiles", landscape: true, titleEn: "Indigo Dupatta & Dress Set", titleBn: "ইন্ডিগো ওড়না ও থ্রি-পিস", subEn: "Unstitched Cotton", subBn: "আনস্টিচড সুতি" },
  { slug: "set-purple-shataranji", cat: "textiles", landscape: true, titleEn: "Deep Purple Three-Piece Set", titleBn: "বেগুনি থ্রি-পিস সেট", subEn: "Hand-Printed Detail", subBn: "হ্যান্ড-প্রিন্ট নকশা" },
  { slug: "set-charcoal-dupatta", cat: "textiles", landscape: true, titleEn: "Charcoal Handloom Dupatta", titleBn: "চারকোল তাঁতের ওড়না", subEn: "Breathable Weave", subBn: "আরামদায়ক বুনন" },
  { slug: "set-blush-dupatta", cat: "textiles", landscape: true, titleEn: "Dusty Rose Dupatta Set", titleBn: "ডাস্টি রোজ ওড়না সেট", subEn: "Soft Pastel Craft", subBn: "কোমল প্যাস্টেল ক্রাফট" },
  { slug: "detail-maroon-blockprint", cat: "textiles", landscape: true, titleEn: "Maroon Block-Print Close-Up", titleBn: "মেরুন ব্লক-প্রিন্ট ক্লোজ-আপ", subEn: "Artisan Motif Detail", subBn: "সূক্ষ্ম নকশার বিবরণ" },
  { slug: "detail-rust-blockprint", cat: "textiles", landscape: true, titleEn: "Rust Brown Textile Detail", titleBn: "রাস্ট ব্রাউন কাপড়ের নকশা", subEn: "Hand-Stamped Pattern", subBn: "হাতে ছাপা প্যাটার্ন" },
  { slug: "set-tangerine-shataranji", cat: "textiles", landscape: true, titleEn: "Tangerine Three-Piece Set", titleBn: "কমলা থ্রি-পিস সেট", subEn: "Vibrant Festive Set", subBn: "উজ্জ্বল উৎসবের সেট" },
  { slug: "detail-tangerine-batik", cat: "textiles", landscape: true, titleEn: "Tangerine Motif Macro", titleBn: "কমলা বাটিক ম্যাক্রো ডিটেইল", subEn: "Handcrafted Fabric", subBn: "হস্তশিল্প কাপড়" },
  { slug: "textiles-collection-group", cat: "textiles", landscape: true, titleEn: "Curated Natural Dye Bundle", titleBn: "প্রাকৃতিক রঙের কালেকশন বান্ডেল", subEn: "Indigo, Olive & Earth Tones", subBn: "নীল, অলিভ ও মাটির রঙ" },

  // Shataranji (GI)
  { slug: "shataranji-ivory-geometric", cat: "shataranji", landscape: true, titleEn: "Ivory Geometric Shataranji", titleBn: "আইভরি জ্যামিতিক শতরঞ্জি", subEn: "Rangpur Shataranji (GI)", subBn: "রংপুর শতরঞ্জি (জিআই)" },
  { slug: "shataranji-ochre-motif", cat: "shataranji", landscape: true, titleEn: "Ochre Heritage Motif Rug", titleBn: "সোনালি ঐতিহ্যবাহী শতরঞ্জি", subEn: "Rangpur Shataranji (GI)", subBn: "রংপুর শতরঞ্জি (জিআই)" },
  { slug: "shataranji-emerald-diamond", cat: "shataranji", landscape: true, titleEn: "Emerald Diamond Shataranji", titleBn: "সবুজ ডায়মন্ড শতরঞ্জি", subEn: "Rangpur Shataranji (GI)", subBn: "রংপুর শতরঞ্জি (জিআই)" },
  { slug: "shataranji-mustard-crimson", cat: "shataranji", landscape: true, titleEn: "Mustard & Crimson Rug", titleBn: "সরিষা ও মেরুন শতরঞ্জি", subEn: "Handwoven Cotton & Yarn", subBn: "হাতে বোনা সুতি ও সুতা" },
  { slug: "shataranji-prayer-mat", cat: "shataranji", landscape: true, titleEn: "Emerald Handwoven Prayer Mat", titleBn: "সবুজ হাতে বোনা জায়নামাজ", subEn: "Eco Home Textile", subBn: "পরিবেশবান্ধব হোম টেক্সটাইল" },
  { slug: "shataranji-emerald-doormat", cat: "shataranji", landscape: true, titleEn: "Green & Rust Door Mat", titleBn: "সবুজ ও রাস্ট ডোর ম্যাট", subEn: "Upcycled Craft Texture", subBn: "পুনর্ব্যবহৃত সুতার বুনন" },

  // New additions — Sarees
  { slug: "saree-olive-garden-portrait", cat: "sarees", landscape: false, titleEn: "Olive Botanical Saree — Garden View", titleBn: "অলিভ বোটানিক্যাল শাড়ি — বাগান ভিউ", subEn: "Handcrafted Cotton", subBn: "হাতে বোনা সুতি" },
  { slug: "saree-charcoal-balcony-detail", cat: "sarees", landscape: false, titleEn: "Charcoal Saree — Balcony Study", titleBn: "চারকোল শাড়ি — বালকনি স্টাডি", subEn: "Soft Handloom Drape", subBn: "নরম তাঁতের ড্রেপ" },
  { slug: "saree-indigo-drape-study", cat: "sarees", landscape: false, titleEn: "Royal Indigo Saree — Drape Study", titleBn: "রয়্যাল ইন্ডিগো শাড়ি — ড্রেপ স্টাডি", subEn: "Traditional Block Motif", subBn: "ঐতিহ্যবাহী ব্লক নকশা" },
  { slug: "saree-terracotta-evening", cat: "sarees", landscape: false, titleEn: "Terracotta Earth Saree — Warm Portrait", titleBn: "টেরাকোটা মাটির শাড়ি — উষ্ণ পোর্ট্রেট", subEn: "Natural Earth Tone", subBn: "প্রাকৃতিক মাটির রঙ" },
  { slug: "saree-ash-garden-light", cat: "sarees", landscape: false, titleEn: "Ash Grey Saree — Garden Light", titleBn: "ছাই রঙের শাড়ি — বাগানের আলো", subEn: "Subtle Artisan Print", subBn: "সৌম্য কারুপ্রিন্ট" },
  { slug: "saree-marigold-studio", cat: "sarees", landscape: false, titleEn: "Marigold Festive Saree — Studio Pose", titleBn: "বাসন্তী উৎসবের শাড়ি — স্টুডিও পোজ", subEn: "Radiant Handloom", subBn: "উজ্জ্বল তাঁত" },
  { slug: "saree-wine-garden-detail", cat: "sarees", landscape: false, titleEn: "Deep Wine Saree — Garden Detail", titleBn: "গাঢ় ওয়াইন শাড়ি — বাগানের বিবরণ", subEn: "Signature Brand Tone", subBn: "ব্র্যান্ডের সিগনেচার রঙ" },

  // New additions — Editorial
  { slug: "editorial-studio-trio-warm", cat: "editorial", landscape: true, titleEn: "Studio Heritage Editorial — Warm Palette", titleBn: "স্টুডিও এডিটোরিয়াল — উষ্ণ রঙ", subEn: "Charcoal, Terracotta & Indigo", subBn: "চারকোল, টেরাকোটা ও নীল" },
  { slug: "editorial-garden-light", cat: "editorial", landscape: true, titleEn: "Garden Editorial — Natural Light", titleBn: "বাগান এডিটোরিয়াল — প্রাকৃতিক আলো", subEn: "Handcrafted Sarees", subBn: "হাতে তৈরি শাড়ি" },
  { slug: "editorial-festive-marigold", cat: "editorial", landscape: false, titleEn: "Festive Heritage Editorial — Marigold", titleBn: "উৎসবের এডিটোরিয়াল — বাসন্তী", subEn: "Marigold, Ash & Wine", subBn: "বাসন্তী, ছাই ও মেরুন" },
  { slug: "editorial-garden-portrait", cat: "editorial", landscape: false, titleEn: "Garden Editorial — Portrait Study", titleBn: "বাগান এডিটোরিয়াল — পোর্ট্রেট স্টাডি", subEn: "Artisan Lookbook", subBn: "কারিগর লুকবুক" },

  // New additions — Three-Piece & Textiles
  { slug: "textiles-indigo-handloom-detail", cat: "textiles", landscape: true, titleEn: "Indigo Handloom — Weave Detail", titleBn: "ইন্ডিগো তাঁত — বুননের বিবরণ", subEn: "Breathable Cotton", subBn: "আরামদায়ক সুতি" },
  { slug: "textiles-indigo-dupatta-fold", cat: "textiles", landscape: true, titleEn: "Indigo Dupatta — Folded Detail", titleBn: "ইন্ডিগো ওড়না — ভাঁজের নকশা", subEn: "Unstitched Cotton", subBn: "আনস্টিচড সুতি" },
  { slug: "textiles-blush-dupatta-detail", cat: "textiles", landscape: true, titleEn: "Dusty Rose Dupatta — Soft Fold", titleBn: "ডাস্টি রোজ ওড়না — কোমল ভাঁজ", subEn: "Hand-Printed Detail", subBn: "হ্যান্ড-প্রিন্ট নকশা" },
  { slug: "textiles-rust-blockprint-detail", cat: "textiles", landscape: true, titleEn: "Rust Block-Print — Artisan Motif", titleBn: "রাস্ট ব্লক-প্রিন্ট — কারিগরের নকশা", subEn: "Hand-Stamped Pattern", subBn: "হাতে ছাপা প্যাটার্ন" },
  { slug: "textiles-tangerine-batik-detail", cat: "textiles", landscape: true, titleEn: "Tangerine Batik — Pattern Close-Up", titleBn: "কমলা বাটিক — নকশার ক্লোজ-আপ", subEn: "Handcrafted Fabric", subBn: "হস্তশিল্প কাপড়" },
  { slug: "textiles-natural-dye-bundle", cat: "textiles", landscape: true, titleEn: "Natural Dye Textiles — Curated Detail", titleBn: "প্রাকৃতিক রঙের টেক্সটাইল — বাছাইকৃত বিবরণ", subEn: "Indigo, Olive & Earth Tones", subBn: "নীল, অলিভ ও মাটির রঙ" },

  // New additions — Shataranji (GI)
  { slug: "shataranji-ivory-woven-detail", cat: "shataranji", landscape: true, titleEn: "Ivory Geometric Shataranji — Woven Detail", titleBn: "আইভরি জ্যামিতিক শতরঞ্জি — বুননের বিবরণ", subEn: "Rangpur Shataranji (GI)", subBn: "রংপুর শতরঞ্জি (জিআই)" },
  { slug: "shataranji-ochre-motif-detail", cat: "shataranji", landscape: true, titleEn: "Ochre Heritage Shataranji — Motif Close-Up", titleBn: "সোনালি ঐতিহ্যবাহী শতরঞ্জি — নকশার ক্লোজ-আপ", subEn: "Rangpur Shataranji (GI)", subBn: "রংপুর শতরঞ্জি (জিআই)" },
  { slug: "shataranji-mustard-crimson-detail", cat: "shataranji", landscape: true, titleEn: "Mustard & Crimson Shataranji — Yarn Detail", titleBn: "সরিষা ও মেরুন শতরঞ্জি — সুতার বিবরণ", subEn: "Handwoven Cotton & Yarn", subBn: "হাতে বোনা সুতি ও সুতা" },
  { slug: "shataranji-rust-geometric", cat: "shataranji", landscape: true, titleEn: "Rust & Crimson Shataranji — Handwoven Texture", titleBn: "রাস্ট ও মেরুন শতরঞ্জি — হাতে বোনা টেক্সচার", subEn: "Rangpur Shataranji (GI)", subBn: "রংপুর শতরঞ্জি (জিআই)" },
  { slug: "shataranji-terracotta-weave", cat: "shataranji", landscape: true, titleEn: "Terracotta & Rust Shataranji — Artisan Weave", titleBn: "টেরাকোটা ও রাস্ট শতরঞ্জি — কারিগরের বুনন", subEn: "Upcycled Yarn Craft", subBn: "পুনর্ব্যবহৃত সুতার বুনন" },
];

const REELS = [
  { slug: "reel-olive-drape", titleEn: "Olive Saree Drape", titleBn: "অলিভ শাড়ির ড্রেপ", subEn: "Texture & Movement", subBn: "বুনন ও সৌন্দর্য" },
  { slug: "reel-charcoal-editorial", titleEn: "Charcoal Heritage", titleBn: "চারকোল ঐতিহ্য", subEn: "Balcony Lookbook", subBn: "লুকবুক ক্লিপ" },
  { slug: "reel-slate-portrait", titleEn: "Slate Geometric", titleBn: "স্লেট জ্যামিতিক", subEn: "Handloom Story", subBn: "তাঁতের গল্প" },
  { slug: "reel-blush-motion", titleEn: "Blush Rose Motion", titleBn: "ব্লাশ গোলাপি মোশন", subEn: "Flowing Drape", subBn: "কোমল প্রবাহ" },
  { slug: "reel-indigo-detail", titleEn: "Royal Indigo Close-Up", titleBn: "রয়্যাল ইন্ডিগো ক্লোজ-আপ", subEn: "Signature Blue", subBn: "সিগনেচার নীল" },
  { slug: "reel-olive-gold-sway", titleEn: "Olive & Gold Sway", titleBn: "অলিভ ও সোনালি প্রবাহ", subEn: "Handloom in Motion", subBn: "তাঁতের নড়াচড়া" },
  { slug: "reel-charcoal-weave", titleEn: "Charcoal Weave", titleBn: "চারকোল বুনন", subEn: "Texture Up Close", subBn: "কাছ থেকে বুননের বিবরণ" },
  { slug: "reel-blush-drape-detail", titleEn: "Blush Drape Detail", titleBn: "ব্লাশ ড্রেপের বিবরণ", subEn: "Soft Handcrafted Motion", subBn: "কোমল হস্তশিল্পের প্রবাহ" },
  { slug: "reel-slate-handloom", titleEn: "Slate Handloom Study", titleBn: "স্লেট তাঁতের স্টাডি", subEn: "Artisan Weave Story", subBn: "কারিগরের বুননের গল্প" },
];

const TRANSLATIONS = {
  en: {
    navCollections: "Collections",
    navVideos: "Videos",
    navGallery: "Gallery",
    navHeritage: "Heritage",
    navAwards: "Awards",
    navContact: "Contact",
    navWa: "WhatsApp",
    originBadge: "Handcrafted in Northern Bangladesh • GI Heritage",
    heroTitleHtml: "Crafting Heritage,<br><em>Empowering Women</em>",
    heroBnName: "অপরাজিতা বিডি ক্রাফট • Aporajita BD Craft",
    heroLead: "A handicraft project building the capacity of disadvantaged, marginalised women. Discover authentic Rangpur Shataranji (GI), handloom sarees, home textiles, and eco-friendly jute craft woven across six districts of Bangladesh.",
    btnCatalogue: "Browse e-Catalogue (PDF)",
    btnOrderWa: "Order on WhatsApp",
    statFoundedNum: "2018",
    statFounded: "Aporajita Founded",
    statWomenNum: "2,000+",
    statWomen: "Women Trained",
    statDistrictsNum: "6",
    statDistricts: "Artisan Districts",
    statGINum: "GI Tag",
    statGI: "Rangpur Shataranji",
    sealLabel: "GI Craft • Since 2018",

    colEyebrow: "Our Craft",
    colTitle: "Signature Collections",
    colSub: "Authentic handloom textiles and registered GI craft created by home-based women artisans across northern Bangladesh.",
    col1Tag: "Handloom",
    col1Title: "Block-Print & Handloom Sarees",
    col1Desc: "Breathable cotton sarees in olive, indigo, terracotta, marigold, and signature wine tones.",
    col2Tag: "GI Heritage",
    col2Title: "Rangpur Shataranji Rugs",
    col2Desc: "Centuries-old handwoven carpets, prayer mats (jaynamaz), and door mats — a registered GI product.",
    col3Tag: "Unstitched",
    col3Title: "Three-Piece Sets & Dupattas",
    col3Desc: "Matching unstitched dress sets and hand-printed dupattas crafted in rich natural and festive hues.",
    col4Tag: "Eco Craft",
    col4Title: "Jute & Upcycled Craft",
    col4Desc: "Sustainable home textiles combining jute, hogla leaf, bamboo, cane, and recycled garment-waste yarn.",
    viewInGallery: "View in gallery →",

    vidEyebrow: "In Motion",
    vidTitle: "Lookbook Video Stories",
    vidSub: "Hover or tap any clip to see the natural drape, hand-printed motifs, and artisan textures up close.",

    galEyebrow: "Photo Gallery",
    galTitle: "Crafted by Hand, Captured Real",
    galSub: "Explore 58 curated photographs from our authentic saree, textile, and Rangpur Shataranji collections. Click any photo to zoom or inquire directly.",
    filterAll: "All Photos",
    filterSarees: "Sarees",
    filterEditorial: "Editorial",
    filterTextiles: "Three-Piece & Textiles",
    filterShataranji: "Shataranji (GI)",
    showAll: "Show all {n} photos",
    showFeatured: "Show featured photos only",
    catBannerTitle: "Want to see complete specifications & more designs?",
    catBannerDesc: "Open our full PDF e-catalogue on Google Drive for product codes, designs, and lookbook pages, or message us directly on WhatsApp.",
    btnOpenPdf: "Open Full e-Catalogue (PDF)",
    btnFbPage: "Follow on Facebook",

    ordEyebrow: "Simple Ordering",
    ordTitle: "How to Order",
    ordSub: "Retail, wholesale, corporate gifts, custom branding, and private-label inquiries are all welcome.",
    ord1t: "Choose from gallery or e-catalogue",
    ord1d: "Browse our curated photos or open the PDF e-catalogue to note the products, designs, or colours you love.",
    ord2t: "Message us on WhatsApp",
    ord2d: "Send the product names, quantity, and delivery location to +880 1714-621089 — or tap the inquiry button inside any photo.",
    ord3t: "Confirm price & timeline",
    ord3d: "We reply promptly with availability, pricing, payment details, and delivery timeline. Custom branding & private-label orders welcome.",

    herEyebrow: "Our Heritage & Impact",
    herTitle: "Rangpur Shataranji & Grassroots Livelihoods",
    her1: "<strong>Rangpur Shataranji</strong> is a centuries-old hand-woven carpet tradition of northern Bangladesh. Historical accounts connect the craft with Mughal-era royal courts. Its weaving centre grew around Pirpur, later known as Nisbetganj, near Rangpur, where British-era patronage helped improve production and expand trade.",
    her2: "It is woven on handlooms from cotton, jute, wool, and upcycled garment-waste yarn, passing techniques from one generation to the next. <strong>Rangpur Shataranji is a registered Geographical Indication (GI) product of Bangladesh.</strong>",
    herP1Title: "Inclusive Artisan Network",
    herP1Desc: "Empowering marginalised rural women and indigenous communities (Santal, Garo, Rajbanshi, Oraon, Harijan, Bashmali & persons with disabilities) across Thakurgaon, Nilphamari, Dinajpur, Panchagarh, Tangail, and Dhaka.",
    herP2Title: "Home-Based Production",
    herP2Desc: "Handlooms and raw materials are supplied directly to artisans' homes so they earn sustainable income alongside family life.",
    herP3Title: "Eco-Friendly Craft",
    herP3Desc: "Combining natural fibres (jute, hogla leaf, bamboo, cane, water hyacinth) with recycled garment-waste yarn.",

    awEyebrow: "Recognition & Compliance",
    awTitle: "Awards & Official Registrations",
    awSub: "Verified national and international recognitions alongside full government compliance.",
    aw1t: "Iconic Women Award 2026 – Social Impact",
    aw1d: "Ratna Das was honoured at the 3rd International Women Parliament in Dhaka on 30 October 2026.",
    aw2t: "District-level Best Joyeeta Recognition",
    aw2d: "Economically Successful Woman – Department of Women Affairs and District Administration, Thakurgaon, 9 December 2023.",
    aw3t: "Inclusive Growth: Gender Lens Investing",
    aw3d: "Training certificate issued by Truvalu Enterprises Limited on 8 July 2025.",
    aw4t: "Tax Compliance (NBR)",
    aw4d: "NBR tax certificate issued 5 February 2024; 2025–2026 tax return submitted.",
    regTitle: "Official Government Registrations",
    reg1l: "BSCIC Cottage Industry (Aporajita BD Craft Creation)",
    reg1v: "30 Jan 2025",
    reg2l: "BSCIC Registration",
    reg3l: "Dept. of Women Affairs",
    reg4l: "Joyeeta Foundation",
    reg5l: "Dept. of Youth Development",

    parEyebrow: "B2B & Institutional",
    parTitle: "Institutional & Sourcing Partnerships",
    parSub: "We welcome responsible partnerships that expand sustainable livelihoods, strengthen market access, and bring authentic Bangladeshi craft to wider audiences.",
    parBox1: "Who We Partner With",
    parLi1: "International buyers and sourcing teams",
    parLi2: "Retailers, distributors, and private-label partners",
    parLi3: "Development organisations and social-impact partners",
    parLi4: "Corporate gifting and custom-order clients",
    parBox2: "Market Presence & Track Record",
    parLi5: "Regular exhibitor at <strong>Dhaka International Trade Fair (DITF), Purbachal</strong>, EPB Handicraft Fairs, and national SME expos.",
    parLi6: "Executed skill-development and capacity-building projects with <strong>Joyeeta Foundation</strong>, <strong>SME Foundation</strong>, <strong>Social Development Foundation (SDF)</strong>, and <strong>BARI</strong>.",
    parLi7: "Ongoing engagement with government and industry bodies for compliance, quality assurance, and export readiness.",

    conEyebrow: "Direct Connect",
    conTitle: "Contact & Showroom Location",
    conSub: "Visit our Dhaka showroom, connect on WhatsApp for orders, or reach our founder directly for institutional partnerships.",
    founderName: "Ratna Das (Ratna Sinha)",
    founderRole: "Founder & Proprietor • Aporajita BD Craft",
    salesLine: "Sales & Order WhatsApp",
    founderLine: "Founder & Institutional Line",
    emailLabel: "Official Email",
    dhakaLabel: "Office & Showroom",
    dhakaAddr: "Airport Road Super Market, Monipuripara, Farmgate, Tejgaon, Dhaka 1215",
    hqLabel: "Production Hub",
    hqAddr: "Shantinagar, Sadar, Thakurgaon",
    btnCopy: "Copy",
    btnChat: "Chat",
    btnCall: "Call",
    btnMail: "Mail",
    btnMap: "Open Map",
    footerAbout: "Crafting Heritage, Empowering Women. Authentic Rangpur Shataranji (GI), handloom textiles, and eco-friendly craft from Northern Bangladesh.",
    footerExplore: "Explore",
    footerConnect: "Connect",
    footerLine: "Retail • Wholesale • Corporate Gifts • Custom Branding • Private Label",
    footerCopy: "© 2026 Aporajita BD Craft (অপরাজিতা বিডি ক্রাফট). All rights reserved.",
    lbInquire: "Inquire on WhatsApp",
    toastSales: "Sales number copied!",
    toastFounder: "Founder number copied!",
    toastEmail: "Email copied!",
    waDefaultMsg: "Hello Aporajita BD Craft! I would like to inquire about your products and catalogue.",
    waItemMsg: "Hello Aporajita BD Craft! I'm interested in: ",
    shareBtn: "Share",
  },
  bn: {
    navCollections: "কালেকশন",
    navVideos: "ভিডিও",
    navGallery: "গ্যালারি",
    navHeritage: "ঐতিহ্য",
    navAwards: "সম্মাননা",
    navContact: "যোগাযোগ",
    navWa: "হোয়াটসঅ্যাপ",
    originBadge: "উত্তরবঙ্গের ঐতিহ্যবাহী হস্তশিল্প • জিআই পণ্য",
    heroTitleHtml: "ঐতিহ্যের বুনন,<br><em>নারীর ক্ষমতায়ন</em>",
    heroBnName: "Aporajita BD Craft • অপরাজিতা বিডি ক্রাফট",
    heroLead: "সুবিধাবঞ্চিত প্রান্তিক নারীদের সক্ষমতা বিনির্মাণে একটি হস্তশিল্প প্রকল্প। বাংলাদেশের ৬টি জেলায় গ্রামীণ নারী কারিগরদের হাতে তৈরি রংপুর শতরঞ্জি (জিআই), তাঁতের শাড়ি, হোম টেক্সটাইল ও পরিবেশবান্ধব পাটশিল্প।",
    btnCatalogue: "ই-ক্যাটালগ দেখুন (PDF)",
    btnOrderWa: "হোয়াটসঅ্যাপে অর্ডার",
    statFoundedNum: "২০১৮",
    statFounded: "প্রতিষ্ঠাকাল",
    statWomenNum: "২,০০০+",
    statWomen: "প্রশিক্ষিত নারী",
    statDistrictsNum: "৬",
    statDistricts: "কারিগর জেলা",
    statGINum: "জিআই ট্যাগ",
    statGI: "রংপুর শতরঞ্জি",
    sealLabel: "জিআই শিল্প • ২০১৮ থেকে",

    colEyebrow: "আমাদের কারুশিল্প",
    colTitle: "জনপ্রিয় কালেকশন",
    colSub: "উত্তরবঙ্গের তৃণমূল নারী কারিগরদের হাতে তৈরি খাঁটি তাঁতশিল্প ও নিবন্ধিত জিআই পণ্য।",
    col1Tag: "তাঁতশিল্প",
    col1Title: "ব্লক-প্রিন্ট ও তাঁতের শাড়ি",
    col1Desc: "অলিভ, নীল, টেরাকোটা, বাসন্তী ও সিগনেচার ওয়াইন রঙের আরামদায়ক সুতি শাড়ি।",
    col2Tag: "জিআই ঐতিহ্য",
    col2Title: "রংপুর শতরঞ্জি",
    col2Desc: "শত বছরের পুরোনো হাতে বোনা কার্পেট, জায়নামাজ ও ডোর ম্যাট — নিবন্ধিত জিআই পণ্য।",
    col3Tag: "আনস্টিচড",
    col3Title: "থ্রি-পিস সেট ও ওড়না",
    col3Desc: "সমৃদ্ধ প্রাকৃতিক ও উৎসবের রঙে তৈরি ম্যাচিং আনস্টিচড থ্রি-পিস ও হ্যান্ড-প্রিন্ট ওড়না।",
    col4Tag: "ইকো ক্রাফট",
    col4Title: "পাট ও পরিবেশবান্ধব শিল্প",
    col4Desc: "পাট, হোগলা পাতা, বাঁশ, বেত ও পুনর্ব্যবহৃত গার্মেন্টস সুতার টেকসই হোম টেক্সটাইল।",
    viewInGallery: "গ্যালারিতে দেখুন →",

    vidEyebrow: "চলচ্চিত্র",
    vidTitle: "লুকবুক ভিডিও স্টোরি",
    vidSub: "শাড়ির স্বাভাবিক ড্রেপ, হ্যান্ড-প্রিন্ট নকশা ও কারুশিল্পের সূক্ষ্ম বিবরণ দেখতে ক্লিপে ক্লিক করুন।",

    galEyebrow: "ফটো গ্যালারি",
    galTitle: "হাতে তৈরি, বাস্তব ছবি",
    galSub: "আমাদের শাড়ি, থ্রি-পিস ও রংপুর শতরঞ্জি কালেকশনের বাছাইকৃত ৫৮টি ছবি। বড় করে দেখতে বা সরাসরি জিজ্ঞাসা করতে ছবিতে ক্লিক করুন।",
    filterAll: "সব ছবি",
    filterSarees: "শাড়ি",
    filterEditorial: "এডিটোরিয়াল",
    filterTextiles: "থ্রি-পিস ও টেক্সটাইল",
    filterShataranji: "শতরঞ্জি (জিআই)",
    showAll: "সব {n}টি ছবি দেখুন",
    showFeatured: "শুধু বাছাইকৃত ছবি দেখুন",
    catBannerTitle: "সম্পূর্ণ বিবরণ ও আরও ডিজাইন দেখতে চান?",
    catBannerDesc: "সব পণ্যের কোড, ডিজাইন ও লুকবুক দেখতে গুগল ড্রাইভে আমাদের সম্পূর্ণ PDF ই-ক্যাটালগ খুলুন অথবা সরাসরি হোয়াটসঅ্যাপে যোগাযোগ করুন।",
    btnOpenPdf: "সম্পূর্ণ ই-ক্যাটালগ (PDF)",
    btnFbPage: "ফেসবুক পেজ দেখুন",

    ordEyebrow: "সহজ অর্ডার",
    ordTitle: "অর্ডার করবেন যেভাবে",
    ordSub: "খুচরা, পাইকারি, কর্পোরেট গিফট, কাস্টম ব্র্যান্ডিং ও প্রাইভেট লেবেল অর্ডার গ্রহণ করা হয়।",
    ord1t: "গ্যালারি বা ই-ক্যাটালগ থেকে বেছে নিন",
    ord1d: "আমাদের ছবিগুলো বা PDF ই-ক্যাটালগ দেখে পছন্দের পণ্য, ডিজাইন বা রঙ বেছে নিন।",
    ord2t: "হোয়াটসঅ্যাপে মেসেজ করুন",
    ord2d: "পণ্যের নাম, পরিমাণ ও ডেলিভারির ঠিকানা +880 1714-621089 নম্বরে পাঠান — অথবা যেকোনো ছবির ভেতর থেকে সরাসরি মেসেজ করুন।",
    ord3t: "দাম ও সময়সীমা নিশ্চিত করুন",
    ord3d: "আমরা দাম, প্রাপ্যতা, পেমেন্ট ও ডেলিভারির সময় জানিয়ে দেব। কাস্টম ব্র্যান্ডিং ও প্রাইভেট লেবেলের অনুরোধও স্বাগত।",

    herEyebrow: "ঐতিহ্য ও প্রভাব",
    herTitle: "রংপুর শতরঞ্জি ও তৃণমূল নারীদের সাফল্য",
    her1: "<strong>রংপুর শতরঞ্জি</strong> উত্তরবঙ্গের শত শত বছরের পুরোনো হাতে বোনা কার্পেট ঐতিহ্য। ঐতিহাসিক বিবরণে এই শিল্পের সঙ্গে মুঘল আমলের রাজদরবারের সংযোগ পাওয়া যায়। এর বয়নকেন্দ্র গড়ে ওঠে রংপুরের কাছে পীরপুর (পরে নিসবেতগঞ্জ নামে পরিচিত) এলাকাকে ঘিরে।",
    her2: "তাঁতে সুতি, পাট, উল ও পুনর্ব্যবহৃত গার্মেন্টস বর্জ্যের সুতা দিয়ে এটি বোনা হয়, আর কৌশলগুলো প্রজন্ম থেকে প্রজন্মে হস্তান্তরিত হয়। <strong>রংপুর শতরঞ্জি বাংলাদেশের নিবন্ধিত ভৌগোলিক নির্দেশক (জিআই) পণ্য।</strong>",
    herP1Title: "অন্তর্ভুক্তিমূলক কারিগর নেটওয়ার্ক",
    herP1Desc: "ঠাকুরগাঁও, নীলফামারী, দিনাজপুর, পঞ্চগড়, টাঙ্গাইল ও ঢাকায় প্রান্তিক গ্রামীণ নারী ও আদিবাসী সম্প্রদায়ের (সাঁওতাল, গারো, রাজবংশী, ওরাওঁ, হরিজন, বাঁশফোড় ও প্রতিবন্ধী ব্যক্তি) ক্ষমতায়ন।",
    herP2Title: "বাড়িতে বসে উৎপাদন",
    herP2Desc: "কারিগরদের বাড়িতেই তাঁত ও কাঁচামাল পৌঁছে দেওয়া হয়, যাতে তারা পরিবারের পাশাপাশি টেকসই আয় করতে পারেন।",
    herP3Title: "পরিবেশবান্ধব শিল্প",
    herP3Desc: "প্রাকৃতিক তন্তু (পাট, হোগলা পাতা, বাঁশ, বেত, কচুরিপানা) ও পুনর্ব্যবহৃত গার্মেন্টস সুতার সমন্বয়।",

    awEyebrow: "স্বীকৃতি ও কমপ্লায়েন্স",
    awTitle: "পুরস্কার ও সরকারি নিবন্ধনসমূহ",
    awSub: "জাতীয় ও আন্তর্জাতিক স্বীকৃতি এবং পূর্ণাঙ্গ সরকারি নিবন্ধন।",
    aw1t: "আইকনিক উইমেন অ্যাওয়ার্ড ২০২৬ – সোশ্যাল ইমপ্যাক্ট",
    aw1d: "ঢাকায় ৩য় আন্তর্জাতিক নারী পার্লামেন্টে ৩০ অক্টোবর ২০২৬ তারিখে রত্না দাস সম্মাননা লাভ করেন।",
    aw2t: "জেলা পর্যায়ে শ্রেষ্ঠ জয়িতা সম্মাননা",
    aw2d: "অর্থনৈতিকভাবে সফল নারী – মহিলা বিষয়ক অধিদপ্তর ও জেলা প্রশাসন, ঠাকুরগাঁও, ৯ ডিসেম্বর ২০২৩।",
    aw3t: "ইনক্লুসিভ গ্রোথ: জেন্ডার লেন্স ইনভেস্টিং",
    aw3d: "ট্রুভ্যালু এন্টারপ্রাইজেস লিমিটেড প্রদত্ত প্রশিক্ষণ সনদ, ৮ জুলাই ২০২৫।",
    aw4t: "ট্যাক্স কমপ্লায়েন্স (এনবিআর)",
    aw4d: "এনবিআর ট্যাক্স সনদ, ৫ ফেব্রুয়ারি ২০২৪; ২০২৫–২০২৬ করবর্ষের রিটার্ন দাখিল সম্পন্ন।",
    regTitle: "সরকারি নিবন্ধনসমূহ",
    reg1l: "বিসিক কুটির শিল্প (অপরাজিতা বিডি ক্রাফট ক্রিয়েশন)",
    reg1v: "৩০ জানুয়ারি ২০২৫",
    reg2l: "বিসিক নিবন্ধন",
    reg3l: "মহিলা বিষয়ক অধিদপ্তর",
    reg4l: "জয়িতা ফাউন্ডেশন",
    reg5l: "যুব উন্নয়ন অধিদপ্তর",

    parEyebrow: "বিটুবি ও প্রাতিষ্ঠানিক",
    parTitle: "প্রাতিষ্ঠানিক ও সোর্সিং পার্টনারশিপ",
    parSub: "টেকসই জীবিকা সম্প্রসারণ, বাজারে প্রবেশাধিকার জোরদার এবং খাঁটি বাংলাদেশি কারুশিল্পকে আরও বিস্তৃত দর্শকের কাছে পৌঁছে দিতে আমরা দায়িত্বশীল অংশীদারিত্বকে স্বাগত জানাই।",
    parBox1: "যাদের সঙ্গে আমরা কাজ করি",
    parLi1: "আন্তর্জাতিক ক্রেতা ও সোর্সিং টিম",
    parLi2: "খুচরা বিক্রেতা, পরিবেশক ও প্রাইভেট লেবেল পার্টনার",
    parLi3: "উন্নয়ন সংস্থা ও সামাজিক প্রভাব সৃষ্টিকারী অংশীদার",
    parLi4: "কর্পোরেট গিফট ও কাস্টম অর্ডারের গ্রাহক",
    parBox2: "বাজারে উপস্থিতি ও প্রাতিষ্ঠানিক অভিজ্ঞতা",
    parLi5: "<strong>ঢাকা আন্তর্জাতিক বাণিজ্য মেলা (ডিআইটিএফ), পূর্বাচল</strong>, ইপিবি হস্তশিল্প মেলা ও জাতীয় এসএমই মেলায় নিয়মিত অংশগ্রহণকারী।",
    parLi6: "<strong>জয়িতা ফাউন্ডেশন</strong>, <strong>এসএমই ফাউন্ডেশন</strong>, <strong>সোশ্যাল ডেভেলপমেন্ট ফাউন্ডেশন (এসডিএফ)</strong> ও <strong>বারি</strong>-র সঙ্গে দক্ষতা উন্নয়ন ও সক্ষমতা বৃদ্ধি প্রকল্প বাস্তবায়ন।",
    parLi7: "কমপ্লায়েন্স, মান নিশ্চিতকরণ ও রপ্তানি প্রস্তুতির জন্য সরকারি ও শিল্প সংস্থাগুলোর সঙ্গে নিয়মিত যোগাযোগ।",

    conEyebrow: "সরাসরি যোগাযোগ",
    conTitle: "যোগাযোগ ও শোরুম ঠিকানা",
    conSub: "আমাদের ঢাকা শোরুমে আসুন, অর্ডারের জন্য হোয়াটসঅ্যাপে যোগাযোগ করুন অথবা প্রাতিষ্ঠানিক পার্টনারশিপের জন্য প্রতিষ্ঠাতার সঙ্গে কথা বলুন।",
    founderName: "রত্না দাস (রত্না সিনহা)",
    founderRole: "প্রতিষ্ঠাতা ও স্বত্বাধিকারী • অপরাজিতা বিডি ক্রাফট",
    salesLine: "বিক্রয় ও অর্ডার হোয়াটসঅ্যাপ",
    founderLine: "প্রতিষ্ঠাতা ও প্রাতিষ্ঠানিক নম্বর",
    emailLabel: "অফিসিয়াল ইমেইল",
    dhakaLabel: "অফিস ও শোরুম",
    dhakaAddr: "এয়ারপোর্ট রোড সুপার মার্কেট, মনিপুরীপাড়া, ফার্মগেট, তেজগাঁও, ঢাকা ১২১৫",
    hqLabel: "উৎপাদন কেন্দ্র",
    hqAddr: "শান্তিনগর, সদর, ঠাকুরগাঁও",
    btnCopy: "কপি",
    btnChat: "চ্যাট",
    btnCall: "কল",
    btnMail: "মেইল",
    btnMap: "ম্যাপ দেখুন",
    footerAbout: "ঐতিহ্যের বুনন, নারীর ক্ষমতায়ন। উত্তরবঙ্গের খাঁটি রংপুর শতরঞ্জি (জিআই), তাঁতের শাড়ি ও পরিবেশবান্ধব হস্তশিল্প।",
    footerExplore: "দেখুন",
    footerConnect: "যোগাযোগ",
    footerLine: "খুচরা • পাইকারি • কর্পোরেট গিফট • কাস্টম ব্র্যান্ডিং • প্রাইভেট লেবেল",
    footerCopy: "© ২০২৬ অপরাজিতা বিডি ক্রাফট (Aporajita BD Craft)। সর্বস্বত্ব সংরক্ষিত।",
    lbInquire: "হোয়াটসঅ্যাপে জানুন",
    toastSales: "বিক্রয়ের নম্বর কপি হয়েছে!",
    toastFounder: "প্রতিষ্ঠাতার নম্বর কপি হয়েছে!",
    toastEmail: "ইমেইল কপি হয়েছে!",
    waDefaultMsg: "হ্যালো অপরাজিতা বিডি ক্রাফট! আমি আপনাদের পণ্য ও ক্যাটালগ সম্পর্কে জানতে চাই।",
    waItemMsg: "হ্যালো অপরাজিতা বিডি ক্রাফট! আমি এই পণ্যটি সম্পর্কে জানতে চাই: ",
    shareBtn: "শেয়ার",
  }
};

const FEATURED_LIMIT = 10;
const FEATURED_SLUGS = [
  "saree-olive-garden",
  "saree-charcoal-portrait",
  "saree-blush-rickshaw",
  "saree-indigo-drape",
  "editorial-trio-studio",
  "editorial-trio-festive",
  "set-indigo-flatlay",
  "textiles-rust-blockprint-detail",
  "shataranji-ivory-geometric",
  "shataranji-emerald-diamond",
];
const FEATURED_ITEMS = FEATURED_SLUGS
  .map((slug) => GALLERY_ITEMS.find((item) => item.slug === slug))
  .filter(Boolean);

let currentLang = "en";
let currentFilter = "all";
let showAllPhotos = false;
let visibleItems = [...GALLERY_ITEMS];
let lightboxIndex = 0;
let lightboxMode = "image"; // "image" | "video"

function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || key;
}

function waUrl(message) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message || t("waDefaultMsg"))}`;
}

function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.body.classList.toggle("bn-font", currentLang === "bn");

  const langBtn = document.getElementById("langBtn");
  if (langBtn) langBtn.textContent = currentLang === "en" ? "বাংলা" : "English";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (TRANSLATIONS[currentLang][key] !== undefined) el.textContent = TRANSLATIONS[currentLang][key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (TRANSLATIONS[currentLang][key] !== undefined) el.innerHTML = TRANSLATIONS[currentLang][key];
  });

  document.querySelectorAll("[data-wa-link]").forEach((el) => {
    el.href = waUrl(t("waDefaultMsg"));
  });

  renderReels();
  renderGallery();
}

function toggleLanguage() {
  currentLang = currentLang === "en" ? "bn" : "en";
  try { localStorage.setItem("aporajita_lang", currentLang); } catch (e) {}
  applyLanguage();
}

function renderReels() {
  const grid = document.getElementById("reelsGrid");
  if (!grid) return;
  grid.innerHTML = REELS.map((r, i) => `
    <button class="reel-card" type="button" data-reel-idx="${i}" aria-label="${currentLang === "bn" ? r.titleBn : r.titleEn}">
      <video muted loop playsinline preload="none" poster="assets/video/${r.slug}-poster.webp" data-src="assets/video/${r.slug}.mp4"></video>
      <div class="reel-overlay">
        <span class="reel-play" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </span>
        <div class="reel-caption">
          <strong>${currentLang === "bn" ? r.titleBn : r.titleEn}</strong>
          <span>${currentLang === "bn" ? r.subBn : r.subEn}</span>
        </div>
      </div>
    </button>
  `).join("");

  grid.querySelectorAll(".reel-card").forEach((card) => {
    const vid = card.querySelector("video");
    card.addEventListener("mouseenter", () => {
      if (!vid.src && vid.dataset.src) vid.src = vid.dataset.src;
      vid.play().catch(() => {});
    });
    card.addEventListener("mouseleave", () => {
      vid.pause();
    });
    card.addEventListener("click", () => {
      openVideoLightbox(Number(card.dataset.reelIdx));
    });
  });
}

function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;
  const filtered = currentFilter === "all"
    ? [...GALLERY_ITEMS]
    : GALLERY_ITEMS.filter((item) => item.cat === currentFilter);

  // Keep the default "All Photos" view light; category filters show all their photos.
  const isTruncated = currentFilter === "all" && !showAllPhotos && filtered.length > FEATURED_LIMIT;
  visibleItems = isTruncated ? FEATURED_ITEMS : filtered;

  grid.innerHTML = visibleItems.map((item, idx) => `
    <button class="gallery-item ${item.landscape ? "landscape" : ""}" type="button" data-idx="${idx}" aria-label="${currentLang === "bn" ? item.titleBn : item.titleEn}">
      <img src="assets/img/thumbs/${item.slug}.webp" alt="${currentLang === "bn" ? item.titleBn : item.titleEn}" loading="lazy" />
      <div class="gallery-cap">
        <strong>${currentLang === "bn" ? item.titleBn : item.titleEn}</strong>
        <span>${currentLang === "bn" ? item.subBn : item.subEn}</span>
      </div>
    </button>
  `).join("");

  grid.querySelectorAll(".gallery-item").forEach((btn) => {
    btn.addEventListener("click", () => openImageLightbox(Number(btn.dataset.idx)));
  });

  const more = document.querySelector(".gallery-more");
  const toggle = document.getElementById("showAllBtn");
  if (more && toggle) {
    const showToggle = currentFilter === "all" && filtered.length > FEATURED_LIMIT;
    more.hidden = !showToggle;
    toggle.setAttribute("aria-expanded", String(showAllPhotos));
    const key = showAllPhotos ? "showFeatured" : "showAll";
    toggle.textContent = t(key).replace("{n}", currentLang === "bn"
      ? String(filtered.length).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)])
      : String(filtered.length));
  }
}

function setFilter(cat, scrollToGallery = false) {
  if (cat !== currentFilter) showAllPhotos = false;
  currentFilter = cat;
  document.querySelectorAll(".filter-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.filter === cat);
  });
  renderGallery();
  if (scrollToGallery) {
    document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
  }
}

/* Lightbox */
function openImageLightbox(idx) {
  lightboxMode = "image";
  lightboxIndex = idx;
  const lb = document.getElementById("lightbox");
  const img = document.getElementById("lbImg");
  const vid = document.getElementById("lbVideo");
  vid.pause();
  vid.style.display = "none";
  img.style.display = "block";
  document.querySelectorAll(".lb-nav").forEach((b) => (b.style.display = "flex"));
  updateImageLightbox();
  lb.classList.add("open");
  document.body.classList.add("modal-open");
}

function updateImageLightbox() {
  const item = visibleItems[lightboxIndex];
  if (!item) return;
  const title = currentLang === "bn" ? item.titleBn : item.titleEn;
  const sub = currentLang === "bn" ? item.subBn : item.subEn;
  const img = document.getElementById("lbImg");
  img.src = `assets/img/${item.slug}.webp`;
  img.alt = title;
  document.getElementById("lbTitle").textContent = title;
  document.getElementById("lbSub").textContent = `${sub}  •  ${lightboxIndex + 1} / ${visibleItems.length}`;
  document.getElementById("lbWaBtn").href = waUrl(t("waItemMsg") + title);
}

function openVideoLightbox(idx) {
  lightboxMode = "video";
  lightboxIndex = idx;
  const reel = REELS[idx];
  const lb = document.getElementById("lightbox");
  const img = document.getElementById("lbImg");
  const vid = document.getElementById("lbVideo");
  img.style.display = "none";
  vid.style.display = "block";
  document.querySelectorAll(".lb-nav").forEach((b) => (b.style.display = "none"));
  vid.poster = `assets/video/${reel.slug}-poster.webp`;
  vid.src = `assets/video/${reel.slug}.mp4`;
  vid.play().catch(() => {});
  const title = currentLang === "bn" ? reel.titleBn : reel.titleEn;
  document.getElementById("lbTitle").textContent = title;
  document.getElementById("lbSub").textContent = currentLang === "bn" ? reel.subBn : reel.subEn;
  document.getElementById("lbWaBtn").href = waUrl(t("waItemMsg") + title);
  lb.classList.add("open");
  document.body.classList.add("modal-open");
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  const vid = document.getElementById("lbVideo");
  vid.pause();
  vid.removeAttribute("src");
  vid.load();
  lb.classList.remove("open");
  document.body.classList.remove("modal-open");
}

function stepLightbox(dir) {
  if (lightboxMode !== "image") return;
  lightboxIndex = (lightboxIndex + dir + visibleItems.length) % visibleItems.length;
  updateImageLightbox();
}

/* Copy & Toast */
let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function copyText(text, toastKey) {
  const done = () => showToast(t(toastKey));
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(done).catch(() => showToast(text));
  } else {
    showToast(text);
  }
}

/* Init */
document.addEventListener("DOMContentLoaded", () => {
  try {
    const saved = localStorage.getItem("aporajita_lang");
    if (saved === "en" || saved === "bn") {
      currentLang = saved;
    } else if ((navigator.language || "en").toLowerCase().startsWith("bn")) {
      currentLang = "bn";
    }
  } catch (e) {}

  document.getElementById("langBtn")?.addEventListener("click", toggleLanguage);

  // Filter buttons
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => setFilter(btn.dataset.filter));
  });

  document.getElementById("showAllBtn")?.addEventListener("click", () => {
    showAllPhotos = !showAllPhotos;
    renderGallery();
  });

  // Collection cards jump to filtered gallery
  document.querySelectorAll("[data-goto-filter]").forEach((card) => {
    card.addEventListener("click", () => setFilter(card.dataset.gotoFilter, true));
  });

  // Lightbox controls
  document.getElementById("lbClose")?.addEventListener("click", closeLightbox);
  document.getElementById("lbPrev")?.addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lbNext")?.addEventListener("click", () => stepLightbox(1));
  document.getElementById("lightbox")?.addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!document.getElementById("lightbox")?.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  // Header scroll shadow
  const header = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    header?.classList.toggle("scrolled", window.scrollY > 12);
  }, { passive: true });

  // Mobile menu drawer
  const menuBtn = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");
  menuBtn?.addEventListener("click", () => {
    const open = drawer.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  drawer?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      drawer.classList.remove("open");
      menuBtn?.setAttribute("aria-expanded", "false");
    });
  });

  applyLanguage();
});
