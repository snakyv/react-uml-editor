import {
    ADD_CONNECTION,
    ADD_ELEMENT,
    CLEAR_DIAGRAM,
    CLEAR_SELECTION,
    LOAD_DIAGRAM,
    MOVE_ELEMENT,
    START_DRAG,
    STOP_DRAG,
    TOGGLE_SELECT_ELEMENT
} from "../actions/diagramActions.js";

const initialState = {
    elements: [],
    connections: [],
    draggingId: null,
    selectedIds: []
};

function toggleSelection(selectedIds, id) {
    if (selectedIds.includes(id)) {
        return selectedIds.filter((itemId) => itemId !== id);
    }

    if (selectedIds.length >= 2) {
        return [selectedIds[1], id];
    }

    return [...selectedIds, id];
}

export default function diagramReducer(state = initialState, action) {
    switch (action.type) {
        case ADD_ELEMENT:
            return {
                ...state,
                elements: [...state.elements, action.payload]
            };

        case MOVE_ELEMENT:
            return {
                ...state,
                elements: state.elements.map((element) =>
                    element.id === action.payload.id
                        ? { ...element, x: action.payload.x, y: action.payload.y }
                        : element
                )
            };

        case START_DRAG:
            return {
                ...state,
                draggingId: action.payload
            };

        case STOP_DRAG:
            return {
                ...state,
                draggingId: null
            };

        case TOGGLE_SELECT_ELEMENT:
            return {
                ...state,
                selectedIds: toggleSelection(state.selectedIds, action.payload)
            };

        case CLEAR_SELECTION:
            return {
                ...state,
                selectedIds: []
            };

        case ADD_CONNECTION: {
            const { from, to } = action.payload;

            if (!from || !to || from === to) {
                return state;
            }

            const alreadyExists = state.connections.some(
                (connection) =>
                    (connection.from === from && connection.to === to) ||
                    (connection.from === to && connection.to === from)
            );

            if (alreadyExists) {
                return {
                    ...state,
                    selectedIds: []
                };
            }

            return {
                ...state,
                connections: [...state.connections, action.payload],
                selectedIds: []
            };
        }

        case LOAD_DIAGRAM:
            return {
                ...state,
                elements: action.payload?.elements ?? [],
                connections: action.payload?.connections ?? [],
                draggingId: null,
                selectedIds: []
            };

        case CLEAR_DIAGRAM:
            return {
                elements: [],
                connections: [],
                draggingId: null,
                selectedIds: []
            };

        default:
            return state;
    }
}