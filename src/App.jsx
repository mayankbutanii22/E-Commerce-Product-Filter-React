import SearchBar from "./Components/SearchBar";
import Filters from "./Components/Filters";
import ProductGrid from "./Components/ProductGrid";
import "./App.css";

export default function App() {
  return (
    <div className="container">
      <SearchBar />
      <div className="layout">
        <Filters />
        <ProductGrid />
      </div>
    </div>
  );
}

