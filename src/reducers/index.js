import { combineReducers } from "redux";
import diagramReducer from "./diagramReducer.js";

const rootReducer = combineReducers({
    diagram: diagramReducer
});

export default rootReducer;