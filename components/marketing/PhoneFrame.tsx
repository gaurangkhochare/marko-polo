import Image from 'next/image';

export function PhoneFrame({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="mx-auto w-65 shrink-0 rounded-[2.5rem] border-8 border-slate-800 bg-slate-900 p-1 shadow-2xl shadow-blue-950/40">
      <Image src={src} alt={alt} width={1170} height={2532} priority={priority}
        sizes="260px" className="h-auto w-full rounded-4xl" />
    </div>
  );
}
