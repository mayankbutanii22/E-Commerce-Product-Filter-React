import styles from "./ProductCard.module.css";
import { useDispatch, useSelector } from "react-redux";
import { toggleWishlist } from "../Redux/wishlistSlice";
import { addToCart } from "../Redux/cartSlice";

export default function ProductCard({ product, openQuickView }) {
  const dispatch = useDispatch();
  const wishlist = useSelector((s) => s.wishlist);

  const wish = wishlist.includes(product.id);

  return (
    <div className={styles.card}>
      <img src={product.image} alt="" onClick={() => openQuickView(product)} />

      <h4>{product.name}</h4>
      <p>₹{product.price}</p>

      <div className={styles.buttons}>
        <button onClick={() => dispatch(toggleWishlist(product.id))}>
          {wish ? "♥ Remove" : "♡ Wishlist"}
        </button>
        <button onClick={() => dispatch(addToCart(product.id))}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
