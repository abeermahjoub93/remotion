// All on-screen wording lives here. Edit the strings; the animation code reads them.
// Terms: GRC = «الحوكمة والمخاطر والالتزام». Compliance is «الالتزام», never «الامتثال».

// Shared across every video
export const SHARED = {
  website: "www.sx.sa",
  // Shown only when public/muntabiq-logo-white.png is missing
  logoFallbackAr: "منطبق",
  logoFallbackEn: "MUNTABIQ",
} as const;

// Sample video: placeholder wording to preview the system. Replace with a real brief.
export const SAMPLE = {
  hook: {
    kicker: "منطبق",
    title: "الالتزام لا يجب\nأن يكون مرهقًا",
  },
  points: {
    title: "كل ما تحتاجه في منصة واحدة",
    items: [
      "السياسات والضوابط في مكان واحد",
      "متابعة المخاطر لحظة بلحظة",
      "تقارير جاهزة للمراجعة",
    ],
  },
  endLine: "منصة الحوكمة والمخاطر والالتزام",
} as const;
