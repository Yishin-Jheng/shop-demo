import Image from "next/image";
import type { ShopConfig } from "@/config/shops/types";

interface HeroProps {
  data: ShopConfig["hero"];
}

export function Hero(props: HeroProps) {
  const { data } = props;
  return (
    <header className="relative isolate flex min-h-96 items-center justify-center overflow-hidden bg-slate-900 px-6 py-24 text-center text-white sm:min-h-120">
      <Image
        src={data.image.src}
        alt={data.image.alt}
        fill
        sizes="100vw"
        className="object-cover scale-105 blur-xs"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/50" />
      <div className="relative max-w-3xl">
        <h1 className="text-4xl font-bold tracking-wide sm:text-6xl">
          {data.title}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-white/90 sm:text-xl">
          {data.description}
        </p>
      </div>
    </header>
  );
}
