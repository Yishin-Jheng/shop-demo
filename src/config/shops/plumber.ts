import type { ShopConfig } from "./types";

export const plumber: ShopConfig = {
  slug: "plumber",
  seoMeta: {
    title: "安心水電｜居家水電維修",
    description:
      "安心水電提供水管修繕、電路檢修及設備安裝，查看服務與聯絡資訊。",
  },
  theme: {
    primary: "#1d4ed8",
    background: "#eff6ff",
    foreground: "#172554",
    fontFamily:
      '"PingFang TC", "Microsoft JhengHei", "Noto Sans CJK TC", "Noto Sans TC", sans-serif',
  },
  hero: {
    title: "安心水電",
    description: "從漏水到電路檢修，細心處理家中的水電大小事。",
    image: {
      src: "/images/shop/plumber/hero.jpg",
      alt: "安心水電示意圖",
    },
  },
  services: {
    title: "服務項目",
    items: [
      {
        id: "pipe-repair",
        image: {
          src: "/images/shop/plumber/pipe-repair.jpg",
          alt: "水管修繕示意圖",
        },
        title: "水管修繕",
        description: "檢查漏水原因，協助更換及修復管線。",
        price: "500 元／次",
      },
      {
        id: "electrical-check",
        image: {
          src: "/images/shop/plumber/electrical-check.jpg",
          alt: "電路檢修示意圖",
        },
        title: "電路檢修",
        description: "檢查居家線路、開關及插座的使用狀況。",
      },
      {
        id: "installation",
        image: {
          src: "/images/shop/plumber/installation.jpg",
          alt: "設備安裝示意圖",
        },
        title: "設備安裝",
        description: "協助安裝水龍頭、燈具等居家設備。",
        price: "專人報價",
      },
    ],
  },
  contact: {
    title: "聯絡我們",
    address: "新北市新店區 AA 路 BB 巷 CCC 號",
    phone: "02-0000-0002",
    email: "plumber@example.com",
    hoursTitle: "服務時間",
    hours: [
      { days: "週一至週六", time: "08:00–18:00" },
      { days: "週日", time: "公休" },
    ],
  },
};
