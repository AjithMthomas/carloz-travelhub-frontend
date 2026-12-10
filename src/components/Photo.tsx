import { photo as getPhoto, type Photo as PhotoEntry } from "@/lib/data";

type Props = {
  slug: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
  alt?: string;
  focus?: string;
  /** load at once: for photographs in a sideways-scrolling row, where lazy loading may never fire */
  eager?: boolean;
  /** a portrait crop of the same photograph, served to phones */
  phone?: string;
};

function srcSetOf(p: PhotoEntry) {
  const entries = Object.entries(p.sizes)
    .map(([w, src]) => [Number(w), src] as const)
    .sort((a, b) => a[0] - b[0]);
  return {
    srcSet: entries.map(([w, src]) => `${src} ${w}w`).join(", "),
    fallback: (entries.filter(([w]) => w <= 1280).pop() ?? entries[0])[1],
  };
}

/** A registered photograph as a responsive <img>: WebP sizes from the registry, its focus point kept. */
export function Photo({ slug, sizes = "100vw", className = "", priority = false, alt, focus, eager = false, phone }: Props) {
  const p = getPhoto(slug);
  const { srcSet, fallback } = srcSetOf(p);
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={fallback}
      srcSet={srcSet}
      sizes={sizes}
      width={p.width}
      height={p.height}
      alt={alt ?? p.alt}
      className={className}
      style={{ objectPosition: focus ?? p.focus ?? "50% 50%" }}
      loading={priority || eager ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
  if (!phone) return img;
  const tall = srcSetOf(getPhoto(phone));
  return (
    <picture className="contents">
      <source media="(max-width: 767px)" srcSet={tall.srcSet} sizes="100vw" />
      {img}
    </picture>
  );
}
