import AppHeader from "./components/AppHeader.jsx";
import DiagramContainer from "./containers/DiagramContainer.jsx";

function App() {
  return (
      <div className="app-shell">
        <AppHeader />
        <main className="page-content">
          <DiagramContainer />
        </main>
      </div>
  );
}

export default App;