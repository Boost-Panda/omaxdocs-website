import Image from 'next/image';

/** The wide photo under a page header. Shown plainly, with nothing drawn over it. */
export function HeaderPhoto({ src, position = '50% 25%' }: { src: string; position?: string }) {
  return (
    <Image
      src={src}
      alt=""
      width={1600}
      height={700}
      sizes="(min-width: 1440px) 1344px, 100vw"
      style={{ objectPosition: position }}
      className="mt-10 aspect-[16/9] w-full rounded-[10px] object-cover lg:aspect-[21/8]"
    />
  );
}
