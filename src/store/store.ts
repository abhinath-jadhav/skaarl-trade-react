import { configureStore } from "@reduxjs/toolkit";
import stockSlice from "@/store/stockSlice";
import themeSlice from "@/store/themeSlice";
import currentPriceSlice from "@/store/currentPriceSlice";
import safeOrderSlice from "@/store/safeOrderSlice";
import authSlice from "@/store/authSlice";
import { RootState } from "@/types";

export const store = configureStore({
    reducer: {
        stockSlice,
        themeSlice,
        currentPriceSlice,
        safeOrderSlice,
        authSlice,
    },
});

export type AppDispatch = typeof store.dispatch;
export type AppState = RootState; 