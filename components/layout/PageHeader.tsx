import Image from "next/image";

interface PageHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  image: string;
}

export default function PageHeader({ label, title, subtitle, image }: PageHeaderProps) {
  return (
    <section className="relative h-[45vh] min-h-[320px] flex items-end pb-16 overflow-hidden pt-24">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-near-black/85 via-near-black/60 to-near-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-near-black/60 via-transparent to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 w-full">
        {label && (
          <div className="flex items-center gap-2 text-accent mb-4">
            <div className="w-8 h-[1px] bg-accent" />
            <span className="uppercase tracking-[0.25em] text-[10px] font-bold">{label}</span>
          </div>
        )}
        <h1 className="text-4xl md:text-6xl font-playfair text-white leading-tight mb-3">{title}</h1>
        {subtitle && (
          <p className="text-white/70 text-lg max-w-2xl leading-relaxed">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
