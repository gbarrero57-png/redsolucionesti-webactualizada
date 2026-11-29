import Image from "next/image";
import { Icon } from "./Icon";

type Props = { src: string | null; alt: string; place: string };

/** Marco vertical con borde naranja luminoso. Muestra un espacio reservado hasta asignar la foto real en lib/content.ts. */
export default function PhotoFrame({ src, alt, place }: Props) {
  return (
    <figure className="frame">
      {src ? (
        <Image src={src} alt={alt} fill sizes="(max-width: 720px) 45vw, 220px" />
      ) : (
        <div className="ph2">
          <Icon name="img" />
          <small>{place}</small>
        </div>
      )}
    </figure>
  );
}
