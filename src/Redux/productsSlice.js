import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  search: "",
  category: "All",
  rating: 0,
  priceRange: [0, 3000],
  products: [
  // SHOES
  {
    id: 1,
    name: "Nike Air Zoom Pegasus",
    price: 1299,
    rating: 4,
    category: "Shoes",
    image: "https://static.nike.com/a/images/t_default/55a67474-4e50-46c3-8fb4-0e7146371b2d/NIKE+PEGASUS+PREMIUM.png",
    description: "Lightweight running shoes designed for daily training."
  },
  {
    id: 2,
    name: "Adidas Ultraboost",
    price: 1499,
    rating: 5,
    category: "Shoes",
    image: "https://assets.adidas.com/images/w_600,f_auto,q_auto/6be9d64a933e4652b77c3463591cb88a_faec/ULTRABOOST_1.0_SHOES_Blue_ID5935_db01_standard.jpg",
    description: "Premium comfort with boost cushioning technology."
  },
  {
    id: 3,
    name: "Puma Velocity Nitro",
    price: 999,
    rating: 4,
    category: "Shoes",
    image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_600,h_600/global/195337/12/sv01/fnd/IND/fmt/png/Velocity-NITRO%E2%84%A2-2-Men's-Running-Shoes",
    description: "High-energy return cushioning for long runs."
  },

  // ELECTRONICS
  {
    id: 4,
    name: "Sony WH-1000XM4",
    price: 1999,
    rating: 5,
    category: "Electronics",
    image: "https://m.media-amazon.com/images/I/61UgZSYRllL.jpg",
    description: "Industry-leading noise cancelling premium headphones."
  },
  {
    id: 5,
    name: "Apple AirPods Pro",
    price: 1499,
    rating: 5,
    category: "Electronics",
    image: "https://www.flashify.in/cdn/shop/products/61sRKTAfrhL.jpg?v=1733946410&width=2560",
    description: "High-quality audio with active noise cancellation."
  },
  {
    id: 6,
    name: "Samsung Galaxy Watch 6",
    price: 1899,
    rating: 4,
    category: "Electronics",
    image: "https://images.samsung.com/is/image/samsung/p6pim/in/2307/gallery/in-galaxy-watch6-r945-469954-sm-r945fzkains-537406789?$684_547_PNG$",
    description: "Smartwatch with advanced health tracking."
  },

  // CLOTHING
  {
    id: 7,
    name: "Men's Denim Jacket",
    price: 799,
    rating: 4,
    category: "Clothing",
    image: "https://m.media-amazon.com/images/I/61d9g1zQzYL._AC_UY1100_.jpg",
    description: "Classic denim jacket with a modern fit."
  },
  {
    id: 8,
    name: "Oversized Hoodie",
    price: 599,
    rating: 5,
    category: "Clothing",
    image: "https://nobero.com/cdn/shop/files/222C021C-8EFF-4A86-A782-A25876663738.jpg?v=1732879745",
    description: "Soft cotton oversized hoodie with kangaroo pockets."
  },
  {
    id: 9,
    name: "Slim Fit Jeans",
    price: 899,
    rating: 4,
    category: "Clothing",
    image: "https://www.crossjeans.com/cdn/shop/files/E_198_091_cross_jeans_null_1_1445x.jpg?v=1726054727",
    description: "Comfortable stretch slim-fit denim jeans."
  },

  // WATCHES
  {
    id: 10,
    name: "Fossil Townsman Chronograph",
    price: 2499,
    rating: 5,
    category: "Watches",
    image: "https://images-cdn.ubuy.co.in/6532eb824eab6837062025bb-fossil-men-s-44mm-townsman-chronograph.jpg",
    description: "Vintage-inspired chronograph watch with leather strap."
  },
  {
    id: 11,
    name: "Casio G-Shock GA-2100",
    price: 1399,
    rating: 4,
    category: "Watches",
    image: "https://www.casio.com/content/dam/casio/product-info/locales/in/en/timepiece/product/watch/G/GA/GA2/ga-2100-2a/assets/GA-2100-2A.png.transform/main-visual-sp/image.png",
    description: "Durable, shock-resistant digital-analog watch."
  },
  {
    id: 12,
    name: "Titan Neo Analog",
    price: 999,
    rating: 4,
    category: "Watches",
    image: "https://www.titan.co.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dwb830e1d4/images/Titan/Catalog/1805QM04_1.jpg?sw=600&sh=600",
    description: "Elegant analog watch for everyday wear."
  },

  // BAGS
  {
    id: 13,
    name: "Wildcraft Backpack",
    price: 699,
    rating: 5,
    category: "Bags",
    image: "https://wildcraft.com/media/catalog/product/1/_/1_2077.jpg?width=960",
    description: "Durable, water-resistant backpack for travel & college."
  },
  {
    id: 14,
    name: "American Tourister Travel Bag",
    price: 1599,
    rating: 4,
    category: "Bags",
    image: "https://assets.myntassets.com/w_412,q_30,dpr_3,fl_progressive,f_webp/assets/images/29236396/2024/5/16/5d70a3cf-1170-4fa6-b791-6e336ceb6ac71715838882024-AMERICAN-TOURISTER-Unisex-Trolley-Bag-8211715838881329-1.jpg",
    description: "Spacious travel duffle with strong build quality."
  },
  {
    id: 15,
    name: "Leather Office Bag",
    price: 1299,
    rating: 5,
    category: "Bags",
    image: "https://ajantashoes.com/cdn/shop/files/Creative1_1f475ee4-d44d-4080-8917-2fa7296b66bc.jpg?v=1754650641&width=1500",
    description: "Premium leather business office messenger bag."
  }
],

};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
    },
    setCategory(state, action) {
      state.category = action.payload;
    },
    setRating(state, action) {
      state.rating = action.payload;
    },
    setPriceRange(state, action) {
      state.priceRange = action.payload;
    },
  },
});

export const { setSearch, setCategory, setRating, setPriceRange } =
  productsSlice.actions;

export default productsSlice.reducer;
