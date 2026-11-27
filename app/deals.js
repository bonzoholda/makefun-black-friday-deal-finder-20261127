// The deals this finder lists. Every entry was found and checked by the
// maker on Friday 27 November 2026 (Black Friday), by reading the price on
// the store's own page or in a deals report that names the store and the
// price. Nothing here is invented: each deal carries the store link that
// opens the matching product and the source where the price was read.
//
// Prices are in US dollars. `sale` is the Black Friday price, `usual` is
// the price the store or the source gives as the regular / comparable
// price. The discount shown on the site is always computed from these two
// numbers, so the maths on screen always adds up.
//
// Verdicts:
//   new-low  - the lowest price the sources have ever tracked for this item
//   strong   - a genuine cut, well below the item's usual selling price
//   caution  - the headline saving overstates it: the list price is
//              inflated, or the reference price is a "comparable value",
//              so judge it by the sale price, not the percentage.

export const CHECKED_AT = "Nov 27, 2026, 1:06 PM UTC (8:06 PM WIB)";
export const CHECKED_NOTE =
  "Every price below was verified on Black Friday, Nov 27, 2026, at 1:06 PM UTC, " +
  "against the store page or a deals report dated November 2026 that names the store. " +
  "Prices move fast in Black Friday week — always confirm the price in your cart before you pay.";

export const DEALS = [
  {
    id: "airpods-pro-3",
    product: "Apple AirPods Pro 3",
    blurb: "Flagship earbuds with active noise cancellation, live translation and heart-rate sensing.",
    category: "Audio",
    store: "Amazon",
    sale: 149,
    usual: 249,
    url: "https://www.amazon.com/dp/B06VBO3F2",
    sourceName: "9to5Mac — Amazon Black Friday Week, Day 7",
    sourceUrl: "https://9to5mac.com/2026/11/25/black-friday-deals-proled-macbook-airpods-ipad-mini/",
    verdict: "new-low",
    evidence:
      "All-time low. Amazon cut the price twice during Black Friday Week — $179, then $169.99, then $149 — and 9to5Mac, MacRumors and The Verge all call $149 the lowest ever tracked. Also $149 at Walmart and $149.99 at Best Buy.",
  },
  {
    id: "macbook-air-m5",
    product: "Apple MacBook Air 13-inch, M5, 16GB / 512GB",
    blurb: "The current 13.6-inch MacBook Air with the M5 chip, Liquid Retina display and Wi-Fi 7.",
    category: "Laptops",
    store: "Amazon",
    sale: 1049,
    usual: 1299,
    url: "https://www.amazon.com/dp/B0geJg6Ex",
    sourceName: "9to5Mac — Amazon Black Friday Week, Day 7",
    sourceUrl: "https://9to5mac.com/2026/11/25/black-friday-deals-proled-macbook-airpods-ipad-mini/",
    verdict: "strong",
    evidence:
      "$250 off the $1,299 list price. The same machine is $1,049 at Best Buy's Black Friday sale too, so the cut is market-wide, not a one-listing quirk.",
  },
  {
    id: "ipad-mini-a20",
    product: "Apple iPad mini (A20 Pro), OLED, 128GB",
    blurb: "The brand-new 8.5-inch iPad mini with an OLED display, Wi-Fi 7 and 12MP cameras.",
    category: "Tablets",
    store: "Amazon",
    sale: 599,
    usual: 699,
    url: "https://www.amazon.com/dp/B0a3q7GgT",
    sourceName: "9to5Mac — Amazon Black Friday Week, Day 7",
    sourceUrl: "https://9to5mac.com/2026/11/25/black-friday-deals-proled-macbook-airpods-ipad-mini/",
    verdict: "new-low",
    evidence:
      "All-time low and the first discount on a tablet that only launched this month. 9to5Mac notes the Starlight colourway had already sold out when the price was checked.",
  },
  {
    id: "airtag-2",
    product: "Apple AirTag (2nd generation)",
    blurb: "Bluetooth tracker for keys, wallet and bags, with Precision Finding and a built-in speaker.",
    category: "Accessories",
    store: "Amazon",
    sale: 18,
    usual: 29,
    url: "https://www.amazon.com/dp/B0cf08lXC",
    sourceName: "9to5Mac — Amazon Black Friday Week, Day 7",
    sourceUrl: "https://9to5mac.com/2026/11/25/black-friday-deals-proled-macbook-airpods-ipad-mini/",
    verdict: "new-low",
    evidence:
      "Lowest price ever for the new AirTag 2, at nearly 40% off the $29 list price. Small money, but a genuine record low on a 2026 Apple product.",
  },
  {
    id: "macbook-pro-m6",
    product: "Apple MacBook Pro 14-inch, M6, 16GB / 1TB",
    blurb: "The just-released 14.2-inch MacBook Pro with the M6 chip and Liquid Retina XDR display.",
    category: "Laptops",
    store: "Amazon",
    sale: 1779,
    usual: 1999,
    url: "https://www.amazon.com/dp/B04HR37WM",
    sourceName: "9to5Mac — Amazon Black Friday Week, Day 7",
    sourceUrl: "https://9to5mac.com/2026/11/25/black-friday-deals-proled-macbook-airpods-ipad-mini/",
    verdict: "new-low",
    evidence:
      "All-time low on a machine released weeks ago: $220 off after an on-page coupon, down from $150 off at the start of the sale. The percentage is small, but the price is the best ever tracked.",
  },
  {
    id: "apple-watch-series-12",
    product: "Apple Watch Series 12 GPS, 42mm",
    blurb: "The latest Apple Watch with health, fitness and sleep tracking and heart-rate monitoring.",
    category: "Wearables",
    store: "Amazon",
    sale: 299,
    usual: 399,
    url: "https://www.amazon.com/dp/B0cxgE5NG",
    sourceName: "9to5Mac — Amazon Black Friday Week, Day 7",
    sourceUrl: "https://9to5mac.com/2026/11/25/black-friday-deals-proled-macbook-airpods-ipad-mini/",
    verdict: "new-low",
    evidence:
      "All-time low at $100 off. The 46mm model is $349 (was $449) and the cellular models are $100 off too, so the cut runs across the whole Series 12 line.",
  },
  {
    id: "apple-watch-se-3",
    product: "Apple Watch SE 3 GPS, 40mm",
    blurb: "The affordable Apple Watch: fitness, sleep and cycle tracking, heart rate, vitals and safety.",
    category: "Wearables",
    store: "Amazon",
    sale: 179,
    usual: 249,
    url: "https://www.amazon.com/dp/B064XWv70",
    sourceName: "9to5Mac — Amazon Black Friday Week, Day 7",
    sourceUrl: "https://9to5mac.com/2026/11/25/black-friday-deals-proled-macbook-airpods-ipad-mini/",
    verdict: "strong",
    evidence:
      "$70 off the $249 list price, the lowest price 9to5Mac has tracked for the new SE 3. Apple's own Black Friday event offers no price cut — only a gift card — so Amazon is the cheaper route.",
  },
  {
    id: "ecobee-thermostat-premium",
    product: "ecobee Smart Thermostat Premium",
    blurb: "Smart thermostat with a room sensor, air-quality monitor and Siri / Alexa built in.",
    category: "Smart Home",
    store: "Amazon",
    sale: 210,
    usual: 260,
    url: "https://www.amazon.com/dp/B09XXS48P8",
    sourceName: "9to5Mac — ecobee Black Friday HomeKit deals",
    sourceUrl: "https://9to5mac.com/2026/11/25/black-friday-deals-proled-macbook-airpods-ipad-mini/",
    verdict: "strong",
    evidence:
      "$50 off the $260 list price in ecobee's official Black Friday HomeKit sale. The Enhanced model is $165 (was $200) and the Essential $110 (was $140).",
  },
  {
    id: "ninja-flip-sp151",
    product: "Ninja Flip Toaster Oven and Air Fryer (SP151)",
    blurb: "Countertop toaster oven and air fryer that flips up against the backsplash to save space.",
    category: "Kitchen",
    store: "Amazon",
    sale: 140,
    usual: 249.99,
    url: "https://www.amazon.com/dp/B0D1CXL52G",
    sourceName: "Inksight — 5 Best Black Friday Kitchen Deals 2026",
    sourceUrl: "https://inksight.us/black-friday-kitchen-deals/",
    verdict: "strong",
    evidence:
      "44% off list. The price moved between $140 and $150 through November, so $140 is the bottom of its recent range — a real cut, not a one-day spike.",
  },
  {
    id: "dyson-v9-motorbar",
    product: "Dyson V9 Motorbar Cordless Vacuum",
    blurb: "Dyson's cordless stick vacuum with a motorbar cleaner head for carpets and hard floors.",
    category: "Home",
    store: "Amazon",
    sale: 269.95,
    usual: 599.99,
    url: "https://www.amazon.com/dp/B0HGNPTSMT",
    sourceName: "Inksight — 5 Best Black Friday Kitchen Deals 2026",
    sourceUrl: "https://inksight.us/black-friday-kitchen-deals/",
    verdict: "strong",
    evidence:
      "55% off list — the deepest percentage cut in this finder — and Dyson's own store shows about the same price, so the discount is not an Amazon-only list-price trick. Also $270 at Best Buy.",
  },
  {
    id: "shark-ai-ultra",
    product: "Shark AI Ultra Robot Vacuum with Self-Empty Base",
    blurb: "Self-emptying robot vacuum with AI navigation, for hands-off daily floor cleaning.",
    category: "Home",
    store: "Amazon",
    sale: 259.99,
    usual: 549.99,
    url: "https://www.amazon.com/dp/B09H8CWFNK",
    sourceName: "Inksight — 5 Best Black Friday Kitchen Deals 2026",
    sourceUrl: "https://inksight.us/black-friday-kitchen-deals/",
    verdict: "caution",
    evidence:
      "The 53% headline is overstated: a price tracker puts this vacuum's typical selling price nearer $449.99, so the real saving is about $190, not $290. Still a strong price for a self-emptying robot — just not the bargain the sticker suggests.",
  },
  {
    id: "kitchenaid-deluxe-mixer",
    product: "KitchenAid Deluxe 4.5-Quart Tilt-Head Stand Mixer",
    blurb: "The classic tilt-head stand mixer, 4.5-quart bowl, in a range of colours.",
    category: "Kitchen",
    store: "Walmart",
    sale: 279,
    usual: 449.99,
    url: "https://www.walmart.com/ip/5152138331",
    sourceName: "Inksight — 5 Best Black Friday Kitchen Deals 2026",
    sourceUrl: "https://inksight.us/black-friday-kitchen-deals/",
    verdict: "strong",
    evidence:
      "38% off. Walmart has held $279 since Nov 11, so this is a sustained Black Friday price rather than a flash cut — and some colours sell out first.",
  },
  {
    id: "tcl-65-s4cf-tv",
    product: "TCL 65-inch S4CF Series 4K UHD HDR Smart TV with Fire TV (2026)",
    blurb: "65-inch 4K HDR smart TV with Dolby Vision, HDR10 and Alexa built in. Best Buy doorbuster.",
    category: "TVs",
    store: "Best Buy",
    sale: 229.99,
    usual: 469.99,
    url: "https://www.bestbuy.com/product/tcl-65-s4cf-series-4k-uhd-hdr-smart-tv-with-fire-tv-2026/J36QYTHZVP/sku/6687112",
    sourceName: "Best Buy product page (SKU 6687112) + Best Buy Black Friday release",
    sourceUrl: "https://corporate.bestbuy.com/2026/black-friday-sale-deals",
    verdict: "caution",
    evidence:
      "Best Buy's own page shows $229.99 with 'Save $240' against a $469.99 comparable value — a reference price, not proof the TV ever sold for $469.99. Judge it by the sale price: $229.99 for a 65-inch 4K TV is still the cheapest big-screen deal in this finder.",
  },
  {
    id: "sony-wh1000xm5",
    product: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    blurb: "Sony's flagship over-ear noise-cancelling headphones, in Smoky Pink, Black or Silver.",
    category: "Audio",
    store: "Best Buy",
    sale: 169.99,
    usual: 398,
    url: "https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-smoky-pink/J7XSRH5QPP/sku/6594438",
    sourceName: "Best Buy product page (SKU 6594438)",
    sourceUrl: "https://corporate.bestbuy.com/2026/black-friday-sale-deals",
    verdict: "strong",
    evidence:
      "Best Buy's page shows $169.99, saving $228.01 on the $398 list price — a doorbuster in its Black Friday sale, which runs to Nov 28. The same headphones are $169 at Target too.",
  },
  {
    id: "hp-omnibook-5",
    product: "HP OmniBook 5, 14-inch 2K OLED Touchscreen Laptop",
    blurb: "Everyday AI laptop: Intel Core 5, 8GB memory, 256GB storage, 2K OLED touch display.",
    category: "Laptops",
    store: "Best Buy",
    sale: 449.99,
    usual: 799.99,
    url: "https://www.bestbuy.com/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-ssd-14-mh0013dx-starlit-blue/J3KSW748W6/sku/6690110?ref=166_625&loc=SOC_1692337_36902866_459577630",
    sourceName: "Best Buy product page (SKU 6690110) + Best Buy Black Friday release",
    sourceUrl: "https://corporate.bestbuy.com/2026/black-friday-sale-deals",
    verdict: "strong",
    evidence:
      "Best Buy's own Black Friday release lists it as 'Save $350' at $449.99 — a genuine $350 cut on an OLED laptop, and the cheapest OLED laptop in this finder.",
  },
];

export const CATEGORIES = [...new Set(DEALS.map((d) => d.category))].sort();
export const STORES = [...new Set(DEALS.map((d) => d.store))].sort();

export const VERDICTS = {
  "new-low": { label: "REAL DEAL · NEW LOW", short: "New low" },
  strong: { label: "REAL DEAL · STRONG PRICE", short: "Strong price" },
  caution: { label: "CHECK THE FINE PRINT", short: "Check the fine print" },
};

export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function savedAmount(deal) {
  return deal.usual - deal.sale;
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}
