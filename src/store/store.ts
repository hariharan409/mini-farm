import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"; // Uses localStorage by default
import toastReducer from "@/store/slices/toast.slice";
import globalLoaderReducer from "@/store/slices/global.loader.slice";

// 👇 Combine all your reducers
const rootReducer = combineReducers({
    toast: toastReducer,
    globalLoader: globalLoaderReducer,
});

// 👇 redux-persist config
const persistConfig = {
    key: "root",
    storage,
    whitelist: [],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

// 👇 Store setup
export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false, // Required by redux-persist
        }),
});

export const persistor = persistStore(store);

// Types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;