import { SiteImage } from "@/components/SiteImage";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="bg-ice">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-2 md:items-center md:py-14">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">{eyebrow}</p>
          <h1 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted">{description}</p>
        </div>
        <div className="overflow-hidden rounded-3xl shadow-lg">
          <SiteImage
            src={image}
            alt={imageAlt}
            width={1280}
            height={720}
            className="h-56 w-full object-cover sm:h-72 md:h-80"
            priority
          />
        </div>
      </div>
    </section>
  );
}
