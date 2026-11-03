import Image from "next/image";
import Link from "next/link";

interface FoodComponentProps {
  id: number;
  photo: string;
  title: string;
}

export const FoodComponent = ({ id, photo, title }: FoodComponentProps) => {
  const cleanPhoto = photo.startsWith("/") ? photo : `/${photo}`;
  const imageSrc = cleanPhoto.replace(/\.(png|jpe?g)$/i, ".webp");

  return (
    <Link href={`/${id}`} className="food-link">
      <div className="food">
        <Image
          src={imageSrc}
          alt={title}
          width={300}
          height={300}
          sizes="(max-width: 360px) 50vw, (max-width: 768px) 33vw, (max-width: 1440px) 20vw, 180px"
        />
        <p>{title}</p>
      </div>
    </Link>
  );
};
