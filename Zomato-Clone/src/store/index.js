import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';

const storage = {
  getItem: (key) => {
    return Promise.resolve(sessionStorage.getItem(key));
  },
  setItem: (key, value) => {
    sessionStorage.setItem(key, value);
    return Promise.resolve(value);
  },
  removeItem: (key) => {
    sessionStorage.removeItem(key);
    return Promise.resolve();
  },
};
import authReducer from './authSlice';
import foodReducer from './foodSlice';
import orderReducer from './orderSlice';
import { injectStore } from '../utils/api';

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth'] 
};

const rootReducer = combineReducers({
  auth: authReducer,
  food: foodReducer,
  order: orderReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, 
    }),
});

export const persistor = persistStore(store);

injectStore(store);
