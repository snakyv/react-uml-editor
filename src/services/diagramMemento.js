export const DIAGRAM_STORAGE_KEY = "uml-editor-last-session";

function deepClone(value) {
    return JSON.parse(JSON.stringify(value));
}

export function createDiagramSnapshot(diagramState) {
    return deepClone({
        elements: diagramState.elements ?? [],
        connections: diagramState.connections ?? []
    });
}

export function createMemento(diagramState, savedAt = new Date().toISOString()) {
    return {
        savedAt,
        snapshot: createDiagramSnapshot(diagramState)
    };
}

export function saveMemento(
    storage,
    diagramState,
    key = DIAGRAM_STORAGE_KEY,
    savedAt = new Date().toISOString()
) {
    const memento = createMemento(diagramState, savedAt);
    storage.setItem(key, JSON.stringify(memento));
    return memento;
}

export function loadMemento(storage, key = DIAGRAM_STORAGE_KEY) {
    const raw = storage.getItem(key);

    if (!raw) {
        return null;
    }

    try {
        const parsed = JSON.parse(raw);

        if (!parsed.snapshot) {
            return null;
        }

        return parsed;
    } catch {
        return null;
    }
}

export function restoreDiagramState(storage, key = DIAGRAM_STORAGE_KEY) {
    const memento = loadMemento(storage, key);

    if (!memento) {
        return null;
    }

    return deepClone(memento.snapshot);
}

export function hasStoredMemento(storage, key = DIAGRAM_STORAGE_KEY) {
    return Boolean(loadMemento(storage, key));
}

export function createAutosaveController({
                                             storage,
                                             getState,
                                             intervalMs = 5000,
                                             key = DIAGRAM_STORAGE_KEY,
                                             setIntervalFn = setInterval,
                                             clearIntervalFn = clearInterval,
                                             onSaved
                                         }) {
    let intervalId = null;

    const saveCurrentState = () => {
        const memento = saveMemento(storage, getState(), key);

        if (onSaved) {
            onSaved(memento.savedAt, memento.snapshot);
        }

        return memento;
    };

    const stop = () => {
        if (intervalId !== null) {
            clearIntervalFn(intervalId);
            intervalId = null;
        }
    };

    const start = () => {
        if (intervalId === null) {
            intervalId = setIntervalFn(saveCurrentState, intervalMs);
        }

        return stop;
    };

    return {
        start,
        stop,
        saveCurrentState
    };
}