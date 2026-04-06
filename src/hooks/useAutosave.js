import { useEffect, useRef, useState } from "react";
import { createAutosaveController } from "../services/diagramMemento.js";

export function useAutosave(diagramState, intervalMs = 5000) {
    const stateRef = useRef(diagramState);
    const [lastSavedAt, setLastSavedAt] = useState(null);

    useEffect(() => {
        stateRef.current = diagramState;
    }, [diagramState]);

    useEffect(() => {
        const controller = createAutosaveController({
            storage: window.localStorage,
            getState: () => stateRef.current,
            intervalMs,
            onSaved: (savedAt) => setLastSavedAt(savedAt)
        });

        const stop = controller.start();

        return () => {
            stop();
        };
    }, [intervalMs]);

    return lastSavedAt;
}