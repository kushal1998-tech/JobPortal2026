import { configureStore, combineReducers } from "@reduxjs/toolkit";
import authReducer from './authSlice'
import jobSlice from './jobSlice'
import companySlice from './companySlice'
import applicationSlice from './applicationSlice'
import {
    persistStore,
    persistReducer,
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
} from 'redux-persist'

// Custom storage
const storage = {
    getItem: (key) => {
        return Promise.resolve(localStorage.getItem(key))
    },
    setItem: (key, value) => {
        localStorage.setItem(key, value)
        return Promise.resolve(value)
    },
    removeItem: (key) => {
        localStorage.removeItem(key)
        return Promise.resolve()
    }
}

const persistConfig = {
    key: 'root',
    version: 1,
    storage,
}

const rootReducer = combineReducers({
    auth: authReducer,
    job: jobSlice,
    company:companySlice,
    application:applicationSlice,
})

const persistedReducer = persistReducer(persistConfig, rootReducer)

const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        })
})

export const persistor = persistStore(store)
export default store;
