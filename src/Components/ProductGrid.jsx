import styles from "./ProductGrid.module.css";
import { useSelector } from "react-redux";
import ProductCard from "./ProductCard";
import { useState } from "react";
import QuickViewModal from "./QuickViewModal";

export default function ProductGrid() {
  // ✔ Correct destructuring
  const { products, search, category, rating, priceRange } = useSelector(
    (state) => state.products
  );

  // ✔ Use correct array: pproducts
  const filtered = products.filter((p) => {
    return (
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || p.category === category) &&
      p.rating >= rating &&
      p.price >= priceRange[0] &&
      p.price <= priceRange[1]
    );
  });

  const [quickViewData, setQuickViewData] = useState(null);

  return (
    <>
      <div className={styles.grid}>
        {filtered.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            openQuickView={(data) => setQuickViewData(data)}
          />
        ))}
      </div>

      {quickViewData && (
        <QuickViewModal
          product={quickViewData}
          close={() => setQuickViewData(null)}
        />
      )}
    </>
  );
}
