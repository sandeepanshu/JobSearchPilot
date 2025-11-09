import { configureStore, combineReducers } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import { createLogger } from "redux-logger";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

import authReducer from "./slices/authSlice"; // your auth slice
import rootSaga from "./sagas"; // root saga entry file

// ✅ Combine all reducers here
const rootReducer = combineReducers({
  auth: authReducer,
  // add other reducers like jobs, applications, settings etc.
});

// ✅ Persist config
const persistConfig = {
  key: "jobcopilot",
  storage,
};

// ✅ Create persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// ✅ Middleware setup
const sagaMiddleware = createSagaMiddleware();
const loggerMiddleware = createLogger();

const isProduction = process.env.NODE_ENV === "production";

// ✅ Configure store
const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: false, // disable thunk since we're using saga
      serializableCheck: false, // persist requires this off
    }).concat(isProduction ? [sagaMiddleware] : [sagaMiddleware, loggerMiddleware]),
  devTools: !isProduction,
});

// ✅ Run saga
sagaMiddleware.run(rootSaga);

// ✅ Persistor for redux-persist
export const persistor = persistStore(store);

// ✅ Type-safe exports (if using TypeScript)
export const RootState = store.getState;
export const AppDispatch = store.dispatch;

export default store;
