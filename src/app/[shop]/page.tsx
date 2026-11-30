import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { Contact } from "@/components/shop/Contact";
import { Hero } from "@/components/shop/Hero";
import { ServiceCard } from "@/components/shop/ServiceCard";
import { getShop, shops } from "@/config/shops";

interface ShopPageProps {
  params: Promise<{ shop: string }>;
}

type ShopThemeStyle = CSSProperties & {
  "--shop-primary": string;
  "--shop-background": string;
  "--shop-foreground": string;
  "--shop-font-family": string;
};

export const instant = false;

export function generateStaticParams() {
  return shops.map((shop) => ({ shop: shop.slug }));
}

export async function generateMetadata(
  props: ShopPageProps,
): Promise<Metadata> {
  const { params } = props;
  const { shop: slug } = await params;
  const shop = getShop(slug);

  if (!shop) notFound();

  return shop.seoMeta;
}

export default async function ShopPage(props: ShopPageProps) {
  const { params } = props;
  const { shop: slug } = await params;
  const shop = getShop(slug);

  if (!shop) notFound();

  const themeStyle: ShopThemeStyle = {
    "--shop-primary": shop.theme.primary,
    "--shop-background": shop.theme.background,
    "--shop-foreground": shop.theme.foreground,
    "--shop-font-family": shop.theme.fontFamily,
  };

  return (
    <div
      style={themeStyle}
      className="flex min-h-dvh flex-1 flex-col bg-(--shop-background) text-(--shop-foreground) [font-family:var(--shop-font-family)]"
    >
      <Hero data={shop.hero} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-16 sm:py-20">
        <h2 className="text-center text-2xl font-bold sm:text-3xl">
          {shop.services.title}
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {shop.services.items.map((item) => (
            <ServiceCard key={item.id} data={item} />
          ))}
        </div>
      </main>
      <Contact data={shop.contact} />
    </div>
  );
}
