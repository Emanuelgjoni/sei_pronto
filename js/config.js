/* ============================================================
   SEI PRONTO TAXI — SETTINGS
   ------------------------------------------------------------
   This is the ONLY file you normally need to edit.
   Change the values between the quotes "..." and save.
   Do NOT remove the quotes, commas, or the word before the ":".
   ============================================================ */
window.CONFIG = {

  /* ---- Business name (shown on the page) ---- */
  brandName: "Sei Pronto Taxi",

  /* ---- Phone ----
     phoneDisplay : how the number is shown on screen
     phoneIntl    : full international number, digits only, no "+", no spaces
                    Albania 0689122222  ->  355689122222            */
  phoneDisplay: "+355 68 912 2222",
  phoneIntl:    "355689122222",

  /* ---- WhatsApp ----
     Same number as the phone. If WhatsApp ever changes, edit
     whatsappIntl. whatsappMessage is the text pre-filled for the
     customer when they tap the WhatsApp button.                    */
  whatsappIntl:    "355689122222",
  whatsappMessage: "Hello Sei Pronto Taxi! I would like to book a taxi.",

  /* ---- Social links ----
     Paste the FULL link to your page/profile.
     (The logo says "sei pronto taxi" — confirm these open the
     correct pages and fix them if needed.)                         */
  instagramUrl: "https://www.instagram.com/taxiseipronto/?hl=en",
  facebookUrl:  "https://www.facebook.com/sei.pronto.taxi.2025",

  /* ---- Location / Directions ----
     Open Google Maps, find your taxi base (or service city),
     press Share -> Copy link, and paste that link here.
     This button opens directions for the customer.                 */
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Sei+Pronto+Taxi+Albania",

  /* ---- Email (optional). Leave "" to hide the email button. ---- */
  email: "",

  /* ---- 24/7 badge: true shows "Available 24/7", false hides it -- */
  available247: true,

  /* ---- QR code target ----
     Leave "" and the QR will automatically point to whatever
     address this page is opened from (recommended).
     OR paste your final Hostinger address to lock the QR, e.g.
     "https://seiprontotaxi.com"                                    */
  siteUrl: "",

  /* ---- Default language: "sq" (Albanian), "it" (Italian),
          or "en" (English). Visitors can switch any time.          */
  defaultLang: "sq",

  /* ---- Taxi photos ----
     Put your photos in the "images" folder and list the file
     names here. Add or remove lines as you like. Photos that
     are missing are simply skipped.                                */
  gallery: [
    "images/taxi-1.jpg",
    "images/taxi-2.jpg",
    "images/taxi-3.jpg"
  ]
};
