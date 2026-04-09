import './App.css';

function App() {
  return (
    <main className="App">
      <section className="App-panel">
        <p className="App-eyebrow">Create React App remote</p>
        <h1 className="App-title">MFE7</h1>
        <p className="App-copy">
          This app keeps the full Create React App structure while exposing a
          web component for the Angular shell through Module Federation.
        </p>
        <ul className="App-list">
          <li>Standalone dev app at <code>http://localhost:4902</code></li>
          <li>Remote entry at <code>/remoteEntry.js</code></li>
          <li>Shell route at <code>/mfe7</code></li>
        </ul>
      </section>
    </main>
  );
}

export default App;
