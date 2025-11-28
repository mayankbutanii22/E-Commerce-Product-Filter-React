import styles from "./Filters.module.css";
import { useDispatch } from "react-redux";
import { setCategory, setRating, setPriceRange } from "../Redux/productsSlice";

export default function Filters() {
  const dispatch = useDispatch();

  return (
    <div className={styles.filters}>
      <h3>Filters</h3>

      <label>Category</label>
      <select onChange={(e) => dispatch(setCategory(e.target.value))}>
        <option value="All">All</option>
        <option value="Shoes">Shoes</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
        <option value="Watches">Watches</option>
        <option value="Bags">Bags</option>
      </select>

      <label>Rating</label>
      <select onChange={(e) => dispatch(setRating(Number(e.target.value)))}>
        <option value="0">Any</option>
        <option value="4">4★ & above</option>
        <option value="5">5★</option>
      </select>

      <label>Price Range</label>
      <input
        type="range"
        min="0"
        max="2000"
        onChange={(e) =>
          dispatch(setPriceRange([0, Number(e.target.value)]))
        }
      />
    </div>
  );
}
