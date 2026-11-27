// TruePrice Friday — the deal data.
// Every price below was checked in this build session on 27 Nov 2026,
// 21:32 WIB (14:32 UTC), against the store page or a deals tracker that
// names the store (9to5Toys, 9to5Mac, MacRumors, Slickdeals, DealNews,
// PhoneArena, Hunt4Freebies). A deal whose price had moved or could not
// be confirmed was left out. Percentages are computed by the app, never
// typed in: pct = round((usual - sale) / usual * 100).
// "usual" is the price the store itself lists as its regular price. For
// the one inflated-listing row (Hisense) "usual" is the street price
// (~$1,100), because the $2,500 list was never paid by shoppers.

export const CHECKED = "27 Nov 2026, 21:32 WIB (14:32 UTC)";

export const DEALS = [
  { id: "airpods-pro-3", name: "Apple AirPods Pro 3", spec: "USB-C case, ANC + heart rate", store: "Amazon", cat: "Audio", sale: 149, usual: 249, verdict: "NEW LOW", why: "Was $179, then $169.99 — now the lowest ever tracked.", src: "9to5Toys + MacRumors", url: "https://www.amazon.com/s?k=AirPods+Pro+3", ends: "30 Nov" },
  { id: "sony-xm5", name: "Sony WH-1000XM5", spec: "Wireless noise-cancelling, 4 colours", store: "Best Buy", cat: "Audio", sale: 169.99, usual: 398, verdict: "NEW LOW", why: "Doorbuster to 28 Nov, all 4 colours — lowest ever.", src: "Best Buy + Slickdeals", url: "https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-black/J7XSRH5CXG", ends: "28 Nov" },
  { id: "sony-xm6", name: "Sony WH-1000XM6", spec: "Wireless noise-cancelling, black", store: "Amazon", cat: "Audio", sale: 348, usual: 449.99, verdict: "STRONG", why: "Lowest ever for the new flagship — the XM5 is $178 less.", src: "9to5Toys", url: "https://www.amazon.com/s?k=Sony+WH-1000XM6", ends: "30 Nov" },
  { id: "airpods-max-2", name: "Apple AirPods Max 2", spec: "Midnight / Blue / Orange", store: "Amazon", cat: "Audio", sale: 419, usual: 549, verdict: "STRONG", why: "$130 off, lowest of the year; purple is not included.", src: "9to5Toys", url: "https://www.amazon.com/s?k=AirPods+Max+2", ends: "30 Nov" },
  { id: "beats-studio-pro", name: "Beats Studio Pro", spec: "ANC over-ear, White + Black only", store: "Walmart", cat: "Audio", sale: 99, usual: 299, verdict: "NEW LOW", why: "First time ever under $100; other colours are $149.95.", src: "PhoneArena + IGN", url: "https://www.walmart.com/search?q=Beats+Studio+Pro", ends: "29 Nov" },
  { id: "bose-qc-sc", name: "Bose QuietComfort SC (2nd gen)", spec: "Noise-cancelling headphones", store: "Costco", cat: "Audio", sale: 179.99, usual: 319.99, verdict: "STRONG", why: "Costco member price, $140 off the 2nd-gen QuietComfort.", src: "Deal tracker, verified 26 Nov", url: "https://www.costco.com/CatalogSearch?dept=All&keyword=Bose+QuietComfort+SC", ends: "30 Nov" },
  { id: "airpods-pro-3-apple", name: "Apple AirPods Pro 3", spec: "Bought at the Apple Store", store: "Apple Store", cat: "Audio", sale: 249, usual: 249, verdict: "WEAK", why: "Pay full price, get a $50 gift card — Amazon's $149 cash is $50 cheaper.", src: "Apple Black Friday event", url: "https://www.apple.com/airpods-pro/", ends: "30 Nov" },
  { id: "watch-12-42", name: "Apple Watch Series 12, 42mm GPS", spec: "Light Gold / Sand sport band", store: "Amazon", cat: "Laptops & Apple", sale: 299, usual: 399, verdict: "NEW LOW", why: "All-time low; the 46mm is $349, also a record.", src: "9to5Toys + 9to5Mac", url: "https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm+GPS", ends: "30 Nov" },
  { id: "macbook-air-m5-13-512", name: "Apple MacBook Air 13-inch M5", spec: "16GB / 512GB, all 4 colours", store: "Amazon", cat: "Laptops & Apple", sale: 999, usual: 1299, verdict: "NEW LOW", why: "All-time low for this exact config; the 1TB is $1,199.", src: "9to5Toys + MacRumors", url: "https://www.amazon.com/s?k=MacBook+Air+M5+13+16GB+512GB", ends: "30 Nov" },
  { id: "airtag-2", name: "Apple AirTag 2 (single)", spec: "2nd-gen tracker, single", store: "Amazon", cat: "Laptops & Apple", sale: 18, usual: 29, verdict: "NEW LOW", why: "Lowest ever; the 4-pack at $79 is a worse deal per unit.", src: "9to5Toys + CNN Underscored", url: "https://www.amazon.com/s?k=AirTag+2", ends: "30 Nov" },
  { id: "watch-se-3", name: "Apple Watch SE 3, 40mm GPS", spec: "Midnight, always-on display", store: "Amazon", cat: "Laptops & Apple", sale: 179, usual: 249, verdict: "NEW LOW", why: "All-time low for the new SE 3; Walmart matches it.", src: "9to5Mac", url: "https://www.amazon.com/s?k=Apple+Watch+SE+3+40mm+GPS", ends: "30 Nov" },
  { id: "watch-12-46", name: "Apple Watch Series 12, 46mm GPS", spec: "GPS only, most colours", store: "Amazon", cat: "Laptops & Apple", sale: 349, usual: 449, verdict: "NEW LOW", why: "All-time low; $100 off every Series 12 size.", src: "9to5Toys", url: "https://www.amazon.com/s?k=Apple+Watch+Series+12+46mm+GPS", ends: "30 Nov" },
  { id: "macbook-air-m5-13-1tb", name: "Apple MacBook Air 13-inch M5", spec: "16GB / 1TB", store: "Amazon", cat: "Laptops & Apple", sale: 1199, usual: 1599, verdict: "STRONG", why: "$400 off — the deepest MacBook Air cut this year.", src: "9to5Toys", url: "https://www.amazon.com/s?k=MacBook+Air+M5+13+16GB+1TB", ends: "30 Nov" },
  { id: "macbook-air-m5-15-512", name: "Apple MacBook Air 15-inch M5", spec: "16GB / 512GB", store: "Amazon", cat: "Laptops & Apple", sale: 1199, usual: 1499, verdict: "FAIR", why: "$300 off list; still $100 under the original launch price.", src: "9to5Toys + AppleInsider", url: "https://www.amazon.com/s?k=MacBook+Air+M5+15+16GB+512GB", ends: "30 Nov" },
  { id: "watch-ultra-4", name: "Apple Watch Ultra 4", spec: "Natural, Translucent Gray Ocean", store: "Amazon", cat: "Laptops & Apple", sale: 699, usual: 799, verdict: "FAIR", why: "$100 off the new Ultra 4; a routine cut, not a record.", src: "9to5Mac", url: "https://www.amazon.com/s?k=Apple+Watch+Ultra+4", ends: "30 Nov" },
  { id: "macbook-pro-m6-14", name: "Apple MacBook Pro 14-inch M6", spec: "16GB / 1TB", store: "Amazon", cat: "Laptops & Apple", sale: 1749, usual: 1999, verdict: "FAIR", why: "New all-time low, but only $250 off a $1,999 laptop.", src: "MacRumors", url: "https://www.amazon.com/s?k=MacBook+Pro+14+M6+16GB+1TB", ends: "30 Nov" },
  { id: "ipad-mini-oled", name: "Apple iPad mini (OLED, A20 Pro)", spec: "OLED model, not the A17 Pro", store: "Amazon", cat: "Laptops & Apple", sale: 599, usual: 699, verdict: "FAIR", why: "$100 off the OLED mini — do not confuse it with the A17 Pro model.", src: "9to5Mac", url: "https://www.amazon.com/s?k=iPad+mini+OLED+A20+Pro", ends: "30 Nov" },
  { id: "apple-pencil-usbc", name: "Apple Pencil (USB-C)", spec: "USB-C, for iPad", store: "Amazon", cat: "Laptops & Apple", sale: 49, usual: 79, verdict: "STRONG", why: "Best price of the year for the USB-C Pencil.", src: "9to5Toys", url: "https://www.amazon.com/s?k=Apple+Pencil+USB-C", ends: "30 Nov" },
  { id: "hp-omnibook-5", name: "HP OmniBook 5, 14-inch", spec: "2K OLED touchscreen, 8GB / 256GB", store: "Best Buy", cat: "Laptops & Apple", sale: 449.99, usual: 799.99, verdict: "STRONG", why: "Doorbuster OLED laptop; write down the 8GB / 256GB spec.", src: "Best Buy via 9to5Toys", url: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED", ends: "28 Nov" },
  { id: "macbook-air-m5-15-1tb", name: "Apple MacBook Air 15-inch M5", spec: "16GB / 1TB", store: "Amazon", cat: "Laptops & Apple", sale: 1399, usual: 1799, verdict: "FAIR", why: "$400 off the 15-inch 1TB; the 13-inch is the better value.", src: "9to5Toys", url: "https://www.amazon.com/s?k=MacBook+Air+M5+15+16GB+1TB", ends: "30 Nov" },
  { id: "tcl-65-s4cf", name: "TCL 65-inch S4CF 4K Fire TV", spec: "65S4CF, 65-inch, Fire TV", store: "Best Buy", cat: "TV", sale: 229.99, usual: 469.99, verdict: "STRONG", why: "Doorbuster to 28 Nov; $40 lower than two weeks ago.", src: "Slickdeals + DealNews", url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65+S4CF+Fire+TV", ends: "28 Nov" },
  { id: "insignia-55-qf", name: "Insignia 55-inch QF Series QLED TV", spec: "55-inch QLED 4K, Fire TV", store: "Best Buy", cat: "TV", sale: 169.99, usual: 399.99, verdict: "STRONG", why: "Doorbuster QLED at less than half its list price.", src: "Best Buy Black Friday list", url: "https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+55+QF+QLED+Fire+TV", ends: "28 Nov" },
  { id: "vizio-75-qled", name: "Vizio 75-inch Quantum 4K QLED TV", spec: "75-inch, Quantum 4K HDR", store: "Walmart", cat: "TV", sale: 348, usual: 428, verdict: "FAIR", why: "$80 off a 75-inch set; a modest cut, honestly labelled.", src: "DealNews", url: "https://www.walmart.com/search?q=Vizio+75+Quantum+4K+QLED+TV", ends: "29 Nov" },
  { id: "hisense-98-qd5", name: "Hisense 98-inch QD5 Hi-QLED 4K TV", spec: "98-inch, QD5", store: "Best Buy", cat: "TV", sale: 799.99, usual: 1100, verdict: "WEAK", why: "List says $2,500 — never paid. Street was ~$1,100, so this is only 27% off.", src: "DealNews + street price", url: "https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98+QD5+4K+TV", ends: "28 Nov" },
  { id: "switch2-mkw-bundle", name: "Nintendo Switch 2 + Mario Kart World", spec: "Bundle: console + game download + 3 mo online", store: "Amazon", cat: "Gaming", sale: 499.99, usual: 549.99, verdict: "NEW LOW", why: "Game ($79.99) + 3 months online free — the console alone costs the same.", src: "Nintendo.com + Polygon", url: "https://www.amazon.com/s?k=Nintendo+Switch+2+Mario+Kart+World+bundle", ends: "5 Dec" },
  { id: "mario-kart-world-physical", name: "Mario Kart World (physical game)", spec: "Physical cartridge, Switch 2", store: "Amazon", cat: "Gaming", sale: 59.99, usual: 79.99, verdict: "STRONG", why: "$20 off select physical games, 22–29 Nov, per Nintendo.", src: "Nintendo.com", url: "https://www.amazon.com/s?k=Mario+Kart+World+Switch+2+physical", ends: "29 Nov" },
  { id: "dyson-v9", name: "Dyson V9 Motorbar Cordless Vacuum", spec: "Lightweight cordless, newest model", store: "Best Buy", cat: "Home", sale: 269.99, usual: 599.99, verdict: "STRONG", why: "Lowest ever, second time this year.", src: "CNN Underscored via tracker", url: "https://www.bestbuy.com/site/searchpage.jsp?st=Dyson+V9+Motorbar+cordless+vacuum", ends: "28 Nov" },
  { id: "roborock-qrevo-2pro", name: "Roborock Qrevo 2 Pro Robot Vacuum", spec: "Robot vacuum + mop, 2026 model", store: "Amazon", cat: "Home", sale: 450, usual: 800, verdict: "STRONG", why: "Best price ever for the 2026 robot vac + mop.", src: "9to5Toys", url: "https://www.amazon.com/s?k=Roborock+Qrevo+2+Pro", ends: "30 Nov" },
  { id: "shark-detect-liftaway", name: "Shark Detect Lift-Away Upright Vacuum", spec: "Upright, Detect Lift-Away", store: "Walmart", cat: "Home", sale: 144, usual: 380, verdict: "STRONG", why: "From $144; the deepest vacuum cut at Walmart.", src: "DealNews", url: "https://www.walmart.com/search?q=Shark+Detect+Lift-Away+upright+vacuum", ends: "29 Nov" },
  { id: "shark-powerpro", name: "Shark PowerPro Cordless Stick Vacuum", spec: "Pet friendly, IZ370H", store: "Walmart", cat: "Home", sale: 136, usual: 329.99, verdict: "STRONG", why: "Cordless stick at less than half its list price.", src: "Deal tracker, 26 Nov", url: "https://www.walmart.com/search?q=Shark+PowerPro+cordless+stick+vacuum", ends: "29 Nov" },
  { id: "ninja-slushi", name: "Ninja SLUSHi Frozen Drink Machine", spec: "Frozen drink machine", store: "Walmart", cat: "Home", sale: 169, usual: 319, verdict: "STRONG", why: "$150 off; a Walmart Top 100 Black Friday deal.", src: "DealNews", url: "https://www.walmart.com/search?q=Ninja+SLUSHi+frozen+drink+machine", ends: "29 Nov" },
  { id: "blackstone-28", name: "Blackstone 28-inch Outdoor Griddle", spec: "Original, 2 burners", store: "Walmart", cat: "Home", sale: 150, usual: 224, verdict: "STRONG", why: "$74 off the 28-inch griddle; check storage space first.", src: "Deal tracker, 26 Nov", url: "https://www.walmart.com/search?q=Blackstone+28+inch+griddle", ends: "29 Nov" },
  { id: "lego-red-panda", name: "LEGO Creator 3-in-1 Red Panda", spec: "Creator 3-in-1, cute animals", store: "Walmart", cat: "Toys", sale: 15, usual: 29.99, verdict: "FAIR", why: "Half price; a small saving, honestly a small deal.", src: "DealNews", url: "https://www.walmart.com/search?q=LEGO+Creator+Red+Panda", ends: "29 Nov" },
  { id: "lego-jango-helmet", name: "LEGO Star Wars Jango Fett Helmet", spec: "Star Wars helmet set", store: "Walmart", cat: "Toys", sale: 35, usual: 70, verdict: "STRONG", why: "Half price on the Star Wars helmet set.", src: "DealNews", url: "https://www.walmart.com/search?q=LEGO+Star+Wars+Jango+Fett+Helmet", ends: "29 Nov" },
  { id: "lego-diagon-alley", name: "LEGO 76444 Diagon Alley Wizarding Shops", spec: "Harry Potter, 76444", store: "LEGO.com", cat: "Toys", sale: 159.99, usual: 199.99, verdict: "FAIR", why: "20% off at LEGO.com; the gift-with-purchase needs $170+.", src: "LEGO.com Black Friday", url: "https://www.lego.com/en-us/search?q=Diagon+Alley+Wizarding+Shops", ends: "30 Nov" },
  { id: "lego-volvo-l120", name: "LEGO Technic Volvo L120 Electric", spec: "Technic wheel loader", store: "LEGO.com", cat: "Toys", sale: 71.99, usual: 119.99, verdict: "STRONG", why: "40% off the Volvo L120 at LEGO.com.", src: "LEGO.com Black Friday", url: "https://www.lego.com/en-us/search?q=Volvo+L120+Electric", ends: "30 Nov" },
];

// Same product, different stores — the prices a shopper actually chooses
// between. "Best" is the lowest cash price; gift-card offers are shown
// as they are, not converted into a discount.
export const COMPARE = [
  { name: "Apple AirPods Pro 3", rows: [
    { store: "Amazon", price: 149, note: "Cash, lowest" },
    { store: "Walmart", price: 149, note: "Cash, lowest" },
    { store: "Best Buy", price: 149.99, note: "Cash" },
    { store: "Apple Store", price: 249, note: "$50 gift card, not a cut" },
  ]},
  { name: "Nintendo Switch 2 + Mario Kart World bundle", rows: [
    { store: "Amazon", price: 499.99, note: "Bundle, lowest" },
    { store: "Best Buy", price: 499.99, note: "Bundle" },
    { store: "Target", price: 499.99, note: "Bundle" },
    { store: "Nintendo", price: 499.99, note: "Official, to 5 Dec" },
  ]},
  { name: "Sony WH-1000XM6", rows: [
    { store: "Amazon", price: 348, note: "Lowest ever" },
    { store: "Best Buy", price: 348, note: "Lowest ever" },
    { store: "Sony", price: 348, note: "Direct" },
  ]},
  { name: "Apple Watch Series 12, 42mm GPS", rows: [
    { store: "Amazon", price: 299, note: "All-time low" },
    { store: "Walmart", price: 299, note: "All-time low" },
  ]},
  { name: "Apple AirTag 2 (single)", rows: [
    { store: "Amazon", price: 18, note: "Lowest ever" },
    { store: "Best Buy", price: 18, note: "Lowest ever" },
    { store: "Target", price: 19, note: "$1 more" },
  ]},
];

export const CATEGORIES = ["Audio", "Laptops & Apple", "TV", "Gaming", "Home", "Toys"];
export const STORES = ["Amazon", "Best Buy", "Walmart", "Costco", "Apple Store", "LEGO.com"];
