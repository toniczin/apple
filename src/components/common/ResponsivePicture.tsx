import type { ResponsiveSrc } from "@/types/media";

type ResponsivePictureProps = {
  src: ResponsiveSrc;
  className?: string;
  imgClassName?: string;
  alt?: string;
};

export function ResponsivePicture({
  src,
  className,
  imgClassName,
  alt = "",
}: ResponsivePictureProps) {
  return (
    <picture className={className}>
      <source srcSet={src.mo} media="(max-width:734px)" />
      <source srcSet={src.tb} media="(max-width:1068px)" />
      <source srcSet={src.pc} media="(max-width:1440px)" />
      <img src={src.pc} className={imgClassName} alt={alt} />
    </picture>
  );
}
