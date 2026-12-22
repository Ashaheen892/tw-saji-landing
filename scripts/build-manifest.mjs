import fs from "node:fs";
import { applyLandingExtras } from "./landing-extras.mjs";

const L = (ar, en) => ({ ar, en });
const KEY = {
  schemeAuto: "91b2ba13-1402-43d1-b502-154406fa0a72",
  schemeLight: "911c3937-606d-4425-bd43-e060d2526fa7",
  schemeDark: "0bf6eb3e-35f6-4339-83a8-ea5b2a22f320",
  sideStart: "df37e944-3141-483b-9f38-13faff32b7b4",
  sideEnd: "6463848d-17b1-4185-8b61-efcd8ecaa027",
  stars5: "8ad0649e-c61a-4dcd-bba7-f7217399d9b8",
  stars4: "6da1be6c-7063-4574-8fa1-04ffcf20a08f",
  stars3: "141f6e35-d6ae-41f8-a388-f3152885195b",
  titlePlain: "e27e11eb-74df-43ef-be56-5f0256f91854",
  titleHairline: "370ff065-d7d7-4d34-8861-5389d26c81dc",
  titleBrackets: "348927b7-2ae0-49e5-a21d-95a01188fe38",
  titleTicket: "81d5c9e1-a6c3-4f3d-adbb-5dc35c00d167",
  alignCenter: "4f0c2a18-6b7d-4e21-8a55-9c1d3e7b2f04",
  alignStart: "8e1b6c30-2a94-4d7f-b163-5f8a0c2d9e17",
  modeLight: "1a9e4c72-5d30-4b88-9f21-6c3e8a0b7d45",
  modeDark: "6c2d8f14-9a70-4e35-81b6-3d5f0a9c2e78",
  modeSystem: "9b7e1a26-4c58-4f90-a2d3-8e6b1c0f5a34",
  annMove: "c3a91e70-4b28-4f6a-9d15-2e8b7c0a4f61",
  annStill: "d4b02f81-5c39-4a7b-8e26-3f9c8d1b5a72",
  videoBeside: "a7c3e1d4-2b58-4f90-8a16-5d9e0c3b7f21",
  videoStack: "b8d4f2e5-3c69-4a01-9b27-6e0f1d4c8a32",
  videoCover: "c9e5a3f6-4d70-4b12-8c38-7f1a2e5d9b43",
  frameWide: "d0f6b4a7-5e81-4c23-9d49-8a2b3f6e0c54",
  frameStory: "e1a7c5b8-6f92-4d34-8e50-9b3c4a7f1d65",
  frameSquare: "f2b8d6c9-7a03-4e45-9f61-0c4d5b8a2e76",
  framePortrait: "a3c9e7d0-8b14-4f56-8a72-1d5e6c9b3f07",
  fitCover: "b4d0f8e1-9c25-4a67-9b83-2e6f7d0c4a18",
  fitContain: "c5e1a9f2-0d36-4b78-8c94-3f7a8e1d5b29",
  playClick: "d6f2b0a3-1e47-4c89-9d05-4a8b9f2e6c30",
  playAuto: "e7a3c1b4-2f58-4d90-8e16-5b9c0a3f7d41",
  reelStar5: "7c1e9a20-4b63-4d85-8f17-2a6c0d9e5b41",
  reelStar4: "8d2f0b31-5c74-4e96-9a28-3b7d1e0f6c52",
  reelStar3: "9e3a1c42-6d85-4fa7-8b39-4c8e2f1a7d63",
  dockStart: "a4c8e1b2-3d56-4f78-9a01-2b3c4d5e6f70",
  dockEnd: "b5d9f2c3-4e67-4a89-8b12-3c4d5e6f7081",
};

const text = (id, label, value, o = {}) => ({
  id,
  type: "string",
  format: o.format || "text",
  label,
  icon: o.icon || "sicon-format-text-alt",
  multilanguage: o.multilang !== false,
  required: false,
  description: o.desc ?? null,
  minLength: 0,
  maxLength: o.max ?? (o.format === "textarea" ? 500 : 180),
  value,
});
const area = (id, label, value, desc = null) => text(id, label, value, { format: "textarea", icon: "sicon-paragraph", desc, max: 500 });
const color = (id, label, value = "", desc = null) => ({
  id, type: "string", format: "color", inputType: "color", label, icon: "sicon-format-fill", required: false, description: desc, value,
});
const sw = (id, label, value, desc = null) => ({
  id, type: "boolean", format: "switch", label, icon: "sicon-toggle-off", required: false, description: desc, value, selected: value,
});
const px = (id, width) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;
const SHIRT = px(22441297, 1400);
const RACK = px(17281873, 1400);
const LAYERS = px(17293343, 1400);
const SHOP = px(37080685, 1800);
const SEW = px(3738088, 1400);
const TEE = px(17492498, 1400);
const DRESS = px(5191435, 1400);
const LOOK = "https://videos.pexels.com/video-files/8322527/8322527-hd_2048_1080_25fps.mp4";
const REEL_MIRROR = "https://videos.pexels.com/video-files/5585950/5585950-sd_360_640_30fps.mp4";
const REEL_ADJUST = "https://videos.pexels.com/video-files/8788548/8788548-sd_360_640_25fps.mp4";
const REEL_SUIT = "https://videos.pexels.com/video-files/5586005/5586005-sd_360_640_30fps.mp4";
const image = (id, label, desc, value = "") => ({
  id, type: "string", format: "image", label, icon: "sicon-image", required: false, description: desc, value,
});
/** A plain text field: Salla's url format rejects in-page links such as #rw-chapters and blocks saving. */
const url = (id, label, value = "", desc = null) => ({
  id, type: "string", format: "text", label, icon: "sicon-link", multilanguage: false, required: false,
  description: desc || "رابط داخل الصفحة مثل #rw-chapters، أو رابط كامل يبدأ بـ https.",
  minLength: 0, maxLength: 500, value,
});
const icon = (id, label, value) => ({
  id, type: "string", format: "icon", label, icon: "sicon-star2", required: false, value,
});
const opt = (value, label, key) => ({ label, value, key });
const drop = (id, label, options, selected, desc = null) => {
  const opts = options.map(([value, name, key]) => opt(value, name, key));
  const picked = opts.filter((item) => item.value === selected);
  return {
    id, type: "items", format: "dropdown-list", source: "Manual", label, icon: "sicon-list",
    required: false, description: desc, options: opts, selected: picked, value: picked,
  };
};
const line = (id) => ({ id, type: "static", format: "line" });
const num = (id, label, value, min, max, desc = null) => ({
  id, type: "number", format: "number", inputType: "number", label, icon: "sicon-calculator",
  required: false, description: desc, minimum: min, maximum: max, value,
});
const scheme = (selected = "auto") => drop(
  "color_scheme",
  "وضع الألوان",
  [["auto", "تلقائي (فاتح)", KEY.schemeAuto], ["light", "فاتح دائماً", KEY.schemeLight], ["dark", "داكن دائماً", KEY.schemeDark]],
  selected,
  "التلقائي يعرض القسم فاتحاً. اختر داكن دائماً لقسم بلون داكن.",
);
const products = (id, label, desc) => ({
  id, type: "items", format: "dropdown-list", source: "products", label, icon: "sicon-box",
  placeholder: "ابحث عن منتج", required: false, description: desc,
  options: [], selected: [], value: [], searchable: true, multichoice: false,
});
const collection = (id, itemLabel, fields, value, min, max) => ({
  id, type: "collection", format: "collection", required: min > 0, minLength: min, maxLength: max,
  item_label: itemLabel,
  fields: fields.map((field) => ({ ...field, id: String(field.id).includes(".") ? field.id : `${id}.${field.id}` })),
  value: value.map((row) => {
    const out = {};
    for (const [key, val] of Object.entries(row)) out[key.startsWith(`${id}.`) ? key : `${id}.${key}`] = val;
    return out;
  }),
});
const titleStyle = (selected = "hairline") => drop(
  "title_style",
  "شكل العنوان",
  [
    ["plain", "عنوان فقط", KEY.titlePlain],
    ["hairline", "خط قصير", KEY.titleHairline],
    ["brackets", "قوسان", KEY.titleBrackets],
    ["ticket", "بطاقة", KEY.titleTicket],
  ],
  selected,
);
const picked = (value, label, key) => [opt(value, label, key)];
const ctaHint = "في صفحة منتج يفتح الشراء السريع. في صفحة العروض يتبع رابط زر الصفحة، أو هذا الرابط إن وضعته.";

const components = [
  {
    title: "صف الوعود",
    icon: "sicon-shield-check",
    name: "promise-row",
    key: "8fbd923a-1db0-4e50-916c-dbe4643aaa01",
    image: "",
    props: { "min-height": "180px" },
    fields: [
      text("kicker", "سطر صغير", L("", "")),
      text("title", "العنوان", L("", "")),
      text("subtitle", "وصف قصير", L("", "")),
      collection("items", "وعد", [
        icon("icon", "الأيقونة", "sicon-shield-check"),
        text("title", "الوعد", L("شحن واضح", "Clear shipping")),
        text("note", "سطر توضيحي", L("مدة الوصول مكتوبة قبل الدفع", "The arrival window is written before checkout")),
      ], [
        { icon: "sicon-shipping-fast", title: L("مقاس مكتوب", "The size is written"), note: L("جدول المقاسات قبل الدفع", "The size chart is shown before checkout") },
        { icon: "sicon-shield-check", title: L("قماش مذكور", "The fabric is named"), note: L("كتان، ووزنه بجانب المقاس", "Linen, and its weight sits beside the size") },
        { icon: "sicon-rotate", title: L("استبدال المقاس", "A size exchange"), note: L("خلال ١٤ يوماً إن اختلف المقاس", "Within 14 days if the size is off") },
        { icon: "sicon-time", title: L("تجهيز واضح", "Clear dispatch"), note: L("مدة تجهيز القطعة قبل الطلب", "The making time is written before the order") },
      ], 1, 4),
      color("bg_color", "لون الخلفية"),
      scheme(),
    ],
  },
  {
    title: "لقطتان",
    icon: "sicon-image",
    name: "detail-duo",
    key: "96bb3b61-2bdc-4a39-b401-ee3ab1497a1d",
    image: "",
    props: { "min-height": "460px" },
    fields: [
      text("kicker", "سطر صغير", L("عن قرب", "Up close")),
      text("title", "العنوان", L("القميص، ثم الطبقات", "The shirt, then the layers")),
      text("subtitle", "وصف قصير", L("لقطة للقميص على العلاقة، ولقطة للطبقة التي فوقه.", "One frame of the shirt on the hanger, and one of the layer over it.")),
      line("dd-a"),
      image("image_a", "الصورة الأولى", "المقاس المقترح 1200×1500 بكسل.", SHIRT),
      text("alt_a", "وصف الصورة الأولى", L("قميص كتان فاتح بأزرار ظاهرة", "A light linen shirt with visible buttons")),
      text("title_a", "عنوان اللقطة الأولى", L("القميص", "The shirt")),
      area("text_a", "نص اللقطة الأولى", L("أزرار ظاهرة وجيب صدر، ونسيج الكتان يبين عن قرب.", "Visible buttons and a chest pocket, and the linen weave shows up close.")),
      line("dd-b"),
      image("image_b", "الصورة الثانية", "المقاس المقترح 1000×1300 بكسل.", LAYERS),
      text("alt_b", "وصف الصورة الثانية", L("جاكيت فوق قميص وربطة", "A jacket over a shirt and a tie")),
      text("title_b", "عنوان اللقطة الثانية", L("الطبقة", "The layer")),
      area("text_b", "نص اللقطة الثانية", L("القميص يبقى تحت الطبقة، والياقة لا تتحرك من مكانها.", "The shirt stays under the layer, and the collar does not shift.")),
      color("bg_color", "لون الخلفية"),
      scheme(),
    ],
  },
  {
    title: "الصفحة الأخيرة (دعوة الختام)",
    icon: "sicon-megaphone",
    name: "closing-page",
    key: "df171afb-b40e-4933-93ae-38e480e6bf60",
    image: "",
    props: { "min-height": "320px" },
    fields: [
      text("kicker", "سطر صغير", L("القرار الأخير", "The last decision")),
      text("title", "العنوان", L("اطلب القميص اليوم، ويصلك خلال يومين", "Order the shirt today, and it arrives within two days")),
      area("text", "النص", L("التجهيز داخل المدينة خلال يومين. إن اختلف المقاس نستبدله خلال ١٤ يوماً.", "In-city dispatch is within two days. If the size is off, we exchange it within 14 days.")),
      text("button_label", "نص الزر", L("اشتر الآن", "Buy now")),
      url("button_url", "رابط الزر", "", ctaHint),
      text("note", "سطر تحت الزر", L("الدفع يتم داخل صفحة الهبوط", "Payment happens on this landing page")),
      color("bg_color", "لون الخلفية"),
      scheme(),
    ],
  },
  {
    title: "واجهة الرصيف",
    icon: "sicon-image",
    name: "dock-hero",
    key: "8372091d-dfb6-46ab-8481-6170917e1444",
    image: "",
    props: { "min-height": "640px" },
    fields: [
      text("kicker", "سطر صغير", L("المنتج أولاً", "The product first")),
      text("title", "العنوان", L("قطعة تُختار من العلاقة", "A piece chosen from the rail")),
      area("text", "النص", L("القماش ظاهر، والقصة تُرى قبل جدول المقاسات.", "The fabric shows, and the cut is visible before the size chart.")),
      text("button_label", "نص الزر", L("اشتر الآن", "Buy now")),
      url("button_url", "رابط الزر", "", ctaHint),
      image("image", "صورة الخلفية", "المقاس المقترح 1920×1080 بكسل. إن تركتها فارغة تظهر خلفية لونية.", SHOP),
      text("image_alt", "وصف الصورة", L("اختيار قطعة من علاقة ملابس", "Choosing a piece from a clothing rail")),
      line("dh-1"),
      text("fact_1_value", "الرقم الأول", L("٢٤ س", "24 h")),
      text("fact_1_label", "تسمية الرقم الأول", L("تجهيز", "Dispatch")),
      text("fact_2_value", "الرقم الثاني", L("٤.٨", "4.8")),
      text("fact_2_label", "تسمية الرقم الثاني", L("تقييم", "Rating")),
      text("fact_3_value", "الرقم الثالث", L("١٤ يوم", "14 days")),
      text("fact_3_label", "تسمية الرقم الثالث", L("استبدال", "Exchange")),
      color("bg_color", "لون الخلفية"),
      scheme(),
    ],
  },
  {
    title: "شريط الأرقام",
    icon: "sicon-calculator",
    name: "count-band",
    key: "dcc89e15-44f7-406d-901a-b20fd2e3afd9",
    image: "",
    props: { "min-height": "180px" },
    fields: [
      sw("show_countdown", "إظهار العد التنازلي", true, "يظهر فوق الأرقام. إن تُرك الموعد فارغاً يبدأ من ٧٢ ساعة عند أول زيارة."),
      {
        id: "ends_at",
        type: "string",
        format: "text",
        label: "تاريخ انتهاء العرض",
        icon: "sicon-calendar-time",
        multilanguage: false,
        required: false,
        description: "اكتب التاريخ والوقت بهذا الشكل: 2026-12-05 23:59 (سنة-شهر-يوم ساعة:دقيقة بتوقيت الزائر). اتركه فارغاً ليبدأ العد من ٧٢ ساعة عند أول زيارة.",
        placeholder: "2026-12-05 23:59",
        minLength: 0,
        maxLength: 40,
        value: "",
      },
      text("countdown_label", "عنوان العد", L("ينتهي العرض خلال", "The offer ends in")),
      collection("items", "رقم", [
        text("value", "الرقم", L("+١٢ ألف", "+12k")),
        text("label", "العنوان", L("طلب", "Orders")),
        text("hint", "سطر صغير", L("منذ إطلاق المنتج", "Since the product launched")),
      ], [
        { value: L("+١٢ ألف", "+12k"), label: L("قطعة", "Pieces"), hint: L("منذ أول تشكيلة", "Since the first collection") },
        { value: L("٤.٨", "4.8"), label: L("تقييم المقاس", "Size rating"), hint: L("على القطع المستلمة", "On received pieces") },
        { value: L("٤٨ س", "48 h"), label: L("تجهيز", "Dispatch"), hint: L("لتجهيز المقاس داخل المدينة", "To prepare an in-city size") },
      ], 1, 3),
      color("bg_color", "لون الخلفية"),
      scheme(),
    ],
  },
  {
    title: "سكة الأسباب",
    icon: "sicon-star2",
    name: "reason-rail",
    key: "e0307a54-f504-420e-856f-d4c949390ada",
    image: "",
    props: { "min-height": "320px" },
    fields: [
      text("kicker", "سطر صغير", L("لماذا هذه القطعة", "Why this piece")),
      text("title", "العنوان", L("ستة أسباب تُمرَّر باليد", "Six reasons you scroll by hand")),
      text("subtitle", "وصف قصير", L("اسحب السكة. كل بطاقة سبب واحد فقط.", "Drag the rail. Each card is one reason.")),
      collection("items", "سبب", [
        icon("icon", "الأيقونة", "sicon-star2"),
        text("title", "السبب", L("قماش واضح", "A clear fabric")),
        area("text", "الشرح", L("اكتب قماشاً واحداً يلمسه المشتري أو يراه في الصورة.", "Name one fabric the buyer can touch or see in the photo.")),
      ], [
        { icon: "sicon-shield-check", title: L("كتان يُرى نسيجه", "Linen you can see"), text: L("النسيج ظاهر في الصورة، بلا طباعة تخفي القماش.", "The weave shows in the photo, with no print hiding the cloth.") },
        { icon: "sicon-time", title: L("يصل في موعده", "It arrives on time"), text: L("مدة الشحن مكتوبة قبل الدفع، لا بعدها.", "The shipping window is written before payment, not after.") },
        { icon: "sicon-star2", title: L("للدوام", "For the workday"), text: L("قصة مستقيمة لا تضيق عند الكتف خلال اليوم.", "A straight cut that does not tighten at the shoulder through the day.") },
        { icon: "sicon-box", title: L("تغليف مرتب", "Tidy packing"), text: L("القميص يصل معلقاً، مع بطاقة المقاس.", "The shirt arrives on a hanger, with the size card.") },
        { icon: "sicon-rotate", title: L("استبدال المقاس", "A size exchange"), text: L("خلال ١٤ يوماً إن اختلف المقاس عن الجدول.", "Within 14 days if the size differs from the chart.") },
        { icon: "sicon-gift", title: L("هدية جاهزة", "Ready to gift"), text: L("يصل في كيس قماش، بلا تغليف إضافي.", "It arrives in a cloth bag, with no extra wrapping.") },
      ], 1, 8),
      color("bg_color", "لون الخلفية"),
      scheme(),
    ],
  },
  {
    title: "لوحة المقارنة",
    icon: "sicon-list",
    name: "versus-board",
    key: "0a595a3a-69c2-4733-92cf-599565958d8f",
    image: "",
    props: { "min-height": "380px" },
    fields: [
      text("kicker", "سطر صغير", L("قبل وبعد", "Before and after")),
      text("title", "العنوان", L("الفرق في سطرين متقابلين", "The difference in two facing lines")),
      text("subtitle", "وصف قصير", L("", "")),
      text("col_off", "عنوان العمود الأول", L("قبل", "Before")),
      text("col_on", "عنوان العمود الثاني", L("بعد", "After")),
      collection("items", "صف", [
        text("off", "بدونها", L("البحث عن البديل يستغرق وقتاً", "Looking for a substitute takes time")),
        text("on", "معها", L("الخيار جاهز في صفحة واحدة", "The choice is ready on one page")),
      ], [
        { off: L("المقاس يُخمَّن من الصورة", "The size is guessed from the photo"), on: L("المقاس مكتوب في الجدول", "The size is written in the chart") },
        { off: L("القماش غير مذكور", "The fabric is not named"), on: L("كتان، ووزنه في سطر", "Linen, and its weight is one line") },
        { off: L("اللون يختلف بعد الوصول", "The color changes after it arrives"), on: L("لون الصورة هو لون القطعة", "The photo color is the piece color") },
        { off: L("تبديل المقاس يحتاج مراسلات", "A size change needs a long thread"), on: L("شرط الاستبدال مكتوب قبل الطلب", "The exchange rule is written before the order") },
      ], 1, 6),
      color("bg_color", "لون الخلفية"),
      scheme(),
    ],
  },
  {
    title: "لوحة العرض",
    icon: "sicon-box",
    name: "offer-panel",
    key: "711a6a61-9a20-4885-9968-9e39bbd8b92a",
    image: "",
    props: { "min-height": "360px" },
    fields: [
      text("kicker", "سطر صغير", L("ما يصلك", "What arrives")),
      text("title", "العنوان", L("ماذا يصل مع القميص", "What arrives with the shirt")),
      text("price_note", "سطر السعر أو الملاحظة", L("السعر يظهر من منتج الصفحة", "The price comes from the page product")),
      collection("items", "سطر", [
        text("text", "النص", L("المنتج الأساسي", "The main product")),
      ], [
        { text: L("قميص الكتان", "The linen shirt") },
        { text: L("كيس قماش للتعليق", "A cloth bag for hanging") },
        { text: L("بطاقة المقاس والعناية", "The size and care card") },
        { text: L("شرط استبدال المقاس", "The size-exchange rule") },
      ], 1, 8),
      text("aside_title", "عنوان الجانب", L("ابدأ بمقاس واحد", "Start with one size")),
      area("aside_text", "نص الجانب", L("الزر يفتح شراء الصفحة. اختر المقاس من جدول القطعة.", "The button opens this page's checkout. Choose the size from the piece chart.")),
      text("button_label", "نص الزر", L("أضف القميص", "Add the shirt")),
      url("button_url", "رابط الزر", "", ctaHint),
      color("bg_color", "لون الخلفية"),
      scheme(),
    ],
  },
  {
    title: "سلايدر افتتاحي",
    icon: "sicon-image",
    name: "open-slider",
    key: "a3d2aa90-eaf2-408b-921d-26f1d961aca3",
    image: "",
    props: { "min-height": "560px" },
    fields: [
      text("title", "اسم القسم", L("افتتاح الصفحة", "Page opening")),
      drop("fit", "طريقة عرض الصورة", [["cover", "الصورة تملأ الخلفية", "47a343db-6df1-45a2-bcf4-6fc6123a8e15"], ["framed", "خلفية ممتدة وصورة في بطاقة", "e837ccc4-abe6-4e8a-a7da-e90c366b877d"]], "cover", "تملأ الخلفية: الصورة على كامل العرض والنص فوقها. خلفية ممتدة: نسخة ضبابية تملأ العرض والصورة كاملة في بطاقة بجانب النص، تناسب الصور الطولية."),
      drop("height", "ارتفاع السلايدر", [["screen", "ملء الشاشة", "6ab15660-3408-40ec-8742-12df48e1bfca"], ["tall", "طويل", "a637cd3e-e752-422b-a57a-b82fedd55b5b"], ["medium", "متوسط", "76c5c5ed-b74b-4141-bb70-61c64418385b"]], "screen"),
      drop("shade", "تعتيم الصورة خلف النص", [["soft", "خفيف", "f726c734-1286-4738-bf7c-05378838e25c"], ["medium", "متوسط", "7f6ddedd-63ea-440e-b4c3-44212392f1d8"], ["strong", "قوي", "8e660f15-b260-45de-9cc5-114141ba634d"]], "medium", "يزيد وضوح النص الأبيض فوق الصور الفاتحة."),
      drop("focus", "الجزء الظاهر من الصورة عند القص", [["center", "الوسط", "50187958-e704-41c6-af7d-9d53dec21fa2"], ["top", "الأعلى", "a5a42db4-3f2a-4b2c-9d73-4ea34fde42f2"], ["bottom", "الأسفل", "35b746fd-55b4-4ab4-aa9a-a9f50f1bd7e5"]], "center"),
      line("os-look"),
      collection("items", "شريحة", [
        image("image", "صورة الشريحة", "المقاس المقترح 1920×1080 بكسل (أفقية). في وضع البطاقة تناسبها 1200×1500 بكسل (طولية)."),
        image("image_mobile", "صورة الجوال (اختياري)", "المقاس المقترح 1080×1600 بكسل (طولية). اتركها فارغة لتُستخدم صورة الشريحة."),
        url("video", "فيديو الشريحة (اختياري)", "", "رابط ملف MP4 أو يوتيوب أو فيميو. يعمل بلا صوت ويتكرر، والصورة تظهر قبل تحميله. الشريحة تنتقل عند انتهاء الملف."),
        text("alt", "وصف الصورة", L("المنتج في الاستخدام", "The product in use")),
        text("title", "العنوان", L("القطعة التي تبيع نفسها من أول نظرة", "The piece that explains itself at first glance")),
        area("text", "النص", L("اكتب جملة واحدة عن القماش أو القصة، ثم ادعُ الزائر للطلب.", "Write one sentence about the fabric or the cut, then invite the visitor to order.")),
        text("button", "نص الزر", L("اطلب الآن", "Order now")),
        url("url", "رابط الزر", "", ctaHint),
        text("second_button", "نص الزر الثاني", L("", "")),
        url("second_url", "رابط الزر الثاني", "", "يظهر الزر الثاني عند كتابة نصه ورابطه."),
      ], [
        { image: px(7679784, 1920), alt: L("موظفة تساعد عميلاً في اختيار قميص داخل المتجر", "A staff member helping a customer choose a shirt in store"), title: L("قمصان كتان لصيف الرياض", "Linen shirts for a Riyadh summer"), text: L("كتان أوروبي ١٠٠٪ يتنفس في الحر، بقصة مريحة تناسب الدوام والطلعات. المقاسات من S إلى 3XL.", "100% European linen that breathes in the heat, in a relaxed cut for work and evenings out. Sizes S to 3XL."), button: L("تسوّق القمصان", "Shop the shirts"), url: "#rw-product", second_button: L("دليل المقاسات", "Size guide"), second_url: "#rw-chapters" },
        { image: px(17281873, 1920), video: LOOK, alt: L("قمصان بيضاء مصفوفة على علاقات خشبية", "White shirts lined up on wooden hangers"), title: L("الأبيض الذي لا يشف", "A white that is not see-through"), text: L("نسيج مزدوج الخيط يبقى أبيض بعد الغسيل، ويُكوى بسهولة قبل الدوام.", "A two-ply weave that stays white after washing and irons quickly before work."), button: L("اطلب القميص الأبيض", "Order the white shirt"), url: "" },
        { image: px(17293347, 1920), alt: L("ملابس بألوان هادئة على رفوف متجر", "Clothes in calm tones on store rails"), title: L("ألوان هادئة تُلبس كل يوم", "Calm colors to wear every day"), text: L("بيج وزيتي وكحلي. شحن مجاني فوق ٢٥٠ ر.س، وتبديل المقاس خلال ١٤ يوماً.", "Beige, olive, and navy. Free shipping over SAR 250, and size exchanges within 14 days."), button: L("أضف للسلة", "Add to cart"), url: "" },
      ], 1, 6),
      color("bg_color", "لون الخلفية"),
      scheme(),
    ],
  },
  {
    title: "هيرو المنتج",
    icon: "sicon-box",
    name: "product-hero",
    key: "bf08848d-81bc-4145-88b7-4c08e8d2253b",
    image: "",
    props: { "min-height": "640px" },
    fields: [
      products("product", "المنتج", "في صفحة منتج يظهر منتج الصفحة نفسه. في صفحة العروض يظهر المنتج الذي تختاره هنا: اسمه وصوره وسعره."),
      text("title", "اسم المنتج إن لم يُختر منتج", L("قميص كتان", "Linen shirt"), { max: 120 }),
      area("text", "وصف قصير", L("قصة مستقيمة وقماش خفيف. عند اختيار منتج من المتجر يُستبدل الاسم والسعر والصور ببياناته.", "A straight cut and a light fabric. Choosing a store product replaces the name, price, and photos with its own.")),
      text("price_text", "السعر عند المعاينة", L("١٨٩ ر.س", "SAR 189")),
      text("compare_text", "السعر قبل الخصم عند المعاينة", L("٢٤٠ ر.س", "SAR 240")),
      text("button_label", "نص زر الشراء", L("اشتر الآن", "Buy now")),
      url("button_url", "رابط الزر", "", ctaHint),
      collection("views", "زاوية", [
        image("image", "صورة الزاوية", "المقاس المقترح 1000×1000 بكسل. إن تُركت فارغة تُملأ من صور المنتج، ويبقى اسم الزاوية."),
        text("label", "اسم الزاوية", L("الأمام", "Front")),
        text("alt", "وصف الصورة", L("المنتج من الأمام", "The product from the front")),
      ], [
        { image: SHIRT, label: L("القميص", "Shirt"), alt: L("قميص الكتان من الأمام", "The linen shirt from the front") },
        { image: RACK, label: L("العلاقة", "Rail"), alt: L("قمصان على علاقات خشبية", "Shirts on wooden hangers") },
        { image: LAYERS, label: L("الألوان", "Colors"), alt: L("قمصان بيضاء على علاقات خشبية", "White shirts on wooden hangers") },
      ], 1, 6),
      color("bg_color", "لون الخلفية"),
      scheme(),
    ],
  },
  {
    title: "فيديو افتتاحي",
    icon: "sicon-image",
    name: "open-video",
    key: "979146a6-6e45-4011-ac04-77a4b5aa3cc8",
    image: "",
    props: { "min-height": "480px" },
    fields: [
      text("title", "العنوان", L("شاهد الاختيار قبل أن تطلب", "Watch the choice before you order")),
      area("text", "النص", L("فيديو قصير لاختيار القطعة من العلاقة. يبدأ عند الضغط، والصوت لا يفتح وحده.", "A short video of choosing the piece from the rail. It starts on tap, and the sound does not start on its own.")),
      image("poster", "صورة الغلاف", "المقاس المقترح 1600×900 بكسل، تظهر قبل التشغيل.", SHOP),
      url("video_url", "رابط الفيديو", LOOK, "رابط يوتيوب أو فيميو أو ملف mp4."),
      line("ov-view"),
      drop("layout", "مكان الفيديو", [
        ["beside", "بجانب النص", KEY.videoBeside],
        ["stack", "تحت النص بعرض الصفحة", KEY.videoStack],
        ["cover", "خلفية والنص فوقه", KEY.videoCover],
      ], "beside"),
      drop("frame", "شكل الإطار", [
        ["wide", "عريض ١٦:٩", KEY.frameWide],
        ["story", "طولي ٩:١٦", KEY.frameStory],
        ["square", "مربع", KEY.frameSquare],
        ["portrait", "بورتريه ٤:٥", KEY.framePortrait],
      ], "wide"),
      drop("fit", "ملاءمة الفيديو", [
        ["cover", "تغطية الإطار", KEY.fitCover],
        ["contain", "إظهار الفيديو كاملاً", KEY.fitContain],
      ], "cover"),
      drop("playback", "التشغيل", [
        ["click", "عند الضغط", KEY.playClick],
        ["auto", "تلقائي بدون صوت", KEY.playAuto],
      ], "click", "التلقائي يبدأ الفيديو وحده وبلا صوت، سواء كان ملفاً أو يوتيوب أو فيميو. الزائر يفتح الصوت من المشغّل إذا أراد."),
      color("bg_color", "لون الخلفية"),
      scheme(),
    ],
  },
];

const catalog = [
  "open-slider",
  "product-hero",
  "open-video",
  "promise-row",
  "detail-duo",
  "closing-page",
  "dock-hero",
  "count-band",
  "reason-rail",
  "versus-board",
  "offer-panel",
];
components.sort((a, b) => catalog.indexOf(a.name) - catalog.indexOf(b.name));

const templates = [
  {
    name: "wuduh",
    id: "846b8092-8d09-493a-a59e-4485260dd34c",
    is_default: true,
    primary_color: "#2457c5",
    order: ["open-slider", "product-hero", "promise-row", "open-video", "detail-duo", "closing-page"],
  },
  {
    name: "zakham",
    id: "f4a1ec56-5f6a-4683-ab2d-9f25426104e6",
    is_default: false,
    primary_color: "#0f6e6a",
    order: ["dock-hero", "count-band", "reason-rail", "versus-board", "offer-panel", "closing-page"],
  },
];

applyLandingExtras({ components, catalog, templates, L, text, color, sw, drop, line, collection, image, url, scheme, KEY });

const bundlePath = new URL("../twilight-bundle.json", import.meta.url);
let previous = { templates: [] };
if (fs.existsSync(bundlePath)) previous = JSON.parse(fs.readFileSync(bundlePath, "utf8"));
const previousTemplates = new Map((previous.templates || []).map((item) => [item.path, item]));

const bundle = {
  name: { ar: "مجموعة ساجي", en: "Saji Collection" },
  description: {
    ar: "صفحتا هبوط لأي متجر. كل صفحة أقسام بترتيب الشراء: من الافتتاح إلى الإحصائيات والتواصل.",
    en: "Two landing pages for any store. Each page runs its sections in purchase order, from the opening to the stats and contact.",
  },
  author: {
    name: "Saji",
    email: "sajispprt@gmail.com",
    url: "https://saji-tech.com/",
  },
  author_email: "sajispprt@gmail.com",
  support_url: "https://github.com/Ashaheen892/tw-saji-landing",
  repository: "https://github.com/Ashaheen892/tw-saji-landing",
  features: ["landing-page-templates"],
  components,
  templates: templates.map((template) => {
    const path = `templates.${template.name}`;
    const saved = previousTemplates.get(path) || {};
    return {
      id: template.id,
      path,
      category_id: saved.category_id || "",
      primary_color: template.primary_color,
      thumbnail: saved.thumbnail || "",
      is_default: template.is_default,
      ...(saved.public_preview_url ? { public_preview_url: saved.public_preview_url } : {}),
    };
  }),
};

fs.writeFileSync(bundlePath, `${JSON.stringify(bundle, null, 4)}\n`);
fs.mkdirSync(new URL("../templates/", import.meta.url), { recursive: true });
fs.mkdirSync(new URL("../public/", import.meta.url), { recursive: true });
const byName = new Map(components.map((component) => [component.name, component]));
const materialize = (entry) => {
  const [name, overrides] = Array.isArray(entry) ? entry : [entry, {}];
  const copy = structuredClone(byName.get(name));
  for (const [id, value] of Object.entries(overrides)) {
    const field = copy.fields.find((item) => item.id === id);
    if (!field) continue;
    if (field.format === "dropdown-list") {
      const picked = (field.options || []).filter((item) => item.value === value);
      field.selected = picked;
      field.value = picked;
    } else {
      field.value = value;
      if ("selected" in field) field.selected = value;
    }
  }
  return copy;
};
for (const template of templates) {
  const list = template.order.map((entry) => materialize(entry));
  fs.writeFileSync(new URL(`../templates/${template.name}.json`, import.meta.url), `${JSON.stringify({ id: template.id, components: list }, null, 2)}\n`);
}
fs.writeFileSync(new URL("../public/twilight-bundle.json", import.meta.url), `${JSON.stringify(bundle, null, 4)}\n`);
console.log("pages:", templates.map((template) => `${template.name}(${template.order.length})`).join(", "));
console.log("sections:", components.map((component) => component.name).join(", "));
