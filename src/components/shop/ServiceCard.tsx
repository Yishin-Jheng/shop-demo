import Image from "next/image";
import type { ServiceItem } from "@/config/shops/types";

interface ServiceCardProps {
  data: ServiceItem;
}

export function ServiceCard(props: ServiceCardProps) {
  const { data } = props;
  return (
    <article className="overflow-hidden rounded-2xl border border-black/10 bg-white/80 shadow-sm">
      <div className="relative aspect-4/3">
        <Image
          src={data.image.src}
          alt={data.image.alt}
          fill
          sizes="(min-width: 1152px) 352px, (min-width: 768px) 33vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-(--shop-primary)">
          {data.title}
        </h3>
        <p className="mt-3 leading-relaxed">{data.description}</p>
        {data.price && (
          <p className="mt-4 text-lg font-semibold text-(--shop-primary)">
            {data.price}
          </p>
        )}
      </div>
    </article>
  );
}
