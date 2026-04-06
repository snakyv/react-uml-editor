import assert from "node:assert/strict";
import {
    createAutosaveController,
    restoreDiagramState,
    saveMemento
} from "../src/services/diagramMemento.js";

function createMemoryStorage() {
    let data = {};

    return {
        getItem(key) {
            return Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null;
        },
        setItem(key, value) {
            data[key] = String(value);
        },
        clear() {
            data = {};
        }
    };
}

function createSampleState() {
    return {
        elements: [
            {
                id: 1,
                type: "class",
                name: "User",
                attributes: ["id: number", "name: string"],
                methods: ["login()"],
                x: 100,
                y: 120
            },
            {
                id: 2,
                type: "actor",
                name: "Client",
                x: 420,
                y: 180
            }
        ],
        connections: [
            {
                id: 10,
                from: 1,
                to: 2,
                type: "association"
            }
        ]
    };
}

describe("Варіант 6. Автозбереження та відновлення сесії з патерном Memento", () => {
    it("коректно зберігає стан через заданий проміжок часу", () => {
        const storage = createMemoryStorage();
        const state = createSampleState();

        let scheduledCallback = null;
        let capturedInterval = null;

        const controller = createAutosaveController({
            storage,
            getState: () => state,
            intervalMs: 3000,
            setIntervalFn: (callback, interval) => {
                scheduledCallback = callback;
                capturedInterval = interval;
                return 1;
            },
            clearIntervalFn: () => {}
        });

        controller.start();

        assert.equal(capturedInterval, 3000);
        assert.equal(typeof scheduledCallback, "function");

        scheduledCallback();

        const restored = restoreDiagramState(storage);

        assert.equal(restored.elements.length, 2);
        assert.equal(restored.connections.length, 1);
    });

    it("відновлює елементи після закриття і повторного відкриття застосунку", () => {
        const storage = createMemoryStorage();
        const state = createSampleState();

        saveMemento(storage, state);

        const restored = restoreDiagramState(storage);

        assert.equal(restored.elements.length, state.elements.length);
        assert.deepEqual(restored.elements, state.elements);
    });

    it("відновлює зв’язки між елементами", () => {
        const storage = createMemoryStorage();
        const state = createSampleState();

        saveMemento(storage, state);

        const restored = restoreDiagramState(storage);

        assert.equal(restored.connections.length, state.connections.length);
        assert.deepEqual(restored.connections, state.connections);
    });

    it("зберігає цілісність даних при декількох послідовних автозбереженнях", () => {
        const storage = createMemoryStorage();

        let currentState = {
            elements: [
                {
                    id: 1,
                    type: "class",
                    name: "User",
                    attributes: ["id: number"],
                    methods: ["save()"],
                    x: 50,
                    y: 50
                }
            ],
            connections: []
        };

        let scheduledCallback = null;

        const controller = createAutosaveController({
            storage,
            getState: () => currentState,
            intervalMs: 5000,
            setIntervalFn: (callback) => {
                scheduledCallback = callback;
                return 1;
            },
            clearIntervalFn: () => {}
        });

        controller.start();

        scheduledCallback();

        currentState = {
            elements: [
                {
                    id: 1,
                    type: "class",
                    name: "UserUpdated",
                    attributes: ["id: number", "email: string"],
                    methods: ["save()", "remove()"],
                    x: 200,
                    y: 220
                },
                {
                    id: 2,
                    type: "actor",
                    name: "Admin",
                    x: 500,
                    y: 250
                }
            ],
            connections: [
                {
                    id: 20,
                    from: 1,
                    to: 2,
                    type: "association"
                }
            ]
        };

        scheduledCallback();

        const restored = restoreDiagramState(storage);

        assert.equal(restored.elements.length, 2);
        assert.equal(restored.connections.length, 1);
        assert.equal(restored.elements[0].name, "UserUpdated");
        assert.equal(restored.elements[1].name, "Admin");
    });
});