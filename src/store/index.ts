import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import heritageReducer from "./slices/heritageSlice";
import artifactReducer from "./slices/artifactSlice";
import uiReducer from "./slices/uiSlice";
import gameReducer from "./slices/gameSlice";
import aiReducer from "./slices/aiSlice";
import audioReducer from "./slices/audioSlice";
import collectionReducer from "./slices/collectionSlice";
import learningReducer from "./slices/learningSlice";
import questReducer from "./slices/questSlice";
import shopReducer from "./slices/shopSlice";
import categoryReducer from "./slices/categorySlice";
import reviewReducer from "./slices/reviewSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    heritage: heritageReducer,
    artifact: artifactReducer,
    ui: uiReducer,
    game: gameReducer,
    ai: aiReducer,
    audio: audioReducer,
    collection: collectionReducer,
    learning: learningReducer,
    quest: questReducer,
    shop: shopReducer,
    category: categoryReducer,
    review: reviewReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"],
      },
    }),
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
