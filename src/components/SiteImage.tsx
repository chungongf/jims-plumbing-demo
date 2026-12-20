import { withBasePath } from "@/lib/site";

type SiteImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
};

export function SiteImage({
  src,
  alt,
  width,
  height,
  className,
  priority = false,
}: SiteImageProps) {
  return (
    // Static export on GitHub Pages requires unoptimized local assets with basePath.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={withBasePath(src)}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
