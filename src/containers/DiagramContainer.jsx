import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    addConnection,
    addElement,
    clearDiagram,
    loadDiagram,
    moveElement,
    startDrag,
    stopDrag,
    toggleSelectElement
} from "../actions/diagramActions.js";
import DiagramCanvas from "../components/DiagramCanvas.jsx";
import Toolbar from "../components/Toolbar.jsx";
import { useAutosave } from "../hooks/useAutosave.js";
import { useElementFactory } from "../hooks/useElementFactory.js";
import { restoreDiagramState } from "../services/diagramMemento.js";

function DiagramContainer() {
    const dispatch = useDispatch();
    const diagramState = useSelector((state) => state.diagram);
    const { elements, connections, selectedIds, draggingId } = diagramState;
    const { createElement } = useElementFactory();
    const lastSavedAt = useAutosave(diagramState, 5000);

    const [sessionMessage, setSessionMessage] = useState("");

    useEffect(() => {
        const restoredState = restoreDiagramState(window.localStorage);

        if (restoredState) {
            dispatch(loadDiagram(restoredState));
            setSessionMessage("Останню сесію успішно відновлено автоматично");
        }
    }, [dispatch]);

    const handleAddClass = () => {
        dispatch(addElement(createElement("class", elements.length)));
        setSessionMessage("");
    };

    const handleAddActor = () => {
        dispatch(addElement(createElement("actor", elements.length)));
        setSessionMessage("");
    };

    const handleElementMouseDown = (id) => {
        dispatch(startDrag(id));
    };

    const handleCanvasMouseUp = () => {
        dispatch(stopDrag());
    };

    const handleCanvasMouseMove = (event) => {
        if (draggingId === null) {
            return;
        }

        const bounds = event.currentTarget.getBoundingClientRect();
        const x = Math.max(0, event.clientX - bounds.left - 90);
        const y = Math.max(0, event.clientY - bounds.top - 55);

        dispatch(moveElement(draggingId, x, y));
    };

    const handleElementClick = (id) => {
        dispatch(toggleSelectElement(id));
    };

    const handleConnectSelected = () => {
        if (selectedIds.length !== 2) {
            return;
        }

        dispatch(
            addConnection({
                id: Date.now(),
                from: selectedIds[0],
                to: selectedIds[1],
                type: "association"
            })
        );
    };

    const handleRestoreSession = () => {
        const restoredState = restoreDiagramState(window.localStorage);

        if (restoredState) {
            dispatch(loadDiagram(restoredState));
            setSessionMessage("Стан діаграми відновлено з останнього автозбереження");
        } else {
            setSessionMessage("Збережена сесія відсутня");
        }
    };

    const handleClearDiagram = () => {
        dispatch(clearDiagram());
        setSessionMessage("Діаграму очищено. Порожній стан буде збережено під час наступного автозбереження");
    };

    return (
        <div className="diagram-page">
            <Toolbar
                onAddClass={handleAddClass}
                onAddActor={handleAddActor}
                onConnectSelected={handleConnectSelected}
                onRestoreSession={handleRestoreSession}
                onClearDiagram={handleClearDiagram}
                selectedCount={selectedIds.length}
                lastSavedAt={lastSavedAt}
                sessionMessage={sessionMessage}
            />

            <DiagramCanvas
                elements={elements}
                connections={connections}
                selectedIds={selectedIds}
                onCanvasMouseMove={handleCanvasMouseMove}
                onCanvasMouseUp={handleCanvasMouseUp}
                onElementMouseDown={handleElementMouseDown}
                onElementClick={handleElementClick}
            />
        </div>
    );
}

export default DiagramContainer;