import type { ShopConfig } from "@/config/shops/types";

interface ContactProps {
  data: ShopConfig["contact"];
}

export function Contact(props: ContactProps) {
  const { data } = props;
  return (
    <footer className="bg-(--shop-foreground) p-12 text-(--shop-background)">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-xl font-bold">{data.title}</h2>
          <address className="mt-4 space-y-3 leading-relaxed not-italic">
            <p>{data.address}</p>
            <p>
              <a
                className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
                href={`tel:${data.phone}`}
              >
                連絡電話：{data.phone}
              </a>
            </p>
            <p>
              <a
                className="break-all rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
                href={`mailto:${data.email}`}
              >
                電郵地址：{data.email}
              </a>
            </p>
          </address>
        </div>
        <div>
          <h3 className="text-xl font-bold">{data.hoursTitle}</h3>
          <dl className="mt-4 space-y-3 leading-relaxed">
            {data.hours.map((hours) => (
              <div
                key={hours.days}
                className="flex flex-wrap justify-between gap-x-6 gap-y-1"
              >
                <dt>{hours.days}</dt>
                <dd>{hours.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </footer>
  );
}
