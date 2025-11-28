import styles from "./SearchBar.module.css";
import { useDispatch } from "react-redux";
import { setSearch } from "../Redux/productsSlice";

export default function SearchBar() {
  const dispatch = useDispatch();

  return (
    <div className={styles.search}>
      <input
        placeholder="Search products..."
        onChange={(e) => dispatch(setSearch(e.target.value))}
      />
    </div>
  );
}
