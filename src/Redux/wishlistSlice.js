import { createSlice } from "@reduxjs/toolkit";

const saved = JSON.parse(localStorage.getItem("wishlist")) || [];

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: saved,
  reducers: {
    toggleWishlist(state, action) {
      const id = action.payload;

      if (state.includes(id)) {
        return state.filter((x) => x !== id);
      } else {
        return [...state, id];
      }
    },
  },
});

export const { toggleWishlist } = wishlistSlice.actions;

export default wishlistSlice.reducer;
