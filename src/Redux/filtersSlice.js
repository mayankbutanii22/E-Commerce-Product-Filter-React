import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  category: "All",
  search: "",
  rating: 0,
  priceRange: [0, 2000]
};

const filtersSlice = createSlice({
  name: "filters",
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
    }
  }
});

export const { setSearch, setCategory, setRating, setPriceRange } =
  filtersSlice.actions;

export default filtersSlice.reducer;
