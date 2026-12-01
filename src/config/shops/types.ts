export type ShopImage = {
  src: string;
  alt: string;
};

export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  image: ShopImage;
  price?: string;
};

export type ShopConfig = {
  slug: string;
  seoMeta: {
    title: string;
    description: string;
  };
  theme: {
    primary: string;
    background: string;
    foreground: string;
    fontFamily: string;
  };
  hero: {
    title: string;
    description: string;
    image: ShopImage;
  };
  services: {
    title: string;
    items: ServiceItem[];
  };
  contact: {
    title: string;
    address: string;
    phone: string;
    email: string;
    hoursTitle: string;
    hours: { days: string; time: string }[];
  };
};
