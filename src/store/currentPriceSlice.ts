import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CurrentPriceState {
  [key: string]: string;
}

const currentPriceSlice = createSlice({
  name: "currentPriceSlice",
  initialState: {} as CurrentPriceState,
  reducers: {
    updatePrice: (state, action: PayloadAction<Record<string, string>>) => {
      const updatedState = { ...state };

      for (const instrumentId in action.payload) {
        if (updatedState[instrumentId]) {
          updatedState[instrumentId] = action.payload[instrumentId]; // Update the object value
        } else {
          updatedState[instrumentId] = action.payload[instrumentId];
        }
      }

      return updatedState;
    },
  },
});

export const { updatePrice } = currentPriceSlice.actions;

export default currentPriceSlice.reducer;
