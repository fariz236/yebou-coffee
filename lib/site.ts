export const origin = "https://yebouqatar.com";
export const instagram = "https://www.instagram.com/yebou.qa/";
export const lastPiece = "https://www.instagram.com/lastpiece.yb/";
export const phone = "+97471100660";
export const place = "Yebou Specialty Coffee, Al Markhiya, Doha, Qatar";
export const maps =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(place);
export const directions =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(place);
export const address = [
  "Al Markhiya Petrol Station, Al Yousefiya Street, Madinat Khalifa North, Doha, Qatar",
  "محطة بترول المرخية، شارع اليوسفية، مدينة خليفة الشمالية، الدوحة، قطر",
];
export const hours = [
  ["Sun – Thu", "الأحد – الخميس", "05:00 – 23:00"],
  ["Friday", "الجمعة", "12:00 – 00:00"],
  ["Saturday", "السبت", "00:00 – 23:00"],
];
export const number = process.env.NEXT_PUBLIC_WHATSAPP?.trim().replace(
  /^\+/,
  "",
);
export function orderUrl(text: string) {
  return number && /^[1-9]\d{7,14}$/.test(number)
    ? "https://wa.me/" + number + "?text=" + encodeURIComponent(text)
    : null;
}
export const navigation = [
  ["story", "Our story", "حكايتنا"],
  ["menu", "Menu", "القائمة"],
  ["retail", "Take home", "قهوتك في البيت"],
  ["collection", "Our selection", "اختياراتنا"],
  ["craft", "V60", "القهوة المقطّرة"],
  ["visit", "Visit us", "زورونا"],
];
export type Locale = 0 | 1;
export type Local = { l: Locale };
