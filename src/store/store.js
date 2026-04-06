import { createStore } from "redux";
import rootReducer from "../reducers/index.js";

const devTools =
    typeof window !== "undefined" && window.__REDUX_DEVTOOLS_EXTENSION__
        ? window.__REDUX_DEVTOOLS_EXTENSION__()
        : undefined;

const store = createStore(rootReducer, devTools);

export default store;