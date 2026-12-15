/**
 * Foto real da Lia em círculo premium, usada só na página Sobre mim.
 * Anel fino na paleta dela, respiro ao redor e nenhum enfeite conceitual.
 */
export default function PortraitFrame({
  src = "/lia-foto.jpg",
  alt,
  className = "",
  priority = false,
}: {
  src?: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <figure className={`relative ${className}`}>
      <div className="rounded-full border border-lilac/60 bg-white p-2.5 shadow-[0_24px_70px_rgba(90,59,140,0.18)] sm:p-3">
        <div className="overflow-hidden rounded-full border border-mist bg-cloud">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            className="aspect-square w-full object-cover object-[50%_38%]"
          />
        </div>
      </div>
    </figure>
  );
}
