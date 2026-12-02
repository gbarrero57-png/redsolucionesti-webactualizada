import Image from "next/image";
import { Icon } from "./Icon";

type Props = { src: string | null; alt: string; place: string; contain?: boolean; position?: string };

/** Marco vertical con borde naranja luminoso. Muestra un espacio reservado hasta asignar la foto real en lib/content.ts. */
export default function PhotoFrame({ src, alt, place, contain, position }: Props) {
  const cls = ["frame", contain ? "fluid" : "", position ? `pos-${position}` : ""].filter(Boolean).join(" ");
  return (
    <figure className={cls}>
      {src ? (
        contain ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} />
        ) : (
          <Image src={src} alt={alt} fill sizes="(max-width: 720px) 45vw, 220px" />
        )
      ) : (
        <div className="ph2">
          <Icon name="img" />
          <small>{place}</small>
        </div>
      )}
    </figure>
  );
}

