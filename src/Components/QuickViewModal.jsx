import styles from "./QuickViewModal.module.css";

export default function QuickViewModal({ product, close }) {
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button className={styles.close} onClick={close}>X</button>

        <img src={product.image} alt="" />
        <h2>{product.name}</h2>
        <p>{product.description}</p>

        <h3>₹{product.price}</h3>
      </div>
    </div>
  );
}
