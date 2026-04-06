function getElementCenter(element) {
    const width = element.type === "actor" ? 130 : 190;
    const height = element.type === "actor" ? 110 : 150;

    return {
        x: element.x + width / 2,
        y: element.y + height / 2
    };
}

function Connections({ elements, connections }) {
    return (
        <svg className="diagram-connections">
            {connections.map((connection) => {
                const from = elements.find((element) => element.id === connection.from);
                const to = elements.find((element) => element.id === connection.to);

                if (!from || !to) {
                    return null;
                }

                const start = getElementCenter(from);
                const end = getElementCenter(to);

                return (
                    <line
                        key={connection.id}
                        x1={start.x}
                        y1={start.y}
                        x2={end.x}
                        y2={end.y}
                        stroke="#1f2937"
                        strokeWidth="2"
                    />
                );
            })}
        </svg>
    );
}

export default Connections;