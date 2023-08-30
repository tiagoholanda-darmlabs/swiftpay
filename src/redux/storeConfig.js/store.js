import { applyMiddleware, createStore, compose } from "redux";
import thunkMiddleware from "redux-thunk";
import { composeWithDevTools } from "redux-devtools-extension";
// import { createLogger } from 'redux-logger';
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

import rootReducer from "../reducers/rootReducers";

// const enhancersTron =
//  process.env.NODE_ENV === "development" ? console.tron.createEnhancer() : "";
// const loggerMiddleware = createLogger();
const persistConfig = {
    key: "root",
    storage,
    blacklist: ["exception"]
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export function configureRedux(preloadedState = {}) {
    const middlewares = [thunkMiddleware]; // loggerMiddleware
    const middlewareEnhancer = composeWithDevTools(
        applyMiddleware(...middlewares),
        typeof window._REDUX_DEVTOOLS_EXTENSION_ === "undefined"
            ? a => a
            : window._REDUX_DEVTOOLS_EXTENSION_ && window._REDUX_DEVTOOLS_EXTENSION_()
    );

    const enhancers = [middlewareEnhancer];
    const composedEnhancers = compose(...enhancers);
    const initialState = {};

    const store = createStore(persistedReducer, initialState, composedEnhancers);
    const persistor = persistStore(store);

    return { store, persistor };
}