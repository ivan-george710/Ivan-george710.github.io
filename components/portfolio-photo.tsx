import Image, { type ImageProps } from 'next/image';

const photographs = {
  portrait: { mobile: 320, narrow: 256, desktop: 0 },
  hackclub: { mobile: 640, narrow: 0, desktop: 960 },
  candid: { mobile: 640, narrow: 0, desktop: 960 },
  'ivan-vit-chennai-podium': { mobile: 640, narrow: 0, desktop: 0 },
  'ivan-speaking-microphone': { mobile: 256, narrow: 0, desktop: 0 },
};

type PortfolioPhotoProps = Omit<ImageProps, 'src'> & { name: keyof typeof photographs };

export function PortfolioPhoto({ name, alt, ...props }: PortfolioPhotoProps) {
  const photo = photographs[name];
  const variant = (width: number) => `/images/responsive/${name}-${width}.webp`;

  return (
    <picture>
      {photo.narrow > 0 && <source media="(max-width: 360px)" srcSet={variant(photo.narrow)} />}
      <source media="(max-width: 700px)" srcSet={variant(photo.mobile)} />
      {photo.desktop > 0 && <source srcSet={variant(photo.desktop)} />}
      <Image {...props} src={`/images/${name}.webp`} alt={alt} />
    </picture>
  );
}
