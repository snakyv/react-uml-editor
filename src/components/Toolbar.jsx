function formatDateTime(value) {
    if (!value) {
        return "ще не виконувалося";
    }

    return new Date(value).toLocaleString("uk-UA");
}

function Toolbar({
                     onAddClass,
                     onAddActor,
                     onConnectSelected,
                     onRestoreSession,
                     onClearDiagram,
                     selectedCount,
                     lastSavedAt,
                     sessionMessage
                 }) {
    return (
        <section className="toolbar">
            <div className="toolbar__buttons">
                <button className="primary-btn" onClick={onAddClass}>
                    Додати клас
                </button>

                <button className="primary-btn" onClick={onAddActor}>
                    Додати актора
                </button>

                <button
                    className="secondary-btn"
                    onClick={onConnectSelected}
                    disabled={selectedCount !== 2}
                >
                    З’єднати вибрані
                </button>

                <button className="secondary-btn" onClick={onRestoreSession}>
                    Відновити останню сесію
                </button>

                <button className="danger-btn" onClick={onClearDiagram}>
                    Очистити діаграму
                </button>
            </div>

            <div className="toolbar__info">
                <p>Вибрано елементів для з’єднання {selectedCount}</p>
                <p>Автозбереження виконується кожні 5 секунд</p>
                <p>Останнє автозбереження {formatDateTime(lastSavedAt)}</p>
                {sessionMessage && <p className="session-message">{sessionMessage}</p>}
            </div>
        </section>
    );
}

export default Toolbar;