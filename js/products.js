/* ============================================================
   PRODUCT DATA - real models, prices, brands and specs
   - Photos live in the images/ folder (images/<product-id>.jpg)
   ============================================================ */
var EXCHANGE_RATE = 4500;

var mainProducts = [
  {id:"air-fryer",       name:"Air fryer",       img:"images/air-fryer.jpg",       desc:"Crispy food with little oil", price:85,
   specs:["Capacity: 4.1–4.2 L","Power: 1400–1500 W","Rapid air circulation technology","Adjustable timer and temperature control"], brands:""},
  {id:"pressure-cooker", name:"Pressure cooker", img:"images/pressure-cooker.jpg", desc:"Cook meals in less time",     price:68,
   specs:["Capacity: 5.0–6.0 L","Multi-program electric or induction stainless steel","Safety pressure-release valve and lid lock","Keep-warm function"], brands:"Sunhouse (cookware maker)"},
  {id:"microwave",       name:"Microwave",       img:"images/microwave.jpg",       desc:"Heat and cook in minutes",    price:115,
   specs:["Capacity: 20–25 L","Microwave power: 800 W","Defrost and auto-cook presets","Child safety lock"], brands:"Panasonic"},
  {id:"electric-kettle", name:"Electric kettle", img:"images/electric-kettle.jpg", desc:"Boil water fast",             price:24,
   specs:["Capacity: 1.7 L","Power: 1800–2200 W","Auto shut-off and boil-dry protection","360° cordless swivel base"], brands:"Kangaroo"},
  {id:"blender",         name:"Blender",         img:"images/blender.jpg",         desc:"Smoothies, soups and sauces", price:44,
   specs:["Jar capacity: 1.5–1.9 L (1.0 L effective)","Power: 450 W","Stainless steel blades with pulse mode","Motor overheat protection"], brands:"Panasonic"}
];

var moreProducts = [
  {id:"food-processor", name:"Food processor", img:"images/food-processor.jpg", desc:"Chop, slice and mix quickly",     price:88,
   specs:["Bowl capacity: 1.5–2.1 L","Slicing, shredding, chopping & kneading attachments","Power: 650–700 W","2 speeds + pulse control"], brands:""},
  {id:"multi-cooker",   name:"Multi cooker",   img:"images/multi-cooker.jpg",   desc:"Several cooking modes in one",    price:95,
   specs:["Capacity: 4.0–5.0 L","Microcomputer / fuzzy logic cooking control","Stew, steam, soup, congee & slow-cook modes","24-hour preset timer"], brands:""},
  {id:"mini-fridge",    name:"Mini fridge",    img:"images/mini-fridge.jpg",    desc:"Compact cooling for small spaces",price:165,
   specs:["Capacity: 50–90 L","Direct cooling with chiller compartment","Low-noise energy-saving compressor","Adjustable thermostat and shelves"], brands:"Panasonic (refrigerators)"},
  {id:"indoor-grill",   name:"Indoor grill",   img:"images/indoor-grill.jpg",   desc:"Grill all year round",            price:65,
   specs:["Non-stick die-cast grill plate","Power: 1500–2000 W","Adjustable temperature dial","Removable oil drip tray"], brands:"Kangaroo (electric grills)"},
  {id:"toaster",        name:"Toaster",        img:"images/toaster.jpg",        desc:"Golden toast every morning",      price:32,
   specs:["2 wide bread slots","7–8 browning control levels","Defrost, reheat and cancel buttons","Removable crumb tray"], brands:""},
  {id:"rice-cooker",    name:"Rice cooker",    img:"images/rice-cooker.jpg",    desc:"Perfect rice, no watching",       price:48,
   specs:["Capacity: 1.8 L (up to 10 cups)","Power: 650–750 W","Non-stick coated inner pot","Automatic cook-to-keep-warm switch"], brands:"Panasonic, PowerPac"}
];

var categoryBrandMap = {
  "air-fryer":["Philips","Tefal"],
  "pressure-cooker":["Panasonic","Tefal","Sunhouse"],
  "microwave":["Panasonic","Sharp"],
  "electric-kettle":["Panasonic","Philips","Kangaroo"],
  "blender":["Panasonic","Philips"],
  "food-processor":["Philips","Panasonic"],
  "multi-cooker":["Panasonic","Tefal"],
  "mini-fridge":["Panasonic","Sharp"],
  "indoor-grill":["Philips","Tefal","Kangaroo"],
  "rice-cooker":["Panasonic","Philips","PowerPac","Sharp"],
  "toaster":["Philips","Panasonic"]
};

var brandPrices = {"Panasonic":1.08,"Philips":1.18,"Tefal":1.12,"Sharp":1.05,"Sunhouse":0.95,"Kangaroo":0.97,"PowerPac":0.92};

/* Real model numbers, verified specs, and accurate USD pricing per brand variant */
var brandSpecs = {
  "air-fryer-philips": {
    model: "HD9252/90", price: 118,
    specs: ["Capacity: 4.1 L (0.8 kg basket)","Power: 1400 W, Rapid Air technology","Digital touch screen with 7 presets","Keep-warm function & dishwasher-safe QuickClean basket"]
  },
  "air-fryer-tefal": {
    model: "EY4018", price: 109,
    specs: ["Capacity: 4.2 L XL (serves up to 6)","Power: 1500 W, 3D Air Pulse technology","Digital touchscreen with 8 automatic menus","60-minute timer with auto shut-off"]
  },
  "pressure-cooker-panasonic": {
    model: "SR-PG501", price: 115,
    specs: ["Capacity: 5.0 L electric pressure cooker","Power: 950 W, 70 kPa high-pressure cooking","6 auto-menu programs + 6-stage pressure control","Auto pressure-release valve & lid lock safety"]
  },
  "pressure-cooker-tefal": {
    model: "CY6018", price: 105,
    specs: ["Capacity: 6.0 L (Home Chef Smart Pro)","Power: 1000 W, 19 pre-set cooking programs","Spherical inner pot for even heat circulation","12 safety protection devices & 24-hr delay start"]
  },
  "pressure-cooker-sunhouse": {
    model: "SHD1552", price: 65,
    specs: ["Capacity: 5.0 L multi-function electric pressure cooker","Power: 900 W, 40–70 kPa operating pressure","Stainless steel outer body with thick non-stick inner pot","Automatic pressure relief & lid lock safety"]
  },
  "microwave-panasonic": {
    model: "NN-ST25JB", price: 112,
    specs: ["Capacity: 20 L solo microwave","Power: 800 W, 5 microwave power levels","9 auto-cook menus & Auto Defrost","255 mm glass turntable & child lock"]
  },
  "microwave-sharp": {
    model: "R-20A0(S)", price: 98,
    specs: ["Capacity: 20 L mechanical solo microwave","Power: 800 W, 5 power settings","35-minute timer with defrost function","Compact silver cabinet & easy-clean interior"]
  },
  "electric-kettle-panasonic": {
    model: "NC-GK1", price: 32,
    specs: ["Capacity: 1.7 L BPA-free body","Power: 1850–2200 W concealed heating element","Removable anti-scale spout filter & water level window","Auto shut-off & boil-dry protection"]
  },
  "electric-kettle-philips": {
    model: "HD9350/90", price: 39,
    specs: ["Capacity: 1.7 L brushed food-grade stainless steel","Power: 2200 W flat heating element","Micro-mesh filter captures limescale particles","Spring lid, pilot light & 360° pirouette base"]
  },
  "electric-kettle-kangaroo": {
    model: "KG17K1", price: 22,
    specs: ["Capacity: 1.7 L double-layer Inox 304 stainless steel","Power: 1800 W rapid-boil heating element","Strix controller with auto shut-off & boil-dry protection","360° cordless swivel base with cord storage"]
  },
  "blender-panasonic": {
    model: "MX-EX1011", price: 46,
    specs: ["Capacity: 1.0 L working (1.35 L max) lightweight plastic jug","Power: 450 W max locked motor + dry mill attachment","Stainless steel saber cutter blades","1 speed + pulse with thermal circuit breaker"]
  },
  "blender-philips": {
    model: "HR2041/10", price: 52,
    specs: ["Capacity: 1.9 L max (1.0 L effective) + grinder mill","Power: 450 W ProBlend 4-star stainless steel blade system","Crushes ice in 45 seconds with Pulse mode","Motor Thermo Protection (MTP) sensor & suction feet"]
  },
  "food-processor-philips": {
    model: "HR7310/00", price: 89,
    specs: ["Capacity: 2.1 L bowl (1.5 L working capacity)","Power: 700 W motor with 2 speeds + pulse","Includes S-blade, reversible slicing/shredding disc & kneading tool","Color-coded speed guide & dishwasher-safe accessories"]
  },
  "food-processor-panasonic": {
    model: "MK-F310", price: 108,
    specs: ["Capacity: 2.4 L max (1.5 L working) BPA-free bowl","Power: 800 W motor with 2 speeds + pulse","Includes 5 attachments (chopping, slicing, shredding, grating, whipping)","Safety lock system & suction rubber feet"]
  },
  "multi-cooker-panasonic": {
    model: "SR-DF181", price: 69,
    specs: ["Capacity: 1.8 L (10 cups) microcomputer multi-cooker","Power: 760 W, 4 auto menus (White Rice, Brown Rice, Porridge, Soup/Steam)","1.5 mm non-stick inner pan & steaming basket","Up to 5-hour keep-warm function"]
  },
  "multi-cooker-tefal": {
    model: "RK7321", price: 85,
    specs: ["Capacity: 1.8 L (10 cups) Easy Rice Plus","Power: 750 W with AI Smart Cooking technology","1.5 mm 4-layer spherical pot for even heating","8 cooking programs (steam, soup, congee, slow cook, reheat)"]
  },
  "mini-fridge-panasonic": {
    model: "NR-AF166S", price: 185,
    specs: ["Capacity: 152 L gross (compact single-door)","Direct cooling system with separate chiller box","Tempered glass shelves (100 kg load) & vegetable crisper","Energy-saving R600a refrigerant, low-noise operation"]
  },
  "mini-fridge-sharp": {
    model: "SJ-MB90-SL", price: 158,
    specs: ["Capacity: 90 L compact single-door bar fridge","Chiller compartment with ice cube tray","Mechanical temperature control & reversible door","Low-noise compressor, fits bedrooms, dorms & offices"]
  },
  "indoor-grill-philips": {
    model: "HD6307/70", price: 88,
    specs: ["Cooking surface: 300 × 370 mm ribbed & smooth non-stick plate","Power: 2000 W rapid heat-up element","5 adjustable temperature settings (70°C–230°C)","Sloped grill drains excess fat into integrated drip tray"]
  },
  "indoor-grill-tefal": {
    model: "GC241D", price: 95,
    specs: ["Cooking surface: 288 × 258 mm die-cast aluminum grill plates","Power: 2000 W multi-purpose panini & meat grill","Non-stick PTFE coating with large removable drip tray","Vertical storage & cool-touch handle"]
  },
  "indoor-grill-kangaroo": {
    model: "KG699G", price: 48,
    specs: ["Cooking surface: 470 × 270 mm flat & ribbed Korean BBQ grill plate","Power: 2000 W fast heating element","Diamond-pattern non-stick coating","5-level detachable thermostat & oil drainage slot"]
  },
  "rice-cooker-panasonic": {
    model: "SR-CEZ18", price: 54,
    specs: ["Capacity: 1.8 L (10 cups) jar rice cooker","Power: 650 W with micro-switch automatic cooking","Non-stick coated aluminum inner pan & steaming basket","Removable inner lid & 5-hour keep-warm"]
  },
  "rice-cooker-philips": {
    model: "HD3132/60", price: 62,
    specs: ["Capacity: 2.0 L (11 cups) Daily Collection rice cooker","Power: 650 W with Smart 3D heating system","5-layer golden non-stick & anti-scratch inner pot","48-hour automatic keep-warm function"]
  },
  "rice-cooker-powerpac": {
    model: "PPRC18", price: 38,
    specs: ["Capacity: 1.8 L (suitable for up to 8 people)","Power: 700 W, automatic cook-to-keep-warm switch","Teflon non-stick inner pot with food steamer tray","Includes measuring cup & rice paddle"]
  },
  "rice-cooker-sharp": {
    model: "KS-18ET", price: 49,
    specs: ["Capacity: 1.8 L jar-type electric rice cooker","Power: 600 W with 3-way warming (lid, side, bottom)","Non-stick poly-flon coated inner pot","Thermal fuse overheat protection & retractable cord"]
  },
  "toaster-philips": {
    model: "HD2581/00", price: 34,
    specs: ["2 large variable-width slots for thick or thin slices","Power: 830 W with 8 browning settings","Integrated bun warming rack, defrost & reheat modes","High-lift lever & removable crumb tray"]
  },
  "toaster-panasonic": {
    model: "NT-GP1", price: 29,
    specs: ["2-slot compact pop-up toaster","Power: 680 W with 5-level browning control dial","Cancel stop button & auto bread centering","Slide-out crumb tray & cool-touch exterior"]
  }
};

var brandImages = {};
