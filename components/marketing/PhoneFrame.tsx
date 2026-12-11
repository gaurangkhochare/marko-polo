import Image from 'next/image';

export function PhoneFrame({ src, lightSrc, alt }: { src: string; lightSrc: string; alt: string }) {
  return (
    <div className="mx-auto w-65 shrink-0 rounded-[2.5rem] border-8 border-slate-800 bg-slate-900 p-1 shadow-2xl shadow-blue-950/40">
      <div className="relative aspect-1170/2532 w-full">
        <Image src={src} alt={alt} width={1170} height={2532}
          sizes="260px" className="hidden h-full w-full rounded-4xl object-cover dark:block" />
        <Image src={lightSrc} alt="" aria-hidden="true" width={1170} height={2532}
          sizes="260px" className="h-full w-full rounded-4xl object-cover dark:hidden" />
      </div>
    </div>
  );
}
