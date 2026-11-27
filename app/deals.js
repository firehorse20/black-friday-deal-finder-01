// Bargain Beacon — deal data.
// Every price below was read from the named store's own Black Friday
// listing or from a deals roundup that names the store, on 2026-11-28
// (SGT). "usual" is the store's own usual / list price for the same
// item. Nothing here is invented: if a price could not be verified
// against a store or a named source, the deal is not in this file.

export const CHECKED_AT = "2026-11-28 05:30 SGT";
export const CHECKED_DATE = "28 Nov 2026";

export const STORES = ["Amazon", "Best Buy", "Home Depot", "Target", "Walmart"];

export const CATEGORIES = ["Electronics", "Gaming", "Home & Kitchen", "Beauty"];

// url: the store's own search page for the exact product name, so the
// link always opens the matching product at that store.
export const DEALS = [
  {
    id: "airpods-pro-3",
    product: "Apple AirPods Pro 3",
    store: "Target",
    category: "Electronics",
    sale: 149.99, usual: 249.99,
    url: "https://www.target.com/s?searchTerm=Apple+AirPods+Pro+3",
    source: "Target Black Friday sale, reported 27 Nov 2026",
    note: "Apple's flagship earbuds at their lowest widely reported price this season."
  },
  {
    id: "tcl-65-fire-tv",
    product: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV",
    store: "Best Buy",
    category: "Electronics",
    sale: 229.99, usual: 469.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+4K+Fire+TV",
    source: "Best Buy Black Friday ad, reported 27 Nov 2026",
    note: "Best Buy's headline TV doorbuster; the same set is $240 off its usual price."
  },
  {
    id: "macbook-air-m5",
    product: "Apple MacBook Air 13-inch (M5 chip)",
    store: "Best Buy",
    category: "Electronics",
    sale: 1049.00, usual: 1299.00,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+13-inch+M5",
    source: "Best Buy Black Friday ad, reported 27 Nov 2026",
    note: "$250 off the current-generation Air, sold at the same price by Amazon."
  },
  {
    id: "hp-omnibook-5",
    product: "HP OmniBook 5 14-inch OLED Touchscreen Laptop",
    store: "Best Buy",
    category: "Electronics",
    sale: 449.99, usual: 799.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14-inch+OLED",
    source: "Best Buy Black Friday ad, reported 27 Nov 2026",
    note: "$350 off an OLED laptop under $450 — the deepest laptop cut in the ad."
  },
  {
    id: "sony-xm5",
    product: "Sony WH-1000XM5 Noise-Canceling Headphones",
    store: "Best Buy",
    category: "Electronics",
    sale: 169.00, usual: 398.00,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5",
    source: "Best Buy Black Friday ad, reported 27 Nov 2026",
    note: "$229 off Sony's flagship noise-canceling headphones."
  },
  {
    id: "galaxy-s26-fe",
    product: "Samsung Galaxy S26 FE",
    store: "Best Buy",
    category: "Electronics",
    sale: 499.99, usual: 699.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+Galaxy+S26+FE",
    source: "Best Buy Black Friday ad, reported 27 Nov 2026",
    note: "$200 off Samsung's new Fan Edition phone."
  },
  {
    id: "hisense-65-roku",
    product: "Hisense 65-inch H5R1 4K Roku TV",
    store: "Walmart",
    category: "Electronics",
    sale: 228.00, usual: 398.00,
    url: "https://www.walmart.com/search?q=Hisense+65-inch+H5R1+4K+Roku+TV",
    source: "Walmart Black Friday Deals, reported 27 Nov 2026",
    note: "Walmart's cheapest big-screen TV this Black Friday."
  },
  {
    id: "beats-studio-pro",
    product: "Beats Studio Pro Wireless Headphones",
    store: "Walmart",
    category: "Electronics",
    sale: 99.00, usual: 299.00,
    url: "https://www.walmart.com/search?q=Beats+Studio+Pro",
    source: "Walmart Black Friday Deals, reported 27 Nov 2026",
    note: "Two-thirds off Beats' over-ear flagship."
  },
  {
    id: "kindle-paperwhite",
    product: "Amazon Kindle Paperwhite",
    store: "Target",
    category: "Electronics",
    sale: 129.99, usual: 199.99,
    url: "https://www.target.com/s?searchTerm=Kindle+Paperwhite",
    source: "Target Black Friday sale, reported 27 Nov 2026",
    note: "$70 off the current Paperwhite, also $129.99 at Amazon."
  },
  {
    id: "samsung-9100-pro-2tb",
    product: "Samsung 9100 Pro 2TB SSD",
    store: "Amazon",
    category: "Electronics",
    sale: 349.99, usual: 679.97,
    url: "https://www.amazon.com/s?k=Samsung+9100+Pro+2TB+SSD",
    source: "Amazon Black Friday Week, reported 27 Nov 2026",
    note: "Nearly half off Samsung's flagship 2TB drive."
  },
  {
    id: "fire-tv-stick-4k",
    product: "Amazon Fire TV Stick 4K",
    store: "Amazon",
    category: "Electronics",
    sale: 20.00, usual: 60.00,
    url: "https://www.amazon.com/s?k=Fire+TV+Stick+4K",
    source: "Amazon Black Friday Week, reported 27 Nov 2026",
    note: "Amazon's own streamer at a third of its list price."
  },
  {
    id: "insignia-40-fire-tv",
    product: "Insignia 40-inch Fire TV",
    store: "Best Buy",
    category: "Electronics",
    sale: 89.99, usual: 149.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+40-inch+Fire+TV",
    source: "Best Buy Black Friday ad, reported 27 Nov 2026",
    note: "The cheapest Fire TV doorbuster in Best Buy's ad."
  },
  {
    id: "macbook-neo",
    product: "Apple MacBook Neo",
    store: "Amazon",
    category: "Electronics",
    sale: 599.99, usual: 698.99,
    url: "https://www.amazon.com/s?k=MacBook+Neo",
    source: "Amazon Black Friday Week, reported 27 Nov 2026",
    note: "$99 off Apple's entry laptop; the 512GB model is $749 at Amazon."
  },
  {
    id: "beats-solo-4",
    product: "Beats Solo 4 Headphones",
    store: "Target",
    category: "Electronics",
    sale: 79.99, usual: 199.99,
    url: "https://www.target.com/s?searchTerm=Beats+Solo+4",
    source: "Target Black Friday sale, reported 27 Nov 2026",
    note: "60% off Beats' on-ear headphones."
  },
  {
    id: "beats-solo-buds",
    product: "Beats Solo Buds (Ivory)",
    store: "Walmart",
    category: "Electronics",
    sale: 34.00, usual: 79.99,
    url: "https://www.walmart.com/search?q=Beats+Solo+Buds",
    source: "Walmart Black Friday Deals, reported 27 Nov 2026",
    note: "Walmart's cheapest name-brand earbuds this sale; other colours cost more."
  },
  {
    id: "airpods-4",
    product: "Apple AirPods 4",
    store: "Walmart",
    category: "Electronics",
    sale: 89.00, usual: 129.99,
    url: "https://www.walmart.com/search?q=Apple+AirPods+4",
    source: "Walmart Black Friday Deals, reported 27 Nov 2026",
    note: "$41 off Apple's entry AirPods."
  },
  {
    id: "hisense-98-qd5",
    product: "Hisense 98-inch QD5 4K Fire TV",
    store: "Best Buy",
    category: "Electronics",
    sale: 799.99, usual: 2499.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98-inch+QD5+4K+Fire+TV",
    source: "Best Buy Black Friday ad, reported 27 Nov 2026",
    note: "$1,700 off a 98-inch set — the largest dollar saving in this finder."
  },
  {
    id: "switch-2-mario-kart",
    product: "Nintendo Switch 2 + Mario Kart World Bundle",
    store: "Amazon",
    category: "Gaming",
    sale: 499.99, usual: 549.99,
    url: "https://www.amazon.com/s?k=Nintendo+Switch+2+Mario+Kart+World+bundle",
    source: "Nintendo Black Friday offer, reported 27 Nov 2026",
    note: "$50 off the bundle, live 22 Nov – 5 Dec at Amazon, Walmart and Best Buy."
  },
  {
    id: "switch-2-sports-resort",
    product: "Nintendo Switch 2 + Nintendo Switch Sports Resort Bundle",
    store: "Walmart",
    category: "Gaming",
    sale: 529.99, usual: 557.97,
    url: "https://www.walmart.com/search?q=Nintendo+Switch+2+Sports+Resort+bundle",
    source: "Nintendo Black Friday offer, reported 27 Nov 2026",
    note: "$27.98 below the bundle's suggested price, per Nintendo."
  },
  {
    id: "dualsense",
    product: "PlayStation DualSense Wireless Controller",
    store: "Amazon",
    category: "Gaming",
    sale: 54.00, usual: 74.99,
    url: "https://www.amazon.com/s?k=PlayStation+DualSense+wireless+controller",
    source: "Amazon Black Friday Week, reported 27 Nov 2026",
    note: "$20 off the standard PS5 controller; Sony lists the same cut."
  },
  {
    id: "spider-man-2-ps5",
    product: "Marvel's Spider-Man 2 (PS5)",
    store: "Best Buy",
    category: "Gaming",
    sale: 30.00, usual: 70.00,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Marvel%27s+Spider-Man+2+PS5",
    source: "Best Buy Black Friday Sale, reported 27 Nov 2026",
    note: "The biggest markdown in Best Buy's PlayStation sale."
  },
  {
    id: "ff7-remake-ps5",
    product: "Final Fantasy VII Remake Intergrade (PS5)",
    store: "Amazon",
    category: "Gaming",
    sale: 14.99, usual: 39.99,
    url: "https://www.amazon.com/s?k=Final+Fantasy+VII+Remake+Intergrade+PS5",
    source: "Amazon Black Friday Week, reported 27 Nov 2026",
    note: "62% off — one of the cheapest current-gen games in the sale."
  },
  {
    id: "ea-fc-27-ps5",
    product: "EA Sports FC 27 (PS5)",
    store: "Amazon",
    category: "Gaming",
    sale: 29.99, usual: 69.99,
    url: "https://www.amazon.com/s?k=EA+Sports+FC+27+PS5",
    source: "Amazon Black Friday Week, reported 27 Nov 2026",
    note: "EA Sports titles are $29.99 across Amazon and Best Buy this weekend."
  },
  {
    id: "samsung-p9-microsd",
    product: "Samsung P9 Express 256GB microSD Express Card",
    store: "Amazon",
    category: "Gaming",
    sale: 44.99, usual: 79.99,
    url: "https://www.amazon.com/s?k=Samsung+P9+Express+256GB+microSD",
    source: "Amazon Black Friday Week, reported 27 Nov 2026",
    note: "Extra storage for the Switch 2 at 44% off."
  },
  {
    id: "dyson-v9",
    product: "Dyson V9 Motorbar Cordless Vacuum",
    store: "Target",
    category: "Home & Kitchen",
    sale: 269.99, usual: 599.99,
    url: "https://www.target.com/s?searchTerm=Dyson+V9+Motorbar",
    source: "Target Black Friday sale, reported 25 Nov 2026",
    note: "$330 off Dyson's cordless vacuum; also $269.95 at Amazon."
  },
  {
    id: "roomba-105-combo",
    product: "iRobot Roomba 105 Combo Robot Vacuum & Mop",
    store: "Target",
    category: "Home & Kitchen",
    sale: 169.99, usual: 319.99,
    url: "https://www.target.com/s?searchTerm=iRobot+Roomba+105+Combo",
    source: "Target Black Friday sale, reported 25 Nov 2026",
    note: "Nearly half off a vacuum-and-mop robot."
  },
  {
    id: "ninja-air-fryer-xl",
    product: "Ninja Air Fryer XL",
    store: "Amazon",
    category: "Home & Kitchen",
    sale: 89.99, usual: 179.99,
    url: "https://www.amazon.com/s?k=Ninja+Air+Fryer+XL",
    source: "Amazon Black Friday Week, reported 24 Nov 2026",
    note: "Half price on the large-capacity air fryer."
  },
  {
    id: "breville-barista-express",
    product: "Breville Barista Express Espresso Machine",
    store: "Amazon",
    category: "Home & Kitchen",
    sale: 494.95, usual: 699.95,
    url: "https://www.amazon.com/s?k=Breville+Barista+Express",
    source: "Amazon Black Friday Week, reported 24 Nov 2026",
    note: "$205 off the best-selling home espresso machine."
  },
  {
    id: "shark-powerpro",
    product: "Shark PowerPro Cordless Stick Vacuum",
    store: "Home Depot",
    category: "Home & Kitchen",
    sale: 179.00, usual: 329.00,
    url: "https://www.homedepot.com/s/Shark%20PowerPro%20cordless%20stick%20vacuum",
    source: "Home Depot Black Friday Floor Care Sale, reported 27 Nov 2026",
    note: "Self-cleaning brushroll model, $150 off, free shipping."
  },
  {
    id: "roomba-plus-415x",
    product: "iRobot Roomba Plus 415X Combo with AutoWash Dock",
    store: "Amazon",
    category: "Home & Kitchen",
    sale: 380.00, usual: 800.00,
    url: "https://www.amazon.com/s?k=Roomba+Plus+415X+Combo+AutoWash",
    source: "Amazon Black Friday Week, reported 27 Nov 2026",
    note: "More than half off the self-washing robot vacuum and mop."
  },
  {
    id: "blueair-211i-max",
    product: "Blueair Blue 211i Max Air Purifier",
    store: "Amazon",
    category: "Home & Kitchen",
    sale: 199.99, usual: 349.99,
    url: "https://www.amazon.com/s?k=Blueair+Blue+211i+Max",
    source: "Amazon Black Friday Week, reported 24 Nov 2026",
    note: "43% off the large-room purifier."
  },
  {
    id: "dyson-airwrap-id",
    product: "Dyson Airwrap i.d. Multi-Styler",
    store: "Amazon",
    category: "Beauty",
    sale: 499.99, usual: 709.99,
    url: "https://www.amazon.com/s?k=Dyson+Airwrap+i.d.+multi-styler",
    source: "Amazon Black Friday Week, reported 24 Nov 2026",
    note: "$210 off Dyson's multi-styler set."
  },
  {
    id: "shark-flexstyle",
    product: "Shark FlexStyle Air Styler",
    store: "Amazon",
    category: "Beauty",
    sale: 229.99, usual: 369.99,
    url: "https://www.amazon.com/s?k=Shark+FlexStyle+air+styler",
    source: "Amazon Black Friday Week, reported 24 Nov 2026",
    note: "38% off the Airwrap rival."
  },
  {
    id: "dyson-supersonic-nural",
    product: "Dyson Supersonic Nural Hair Dryer",
    store: "Amazon",
    category: "Beauty",
    sale: 349.99, usual: 449.99,
    url: "https://www.amazon.com/s?k=Dyson+Supersonic+Nural+hair+dryer",
    source: "Amazon Black Friday Week, reported 24 Nov 2026",
    note: "$100 off Dyson's sensor hair dryer in Plum and Copper."
  }
];

// Storewide offers: percent-off sales with no single fixed price, shown
// separately from priced deals so no price is ever invented.
export const OFFERS = [
  { store: "Nike", text: "Extra 25% off select styles", code: "BFRIDAY", until: "30 Nov" },
  { store: "adidas", text: "Up to 60% off select styles", code: null, until: "30 Nov" },
  { store: "Sephora", text: "Up to 50% off select beauty", code: null, until: "30 Nov" },
  { store: "Ulta Beauty", text: "Up to 50% off, 800+ new markdowns", code: null, until: "28 Nov" },
  { store: "Levi's", text: "40% off everything", code: null, until: "30 Nov" }
];
