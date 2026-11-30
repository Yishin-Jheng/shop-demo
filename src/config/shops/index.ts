import { cafe } from "./cafe";
import { plumber } from "./plumber";
import type { ShopConfig } from "./types";

export const shops: readonly ShopConfig[] = [cafe, plumber];

export function getShop(slug: string): ShopConfig | undefined {
  return shops.find((shop) => shop.slug === slug);
}
