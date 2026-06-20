import Image from "next/image";
import styles from "./Card.module.css";
import LikeButton from "./LikeButtons";

export default function Card({ name, blurb, rating, emoji, image, LikeButton }) {
  return (
    <article className={styles.card}>
      {image ? (
        <Image src={image} alt={name} width={190} height={140} className={styles.image} />
      ) : (
        <div className={styles.emoji}>{emoji}</div>
      )}
      <h2>{name}</h2>
      <p>{emoji}</p>
      <p>{blurb}</p>
      <p>{LikeButton}</p>
      <p className={styles.stars}>{"⭐".repeat(rating)}</p>
    </article>
  );
}


