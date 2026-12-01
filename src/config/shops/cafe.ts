import type { ShopConfig } from "./types";

export const cafe: ShopConfig = {
  slug: "cafe",
  seoMeta: {
    title: "日光咖啡｜咖啡與手作甜點",
    description: "認識日光咖啡的飲品、手作甜點，以及聯絡方式與營業時間。",
  },
  theme: {
    primary: "#92400e",
    background: "#fffbeb",
    foreground: "#292524",
    fontFamily:
      '"Songti TC", "Noto Serif CJK TC", "Noto Serif TC", "PMingLiU", serif',
  },
  hero: {
    title: "日光咖啡",
    description: "一杯咖啡、一份甜點，留一點時間給自己。",
    image: {
      src: "/images/shop/cafe/hero.jpg",
      alt: "日光咖啡主視覺圖",
    },
  },
  services: {
    title: "菜單",
    items: [
      {
        id: "americano",
        image: {
          src: "/images/shop/cafe/americano.jpg",
          alt: "美式咖啡示意圖",
        },
        title: "美式咖啡",
        description: "清爽順口，享受咖啡原有的香氣。",
        price: "50 元／杯",
      },
      {
        id: "latte",
        image: {
          src: "/images/shop/cafe/latte.jpg",
          alt: "拿鐵咖啡示意圖",
        },
        title: "拿鐵咖啡",
        description: "濃縮咖啡搭配鮮奶，口感溫潤滑順。",
        price: "100 元／杯",
      },
      {
        id: "cheesecake",
        image: {
          src: "/images/shop/cafe/cheesecake.jpg",
          alt: "起司蛋糕示意圖",
        },
        title: "手作起司蛋糕",
        description: "每日少量製作，適合搭配一杯熱咖啡。",
        price: "150 元／個",
      },
    ],
  },
  contact: {
    title: "來店資訊",
    address: "台北市大安區 XX 街 YY 巷 ZZZ 號",
    phone: "02-0000-0001",
    email: "cafe@example.com",
    hoursTitle: "營業時間",
    hours: [
      { days: "週二至週五", time: "10:00–18:00" },
      { days: "週六、週日", time: "09:00–19:00" },
      { days: "週一", time: "公休" },
    ],
  },
};
