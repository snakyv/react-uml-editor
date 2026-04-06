export const ADD_ELEMENT = "ADD_ELEMENT";
export const MOVE_ELEMENT = "MOVE_ELEMENT";
export const START_DRAG = "START_DRAG";
export const STOP_DRAG = "STOP_DRAG";
export const TOGGLE_SELECT_ELEMENT = "TOGGLE_SELECT_ELEMENT";
export const CLEAR_SELECTION = "CLEAR_SELECTION";
export const ADD_CONNECTION = "ADD_CONNECTION";
export const LOAD_DIAGRAM = "LOAD_DIAGRAM";
export const CLEAR_DIAGRAM = "CLEAR_DIAGRAM";

export function addElement(element) {
    return {
        type: ADD_ELEMENT,
        payload: element
    };
}

export function moveElement(id, x, y) {
    return {
        type: MOVE_ELEMENT,
        payload: { id, x, y }
    };
}

export function startDrag(id) {
    return {
        type: START_DRAG,
        payload: id
    };
}

export function stopDrag() {
    return {
        type: STOP_DRAG
    };
}

export function toggleSelectElement(id) {
    return {
        type: TOGGLE_SELECT_ELEMENT,
        payload: id
    };
}

export function clearSelection() {
    return {
        type: CLEAR_SELECTION
    };
}

export function addConnection(connection) {
    return {
        type: ADD_CONNECTION,
        payload: connection
    };
}

export function loadDiagram(diagram) {
    return {
        type: LOAD_DIAGRAM,
        payload: diagram
    };
}

export function clearDiagram() {
    return {
        type: CLEAR_DIAGRAM
    };
}