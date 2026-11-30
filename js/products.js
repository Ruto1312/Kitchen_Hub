/* ============================================================
   PRODUCT DATA - edit this file to change products, prices,
   brands and photos. No other file needs to change.
   - Photos live in the images/ folder (images/<product-id>.jpg)
   - Final price = base price x brand multiplier (brandPrices)
   ============================================================ */
/* CURRENCY: prices in this file are in US dollars.
   Shoppers can switch between MMK and USD. MMK = USD x EXCHANGE_RATE, rounded to 100 Ks.
   If your Google Sheet has a "Settings" tab, the rate written there is used instead,
   so you can change it without editing this file (see tracking/SETUP.md). */
var EXCHANGE_RATE = 4500;
var SAMPLE = "Sample details for demonstration. Replace with the real product's specifications.";
var mainProducts = [
  {id:"air-fryer",       name:"Air fryer",       img:"images/air-fryer.jpg",       desc:"Crispy food with little oil", price:89,
   specs:["Capacity: about 4–5 L","Power: about 1500 W","Digital timer and temperature control","Good for fries, chicken and vegetables"], brands:""},
  {id:"pressure-cooker", name:"Pressure cooker", img:"images/pressure-cooker.jpg", desc:"Cook meals in less time",     price:65,
   specs:["Capacity: about 5–6 L","Stainless steel body","Safety valve and locking lid","Works on gas and induction (check model)"], brands:"Sunhouse (cookware maker)"},
  {id:"microwave",       name:"Microwave",       img:"images/microwave.jpg",       desc:"Heat and cook in minutes",    price:120,
   specs:["Capacity: about 20–25 L","Power: about 800 W","Defrost and auto-cook presets","Child lock"], brands:"Panasonic"},
  {id:"electric-kettle", name:"Electric kettle", img:"images/electric-kettle.jpg", desc:"Boil water fast",             price:25,
   specs:["Capacity: about 1.7 L","Power: about 1800 W","Auto shut-off and boil-dry protection","Cordless base"], brands:"Kangaroo"},
  {id:"blender",         name:"Blender",         img:"images/blender.jpg",         desc:"Smoothies, soups and sauces", price:45,
   specs:["Jar: about 1.5 L","Power: about 500 W","Multiple speeds and pulse","Removable blades for cleaning"], brands:"Panasonic"}
];
var moreProducts = [
  {id:"food-processor", name:"Food processor", img:"images/food-processor.jpg", desc:"Chop, slice and mix quickly",     price:75,
   specs:["Bowl: about 1.5–2 L","Slicing, shredding and chopping discs","Power: about 600 W","Dishwasher-safe parts (check model)"], brands:""},
  {id:"multi-cooker",   name:"Multi cooker",   img:"images/multi-cooker.jpg",   desc:"Several cooking modes in one",    price:110,
   specs:["Capacity: about 5 L","Modes: pressure cook, steam, saute, slow cook","Keep-warm function","Preset programs"], brands:""},
  {id:"mini-fridge",    name:"Mini fridge",    img:"images/mini-fridge.jpg",    desc:"Compact cooling for small spaces",price:180,
   specs:["Capacity: about 50–90 L","Small freezer compartment","Low noise","Fits dorms, offices and small kitchens"], brands:"Panasonic (refrigerators)"},
  {id:"indoor-grill",   name:"Indoor grill",   img:"images/indoor-grill.jpg",   desc:"Grill all year round",            price:70,
   specs:["Non-stick grill plates","Power: about 1500 W","Adjustable temperature","Drip tray for easy cleaning"], brands:"Kangaroo (electric grills)"},
  {id:"toaster",        name:"Toaster",        img:"images/toaster.jpg",        desc:"Golden toast every morning",      price:30,
   specs:["2 slots","Browning control dial","Defrost and cancel buttons","Removable crumb tray"], brands:""},
  {id:"rice-cooker",    name:"Rice cooker",    img:"images/rice-cooker.jpg",    desc:"Perfect rice, no watching",       price:55,
   specs:["Capacity: about 1.8 L","Keep-warm function","Steamer tray included","Non-stick inner pot"], brands:"Panasonic, PowerPac"},
  {id:"frying-pan",     name:"Non-stick frying pan", img:"images/frying-pan.jpg", desc:"Everyday pan at a low price",   price:6,
   specs:["Diameter: about 26 cm","Non-stick surface","Heat-resistant handle"], brands:"Sunhouse, Elmich"}
];

/* Which brands are sold for each category (2 to 4 brands each - they appear
   as slices in the round brand picker), and the price multiplier per brand */
var categoryBrandMap = {
  "air-fryer":["Philips","Tefal","Sunhouse"],
  "pressure-cooker":["Philips","Tefal","Sunhouse"],
  "microwave":["Panasonic","Sharp"],
  "electric-kettle":["Panasonic","Philips","Kangaroo"],
  "blender":["Panasonic","Philips"],
  "food-processor":["Panasonic"],
  "multi-cooker":["Panasonic","Tefal"],
  "mini-fridge":["Panasonic","Sharp"],
  "indoor-grill":["Kangaroo"],
  "rice-cooker":["Panasonic","Philips","Sunhouse","Sharp"],
  "toaster":["Philips","Panasonic"],
  "frying-pan":["Sunhouse","Elmich"]
};
var brandPrices = {"Panasonic":1.08,"Philips":1.18,"Tefal":1.12,"Sharp":1.05,"Sunhouse":0.95,"Kangaroo":0.97,"PowerPac":0.92,"Elmich":1};

/* BRAND PHOTOS (optional): give one brand's product its own photo.
   Key = "<category-id>-<brand in lowercase>". Any product not listed here
   uses the category photo. Example:
   "air-fryer-philips": "images/air-fryer-philips.webp",                  */
var brandImages = {
  "air-fryer-philips": "images/air-fryer-philips.webp",
  "air-fryer-tefal": "images/air-fryer-tefal.jpg",
  "pressure-cooker-tefal": "images/pressure-cooker-tefal.jpg",
  "electric-kettle-philips": "images/electric-kettle-philips.jpg",
  "electric-kettle-kangaroo": "images/electric-kettle-kangaroo.jpg",
  "rice-cooker-sharp": "images/rice-cooker-sharp.jpg",
  "microwave-sharp": "images/microwave-sharp.jpg",
  "pressure-cooker-sunhouse": "images/pressure-cooker-sunhouse.jpg",
  "pressure-cooker-philips": "images/pressure-cooker-philips.jpg",
  "microwave-panasonic": "images/microwave-panasonic.jpg",
  "electric-kettle-panasonic": "images/electric-kettle-panasonic.jpg",
  "rice-cooker-panasonic": "images/rice-cooker-panasonic.jpg",
  "rice-cooker-philips": "images/rice-cooker-philips.jpg",
  "rice-cooker-sunhouse": "images/rice-cooker-sunhouse.jpg",
  "blender-panasonic": "images/blender-panasonic.png",
  "blender-philips": "images/blender-philips.jpg",
  "frying-pan-sunhouse": "images/frying-pan-sunhouse.jpg",
  "frying-pan-elmich": "images/frying-pan-elmich.jpg",
  "toaster-philips": "images/toaster-philips.jpg",
  "indoor-grill-kangaroo": "images/indoor-grill-kangaroo.jpg",
  "air-fryer-sunhouse": "images/air-fryer-sunhouse.jpg",
  "food-processor-panasonic": "images/food-processor-panasonic.webp",
  "toaster-panasonic": "images/toaster-panasonic.jpg"
};


/* ============================================================
   REAL MODELS (verified from Vietnamese retail listings, Nov 2026)
   Key = "<category-id>-<brand in lowercase>". Any brand not listed
   here still shows the sample data above, with a "sample" note.
   - vnd = Vietnam retail price in dong. USD = vnd / VND_PER_USD,
     MMK = USD x EXCHANGE_RATE (set at the top of this file).
   - To add a model: copy one block, change the key and the values.
   ============================================================ */
var VND_PER_USD = 26000;
var realModels = {
  "air-fryer-philips": {
    model:"HD9252/90 (3000 Series Airfryer L)", vnd:2025000,
    specs:["Capacity: 4.1 L pan, 0.8 kg basket (about 4 portions)","Power: 1400 W, Rapid Air technology","Digital LED display with time and temperature control","Auto shut-off, cool-wall housing, dishwasher-safe basket","Size: 36 x 26.4 x 29.5 cm, weight 4.55 kg"],
    specsMy:["ပမာဏ - အိုး ၄.၁ လီတာ၊ ခြင်းတောင်း ၀.၈ ကီလို (လူ ၄ ယောက်စာခန့်)","ပါဝါ - ၁၄၀၀ ဝပ်၊ Rapid Air နည်းပညာ","အချိန်နှင့် အပူချိန်ထိန်း ဒစ်ဂျစ်တယ် LED ဖန်သားပြင်","အလိုအလျောက် ပိတ်ခြင်း၊ ပူမလောင်သော ကိုယ်ထည်၊ ပန်းကန်ဆေးစက်ဖြင့် ဆေးနိုင်သော ခြင်းတောင်း","အရွယ်အစား - ၃၆ x ၂၆.၄ x ၂၉.၅ စင်တီမီတာ၊ ၄.၅၅ ကီလိုဂရမ်"] },
  "air-fryer-tefal": {
    model:"EY201815 (Easy Fry, 4.2 L)", vnd:1600000,
    specs:["Capacity: 4.2 L, fits a whole chicken of about 1.2 kg","Power: 1500 W with 360° hot air","Timer up to 60 minutes, temperature 80–200 °C","Knob controls, auto shut-off when cooking is done","Non-stick stainless steel pot, easy to clean"],
    specsMy:["ပမာဏ - ၄.၂ လီတာ၊ ကြက်တစ်ကောင်လုံး (၁.၂ ကီလိုခန့်) ထည့်နိုင်","ပါဝါ - ၁၅၀၀ ဝပ်၊ ၃၆၀° လေပူလည်ပတ်မှု","အချိန်မှတ် ၆၀ မိနစ်အထိ၊ အပူချိန် ၈၀–၂၀၀ ဒီဂရီစင်တီဂရိတ်","လှည့်ခလုတ်ဖြင့် ထိန်းချုပ်၊ ချက်ပြီးလျှင် အလိုအလျောက် ပိတ်","မကပ်သော စတီးလ်အိုး၊ သန့်ရှင်းရလွယ်"] },
  "electric-kettle-philips": {
    model:"HD9350/90 (Daily Collection)", vnd:960000,
    specs:["Capacity: 1.7 L","Power: 1850–2200 W","304 stainless steel body, Strix control base","Auto shut-off on overload and boil-dry protection","Limescale filter at the spout, water level window"],
    specsMy:["ပမာဏ - ၁.၇ လီတာ","ပါဝါ - ၁၈၅၀–၂၂၀၀ ဝပ်","၃၀၄ သံမဏိ ကိုယ်ထည်၊ Strix ထိန်းချုပ်သည့် အခြေခံ","ပါဝါလွန်ကဲလျှင် အလိုအလျောက် ပိတ်ခြင်းနှင့် ရေခန်းကာကွယ်မှု","ပါးစပ်တွင် ထုံးခဲစစ်ထုတ်ကွက်၊ ရေအဆင့်ကြည့်ပြတင်းပေါက်"] },
  "electric-kettle-kangaroo": {
    model:"KG353 (1.7 L)", vnd:590000,
    specs:["Capacity: 1.7 L","Power: 1800 W","304 stainless steel body"],
    specsMy:["ပမာဏ - ၁.၇ လီတာ","ပါဝါ - ၁၈၀၀ ဝပ်","၃၀၄ သံမဏိ ကိုယ်ထည်"] },
  "rice-cooker-sharp": {
    model:"KS-COM183MV-WH (1.8 L)", vnd:1520000,
    specs:["Capacity: 1.8 L electronic rice cooker","Removable inner pot for easy washing","Size: 24.8 x 24.8 x 33.5 cm, weight 3.4 kg"],
    specsMy:["ပမာဏ - ၁.၈ လီတာ အီလက်ထရွန်နစ် ထမင်းပေါင်းအိုး","ဆေးကြောရလွယ်သော ဖြုတ်နိုင်သည့် အတွင်းအိုး","အရွယ်အစား - ၂၄.၈ x ၂၄.၈ x ၃၃.၅ စင်တီမီတာ၊ ၃.၄ ကီလိုဂရမ်"] },
  "microwave-sharp": {
    model:"R-205VN(S) (20 L)", vnd:1790000,
    specs:["Capacity: 20 L, microwave only (no grill)","Power: 800 W","Knob controls with Vietnamese labels","Timer up to 35 minutes"],
    specsMy:["ပမာဏ - ၂၀ လီတာ၊ မိုက်ခရိုဝေ့ဖ်သာ (အကင်မပါ)","ပါဝါ - ၈၀၀ ဝပ်","ဗီယက်နမ်ဘာသာ ညွှန်ကြားချက်ပါသော လှည့်ခလုတ်များ","အချိန်မှတ် ၃၅ မိနစ်အထိ"] }
  ,"pressure-cooker-tefal": {
    model:"CY601868 (6 L electric)", vnd:1990000,
    specs:["Capacity: 6 L, suits a family of 4–6 people","Power: 1000 W","Non-stick aluminium alloy inner pot, heat-insulating plastic outer body","Touch control panel and automatic pressure-release valve","Also keeps food warm, steams and fries"],
    specsMy:["ပမာဏ - ၆ လီတာ၊ လူ ၄–၆ ယောက်ရှိသော မိသားစုအတွက် သင့်တော်","ပါဝါ - ၁၀၀၀ ဝပ်","မကပ်သော အလူမီနီယမ်သတ္တုစပ် အတွင်းအိုး၊ အပူကာကွယ်သော ပလတ်စတစ် ပြင်ပကိုယ်ထည်","ထိတွေ့ထိန်းချုပ်ခလုတ်နှင့် ဖိအားအလိုအလျောက် ထုတ်ပေးသော အဆို့ရှင်","အပူထိန်းခြင်း၊ ပေါင်းခြင်းနှင့် ကြော်ခြင်းလည်း လုပ်နိုင်"] },
  "pressure-cooker-sunhouse": {
    model:"SHD1657 (6 L electric)", vnd:1590000,
    specs:["Capacity: 6 L","Power: 1000 W","Aluminium alloy inner pot, simple knob control","Automatic pressure-reduction safety system","Keep-warm function"],
    specsMy:["ပမာဏ - ၆ လီတာ","ပါဝါ - ၁၀၀၀ ဝပ်","အလူမီနီယမ်သတ္တုစပ် အတွင်းအိုး၊ လှည့်ခလုတ်ဖြင့် ရိုးရှင်းစွာ ထိန်းချုပ်","ဖိအားကို အလိုအလျောက် လျှော့ချပေးသော ဘေးကင်းရေးစနစ်","အပူထိန်းသိမ်းမှု လုပ်ဆောင်ချက်"] },
  "pressure-cooker-philips": {
    model:"HD2237/66 (6 L electric)", vnd:3050000,
    specs:["Capacity: 6 L","Type: electric pressure cooker from Philips (Netherlands)"],
    specsMy:["ပမာဏ - ၆ လီတာ","အမျိုးအစား - Philips (နယ်သာလန်) လျှပ်စစ် ဖိအားအိုး"] },
  "microwave-panasonic": {
    model:"NN-SM33NBYUE (25 L)", vnd:2910000,
    specs:["Capacity: 25 L","Type: microwave only (no grill)","Brand: Panasonic, Japan"],
    specsMy:["ပမာဏ - ၂၅ လီတာ","အမျိုးအစား - မိုက်ခရိုဝေ့ဖ်သာ (အကင်မပါ)","တံဆိပ် - Panasonic (ဂျပန်)"] },
  "electric-kettle-panasonic": {
    model:"NC-K301SRA (1.7 L)", vnd:919000,
    specs:["Capacity: 1.7 L","Stainless steel outer body and inner pot","Removable scale filter at the spout","Clear water-level window"],
    specsMy:["ပမာဏ - ၁.၇ လီတာ","သံမဏိ ပြင်ပကိုယ်ထည်နှင့် အတွင်းအိုး","ပါးစပ်တွင် ဖြုတ်နိုင်သော ထုံးခဲစစ်ထုတ်ကွက်","ရေအဆင့်ကြည့်ရန် ကြည်လင်သော ပြတင်းပေါက်"] },
  "rice-cooker-panasonic": {
    model:"SR-MVN18FRAX (1.8 L)", vnd:1199000,
    specs:["Capacity: 1.8 L","Type: simple mechanical (one-switch) cooker","Lock-on lid"],
    specsMy:["ပမာဏ - ၁.၈ လီတာ","အမျိုးအစား - ခလုတ်တစ်ခုတည်းဖြင့် အသုံးပြုသော စက်ပိုင်းဆိုင်ရာ ထမင်းပေါင်းအိုး","သော့ခတ်ရသော အဖုံး"] },
  "rice-cooker-philips": {
    model:"HD3132/66 (2 L)", vnd:1690000,
    specs:["Capacity: 2 L","Lock-on lid design"],
    specsMy:["ပမာဏ - ၂ လီတာ","သော့ခတ်ရသော အဖုံးဒီဇိုင်း"] },
  "rice-cooker-sunhouse": {
    model:"SHD8903 (1.8 L)", vnd:2050000,
    specs:["Capacity: 1.8 L electronic rice cooker","Touch and button controls with a display"],
    specsMy:["ပမာဏ - ၁.၈ လီတာ အီလက်ထရွန်နစ် ထမင်းပေါင်းအိုး","ထိတွေ့နှင့် ခလုတ်ထိန်းချုပ်မှု၊ ဖန်သားပြင်ပါ"] },
  "blender-panasonic": {
    model:"MX-MG53C1CRA (1.5 L, 3 jars)", vnd:1690000,
    specs:["Large 1.5 L jar for smoothies and small ice (about 250 g of ice cubes)","3 jars: one plastic and two heat-resistant glass","Meat jar for fresh meat and fish (about 200 g)","Brand: Panasonic, Japan"],
    specsMy:["ဖျော်ရည်နှင့် ရေခဲအတုံးငယ်များ (ရေခဲအတုံး ၂၅၀ ဂရမ်ခန့်) အတွက် ၁.၅ လီတာ ကြီးသော ခွက်","ခွက် ၃ လုံး - ပလတ်စတစ် ၁ လုံးနှင့် အပူခံ ဖန်ခွက် ၂ လုံး","အသားနှင့် ငါးအစိမ်း (၂၀၀ ဂရမ်ခန့်) ကြိတ်ရန် အသားခွက်","တံဆိပ် - Panasonic (ဂျပန်)"] },
  "blender-philips": {
    model:"HR3041/00 (1.5 L glass jar)", vnd:2690000,
    specs:["Power: 1200 W","1.5 L glass jar, easy to clean","Includes a stirring rod for thick mixtures"],
    specsMy:["ပါဝါ - ၁၂၀၀ ဝပ်","သန့်ရှင်းရလွယ်သော ၁.၅ လီတာ ဖန်ခွက်","ပျစ်သော ရောစပ်မှုများအတွက် မွှေရန်တုတ် ပါဝင်"] },
  "frying-pan-sunhouse": {
    model:"SHS26 (26 cm)", vnd:90000,
    specs:["Diameter: 26 cm, a good size for stir-frying","Non-stick surface","Sturdy handle"],
    specsMy:["အချင်း ၂၆ စင်တီမီတာ၊ ဟင်းချက်ရန် သင့်တော်သော အရွယ်","မကပ်သော မျက်နှာပြင်","ခိုင်ခံ့သော လက်ကိုင်"] },
  "frying-pan-elmich": {
    model:"Smartcook SM5962LY26 (26 cm)", vnd:140000,
    specs:["Diameter: 26 cm","Non-stick aluminium pan","Induction-compatible base"],
    specsMy:["အချင်း ၂၆ စင်တီမီတာ","မကပ်သော အလူမီနီယမ် ဒယ်အိုး","Induction မီးဖိုတွင် သုံးနိုင်သော အောက်ခြေ"] }
  ,"toaster-philips": {
    model:"HD2637/90 (Viva Collection, 2 slots)", vnd:1170000,
    specs:["2 wide slots for thick or thin bread","Power: about 900–1000 W","7 browning levels, plus reheat, defrost and cancel buttons","Bun-warming rack, removable crumb tray","Auto shut-off protection, heat-insulated metal and plastic body"],
    specsMy:["ပေါင်မုန့်ထူ၊ပါး ထည့်နိုင်သော ကျယ်ဝန်းသည့် အပေါက် ၂ ပေါက်","ပါဝါ - ၉၀၀–၁၀၀၀ ဝပ်ခန့်","ကင်အဆင့် ၇ ဆင့်၊ ပြန်နွေး၊ အေးခဲမှုဖြေနှင့် ပယ်ဖျက်ခလုတ်များ","ပေါင်မုန့်လုံးနွေးရန် ဂရစ်နှင့် ဖြုတ်နိုင်သော အမှုန့်ခံဗန်း","အလိုအလျောက် ပိတ်သည့် ကာကွယ်မှု၊ အပူကာကွယ်ထားသော သတ္တုနှင့် ပလတ်စတစ် ကိုယ်ထည်"] },
  "indoor-grill-kangaroo": {
    model:"KG18EG3 (electric grill)", vnd:580000,
    specs:["Type: electric table grill from Kangaroo (Vietnam)","Cooks indoors with no charcoal and little smoke"],
    specsMy:["အမျိုးအစား - Kangaroo (ဗီယက်နမ်) လျှပ်စစ် စားပွဲတင် အကင်စက်","မီးသွေးမလိုဘဲ အိမ်တွင်းတွင် မီးခိုးနည်းစွာ ကင်နိုင်"] }
  ,"air-fryer-sunhouse": {
    model:"", vnd:1480979,
    specs:["Air fryer from Sunhouse (Vietnam)","Cooks with hot air, using little or no oil"],
    specsMy:["Sunhouse (ဗီယက်နမ်) လေကြော်စက်","ဆီအနည်းငယ် သို့မဟုတ် ဆီမလိုဘဲ ပူသောလေဖြင့် ချက်ပြုတ်သည်"] },
  "food-processor-panasonic": {
    model:"", vnd:1860000,
    specs:["Food processor from Panasonic (Japan)","For chopping, slicing and mixing food"],
    specsMy:["Panasonic (ဂျပန်) အစားအစာ ကြိတ်စက်","အစားအစာများကို လှီးဖြတ်ရန်၊ ပါးပါးလှီးရန်နှင့် ရောနှောရန်"] },
  "toaster-panasonic": {
    model:"", vnd:1767600,
    specs:["Bread toaster from Panasonic (Japan)","For toasting bread at breakfast"],
    specsMy:["Panasonic (ဂျပန်) ပေါင်မုန့်ကင်စက်","နံနက်စာအတွက် ပေါင်မုန့်ကင်ရန်"] }
};


/* Categories we cannot deliver yet are hidden from the shop (they only have sample data).
   Remove an id from this list once it has real products, and it comes back. */
var HIDDEN_CATEGORIES = ["multi-cooker", "mini-fridge"];
