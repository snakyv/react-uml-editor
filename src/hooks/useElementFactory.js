function createId() {
    return Date.now() + Math.floor(Math.random() * 100000);
}

function getDefaultPosition(index) {
    const column = index % 3;
    const row = Math.floor(index / 3);

    return {
        x: 40 + column * 240,
        y: 40 + row * 190
    };
}

export function useElementFactory() {
    const createElement = (type, index) => {
        const position = getDefaultPosition(index);

        if (type === "actor") {
            return {
                id: createId(),
                type: "actor",
                name: `Actor${index + 1}`,
                x: position.x,
                y: position.y
            };
        }

        return {
            id: createId(),
            type: "class",
            name: `Class${index + 1}`,
            attributes: ["id: number", "name: string"],
            methods: ["save()", "remove()"],
            x: position.x,
            y: position.y
        };
    };

    return { createElement };
}