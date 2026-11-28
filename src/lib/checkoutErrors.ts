/** Errors shown to the buyer are fixed codes, never free text from a URL. */
export const checkoutErrors = {
  missing: "هذا العنصر غير متاح.",
  inactive: "هذا المنتج غير متاح حاليًا.",
  soldOut: "نفدت الكمية.",
  shipping: "أكمل بيانات التوصيل بشكل صحيح.",
  notForSale: "هذه الدورة لا تُباع منفصلة.",
  price: "السعر غير صالح.",
  owned: "هذا في حسابك من قبل.",
  expired: "انتهت صلاحية الطلب. ابدأ من جديد.",
  generic: "حدث خطأ، حاول مرة أخرى.",
} as const;
export type CheckoutCode = keyof typeof checkoutErrors;
