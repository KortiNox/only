import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
  devTools: true,
  reducer: {},
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredPaths: ["modal.data"],
        ignoredActions: ["modal/showModal"],
      },
    }).concat(),
});

export type TypeRootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
