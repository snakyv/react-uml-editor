import Connections from "./Connections.jsx";
import UmlElement from "./UmlElement.jsx";

function DiagramCanvas({
                           elements,
                           connections,
                           selectedIds,
                           onCanvasMouseMove,
                           onCanvasMouseUp,
                           onElementMouseDown,
                           onElementClick
                       }) {
    return (
        <section className="diagram-section">
            <div
                className="diagram-canvas"
                onMouseMove={onCanvasMouseMove}
                onMouseUp={onCanvasMouseUp}
                onMouseLeave={onCanvasMouseUp}
            >
                <Connections elements={elements} connections={connections} />

                {elements.map((element) => (
                    <UmlElement
                        key={element.id}
                        element={element}
                        isSelected={selectedIds.includes(element.id)}
                        onMouseDown={onElementMouseDown}
                        onClick={onElementClick}
                    />
                ))}

                {elements.length === 0 && (
                    <div className="diagram-placeholder">
                        <h3>Діаграма порожня</h3>
                        <p>
                            Додайте клас або актора, після чого переміщуйте елементи мишею,
                            з’єднуйте їх та перевіряйте автозбереження
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}

export default DiagramCanvas;