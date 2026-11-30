/* ============================================================
   SHOP INFORMATION - fill in your real details here.
   Anything left empty ("") is simply not shown on the website.
   Each text has an English (en) and a Burmese (my) version.
   ============================================================ */
var SHOP = {
  /* Ways a customer can pay. The first one is the default in the order form. */
  payments: [
    { id: "cod", en: "Pay when you receive the order (cash on delivery)", my: "ပစ္စည်းလက်ခံရရှိချိန်တွင် ငွေသားဖြင့် ပေးချေ" }
    /* add more, for example:
    ,{ id: "bank", en: "Bank transfer (KBZ / CB / AYA)", my: "ဘဏ်မှ ငွေလွှဲ" } */
  ],

  /* Delivery details (leave empty until confirmed) */
  deliveryTime: { en: "", my: "" },   // e.g. "7-10 days after your order is confirmed"
  deliveryFee:  { en: "", my: "" },   // e.g. "Delivery fee is shown when we call you"
  warranty:     { en: "", my: "" },   // e.g. "Brand warranty as stated on each product"

  /* Customer support */
  support: {
    phone: "",      // e.g. "09 123 456 789"
    viber: "",
    telegram: "",
    facebook: "",   // full link, e.g. "https://facebook.com/yourpage"
    email: "",
    hours: { en: "", my: "" }   // e.g. "Every day, 9:00-18:00 (Myanmar time)"
  },

  /* Delivery limits customers should know about */
  limits: [
    { en: "Products come from Vietnam, so delivery takes longer than buying in a local shop.",
      my: "ပစ္စည်းများကို ဗီယက်နမ်မှ ယူဆောင်လာသဖြင့် ဒေသတွင်းဆိုင်မှ ဝယ်ယူခြင်းထက် ပို့ဆောင်ချိန် ပိုကြာပါသည်။" }
  ]
};
