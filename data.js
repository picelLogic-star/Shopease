const TARGETED_CATEGORIES = [
  "All Products",
  "Girls Summer Collection",
  "Boys Summer Collection",
  "Electronics",
  "Timepieces",
  "Shoes",
  "Bags",
  "Furniture",
  "Skincare",
  "Fragrances",
  "Home Appliances",
  "Eyewear",
  "Fitness Gear"
];

const SHOP_CATALOG = [
  // Girls Summer Collection (Pakistani Shalwar Kameez, Lawn Suits & Frocks)
  { id: 101, name: "3-Piece Embroidered Lawn Shalwar Kameez with Dupatta", price: 6850, oldPrice: 8200, deal: true, rating: "4.9 (142)", category: "Girls Summer Collection", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80" },
  { id: 102, name: "Printed Cambric Long Frock & Chiffon Dupatta", price: 5400, oldPrice: 6500, deal: true, rating: "4.8 (98)", category: "Girls Summer Collection", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80" },
  { id: 103, name: "Chikankari White Cotton Kameez & Trouser Set", price: 4600, rating: "4.7 (76)", category: "Girls Summer Collection", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80" },
  { id: 104, name: "Festive Floral Summer Frock with Dupatta", price: 7900, oldPrice: 9200, deal: true, rating: "4.9 (115)", category: "Girls Summer Collection", image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=600&q=80" },
  { id: 105, name: "Digital Print Lawn Shirt & Dyed Shalwar", price: 4200, rating: "4.6 (64)", category: "Girls Summer Collection", image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80" },
  { id: 106, name: "Pastel Schiffli Lace 2-Piece Summer Suit", price: 5200, oldPrice: 6000, deal: true, rating: "4.8 (104)", category: "Girls Summer Collection", image: "https://images.unsplash.com/photo-1551854838-212c50b4c184?auto=format&fit=crop&w=600&q=80" },

  // Boys Summer Collection
  { id: 201, name: "Cuban Collar Breathable Linen Shirt", price: 4200, rating: "4.7 (54)", category: "Boys Summer Collection", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80" },
  { id: 202, name: "Tailored Summer Cotton Chino", price: 3800, rating: "4.6 (41)", category: "Boys Summer Collection", image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80" },
  { id: 203, name: "Casual Seersucker Button-Down", price: 4500, rating: "4.8 (62)", category: "Boys Summer Collection", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80" },
  { id: 204, name: "Striped Resort Fit Cotton Polo", price: 3500, rating: "4.7 (85)", category: "Boys Summer Collection", image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=600&q=80" },

  // Electronics
  { id: 301, name: "Studio Pure ANC Wireless Headset", price: 18500, oldPrice: 22000, deal: true, rating: "4.9 (210)", category: "Electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80" },
  { id: 302, name: "Noise Cancelling Pro Earbuds", price: 9500, rating: "4.7 (134)", category: "Electronics", image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80" },
  { id: 303, name: "Aluminium Mechanical Keyboard", price: 11200, rating: "4.8 (92)", category: "Electronics", image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=600&q=80" },
  { id: 304, name: "Ultra-Wide 34-Inch Curved Display", price: 68000, rating: "4.9 (47)", category: "Electronics", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80" },

  // Timepieces
  { id: 1401, name: "Matte Steel Chronograph Watch", price: 16500, rating: "4.9 (124)", category: "Timepieces", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80" },
  { id: 1402, name: "Minimal Tan Leather Watch", price: 9800, oldPrice: 11500, deal: true, rating: "4.8 (158)", category: "Timepieces", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80" },
  { id: 1403, name: "Automatic Titanium Watch", price: 24500, rating: "4.9 (76)", category: "Timepieces", image: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=600&q=80" },
  { id: 1404, name: "Onyx Black Mesh Watch", price: 11200, rating: "4.8 (109)", category: "Timepieces", image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=600&q=80" },

  // Shoes
  { id: 801, name: "Minimalist Leather Court Sneaker", price: 9200, oldPrice: 11000, deal: true, rating: "4.9 (178)", category: "Shoes", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80" },
  { id: 802, name: "Handcrafted Suede Loafer", price: 11800, rating: "4.8 (83)", category: "Shoes", image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=600&q=80" },
  { id: 803, name: "Retro Mesh Running Shoe", price: 7800, rating: "4.7 (142)", category: "Shoes", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80" },
  { id: 804, name: "Leather Chelsea Boot", price: 14900, rating: "4.9 (94)", category: "Shoes", image: "https://images.unsplash.com/photo-1638247025967-b4e38f6893b4?auto=format&fit=crop&w=600&q=80" },

  // Bags
  { id: 701, name: "Full Grain Leather Tote Bag", price: 14500, oldPrice: 17000, deal: true, rating: "4.9 (130)", category: "Bags", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80" },
  { id: 702, name: "Structured Crossbody Bag", price: 9800, rating: "4.8 (96)", category: "Bags", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80" },
  { id: 703, name: "Waterproof Laptop Backpack", price: 8500, rating: "4.8 (154)", category: "Bags", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80" },
  { id: 704, name: "Quilted Evening Shoulder Bag", price: 13200, rating: "4.9 (92)", category: "Bags", image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=600&q=80" },

  // Furniture
  { id: 1201, name: "Boucle Lounge Accent Chair", price: 32000, rating: "4.9 (64)", category: "Furniture", image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=600&q=80" },
  { id: 1202, name: "Solid Oak Center Coffee Table", price: 26500, rating: "4.8 (52)", category: "Furniture", image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80" },
  { id: 1208, name: "Ergonomic Office Study Desk", price: 34000, rating: "4.9 (88)", category: "Furniture", image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80" },

  // Skincare
  { id: 1301, name: "Hyaluronic Acid Hydrating Serum", price: 3200, rating: "4.9 (185)", category: "Skincare", image: "https://images.unsplash.com/photo-1608248597481-496100c80836?auto=format&fit=crop&w=600&q=80" },
  { id: 1303, name: "Ceramide Barrier Moisturizer", price: 3600, rating: "4.9 (149)", category: "Skincare", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80" },
  { id: 1305, name: "Daily Lightweight SPF50 Sunscreen", price: 2700, rating: "4.9 (203)", category: "Skincare", image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=80" },

  // Fragrances
  { id: 1601, name: "Sandalwood & Cedar Eau de Parfum", price: 7800, rating: "4.9 (134)", category: "Fragrances", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80" },
  { id: 1605, name: "Velvet Rose Concentrated Mist", price: 7900, rating: "4.9 (118)", category: "Fragrances", image: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=600&q=80" },
  { id: 1610, name: "Royal Oud & Saffron Reserve", price: 11500, rating: "4.9 (147)", category: "Fragrances", image: "https://images.unsplash.com/photo-1557170334-a7c3d4ee3537?auto=format&fit=crop&w=600&q=80" },

  // Home Appliances
  { id: 1001, name: "Precision Espresso Coffee Maker", price: 34500, oldPrice: 39000, deal: true, rating: "4.9 (112)", category: "Home Appliances", image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e5?auto=format&fit=crop&w=600&q=80" },
  { id: 1005, name: "Digital Convection Air Fryer", price: 14800, rating: "4.9 (163)", category: "Home Appliances", image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80" },

  // Eyewear
  { id: 1501, name: "Black Acetate Square Sunglasses", price: 4800, rating: "4.8 (114)", category: "Eyewear", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80" },
  { id: 1502, name: "Round Metal Wire Sunglasses", price: 5400, rating: "4.7 (86)", category: "Eyewear", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80" },

  // Fitness Gear
  { id: 1901, name: "Non-Slip Natural Rubber Yoga Mat", price: 5800, rating: "4.9 (135)", category: "Fitness Gear", image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=600&q=80" },
  { id: 1908, name: "Percussion Deep Tissue Massage Gun", price: 11800, rating: "4.9 (93)", category: "Fitness Gear", image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=600&q=80" }
];