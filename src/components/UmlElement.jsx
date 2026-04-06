function UmlElement({ element, isSelected, onMouseDown, onClick }) {
    const baseClass = `uml-element uml-element--${element.type} ${
        isSelected ? "uml-element--selected" : ""
    }`;

    return (
        <div
            className={baseClass}
            style={{
                left: `${element.x}px`,
                top: `${element.y}px`
            }}
            onMouseDown={(event) => {
                event.stopPropagation();
                onMouseDown(element.id);
            }}
            onClick={(event) => {
                event.stopPropagation();
                onClick(element.id);
            }}
        >
            {element.type === "class" ? (
                <>
                    <div className="uml-element__title">{element.name}</div>

                    <div className="uml-element__section">
                        {element.attributes.map((attribute) => (
                            <div key={attribute}>{attribute}</div>
                        ))}
                    </div>

                    <div className="uml-element__section">
                        {element.methods.map((method) => (
                            <div key={method}>{method}</div>
                        ))}
                    </div>
                </>
            ) : (
                <>
                    <div className="uml-actor__icon">◯</div>
                    <div className="uml-element__title">{element.name}</div>
                    <div className="uml-actor__label">Actor</div>
                </>
            )}
        </div>
    );
}

export default UmlElement;