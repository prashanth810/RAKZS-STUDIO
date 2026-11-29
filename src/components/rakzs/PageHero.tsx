type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  compact?: boolean;
};

export function PageHero({ eyebrow, title, description, image, compact = false }: PageHeroProps) {
  const height = compact ? "min-h-[48vh] md:min-h-[52vh]" : "min-h-screen";

  return (
    <section className={`relative overflow-hidden ${height}`}>
      <img
        src={image}
        alt=""
        className="absolute inset-0 size-full object-cover"
        width={1600}
        height={1000}
      />
      <div className="absolute inset-0 bg-hero-overlay" />
      <div
        className={`relative mx-auto flex max-w-7xl items-end px-5 lg:px-8 min-[1920px]:max-w-[1640px] min-[1920px]:px-12 min-[2560px]:max-w-[2200px] min-[2560px]:px-16 min-[3200px]:max-w-[2900px] ${height} ${
          compact
            ? "pb-10 pt-32 min-[2560px]:pb-16 min-[2560px]:pt-48"
            : "pb-16 pt-32 min-[2560px]:pb-24 min-[2560px]:pt-48"
        }`}
      >
        <div className="max-w-3xl min-[1920px]:max-w-4xl min-[2560px]:max-w-6xl min-[3200px]:max-w-[90rem]">
          <p
            data-reveal="left"
            data-reveal-delay="0"
            className="text-[0.72rem] font-bold uppercase tracking-[0.22em] text-on-media-accent min-[1920px]:text-sm min-[2560px]:text-xl min-[3200px]:text-3xl"
          >
            {eyebrow}
          </p>
          <h1
            data-reveal="left"
            data-reveal-delay="140"
            className={`mt-5 font-display font-semibold leading-tight text-on-media min-[2560px]:mt-8 ${
              compact
                ? "text-4xl md:text-6xl min-[1920px]:text-7xl min-[2560px]:text-8xl min-[3200px]:text-9xl"
                : "text-5xl md:text-7xl min-[1920px]:text-8xl min-[2560px]:text-9xl min-[3200px]:text-[11rem]"
            }`}
          >
            {title}
          </h1>
          <p
            data-reveal="left"
            data-reveal-delay="280"
            className={`text-on-media-muted ${
              compact
                ? "mt-4 max-w-2xl text-base leading-7 md:text-lg"
                : "mt-6 max-w-2xl text-lg leading-8"
            } min-[1920px]:max-w-3xl min-[1920px]:text-xl min-[2560px]:mt-8 min-[2560px]:max-w-5xl min-[2560px]:text-3xl min-[2560px]:leading-[1.7] min-[3200px]:max-w-7xl min-[3200px]:text-5xl`}
          >
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}