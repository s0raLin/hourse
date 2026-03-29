import {
  badge,
  badgeOutline,
  card,
  cardActions,
  cardBody,
  cardTitle,
} from "./Card";

export default function Card() {
  return (
    <div className={card}>
      <figure>
        <img
          src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
          alt="Shoes"
        />
      </figure>
      <div className={cardBody}>
        <h2 className={cardTitle}>
          Card Title
          <div className={badge}>NEW</div>
        </h2>
        <p>
          A card component has a figure, a body part, and inside body there are
          title and actions parts
        </p>
        <div className={cardActions}>
          <div className={badgeOutline}>Fashion</div>
          <div className={badgeOutline}>Products</div>
        </div>
      </div>
    </div>
  );
}
