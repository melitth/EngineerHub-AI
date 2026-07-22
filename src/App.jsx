import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import "./index.css";


function App() {

  return (
    <div className="app">

      <Sidebar />

      <main className="main">

        <Navbar />

        <div className="dashboard">

          <h1>EngineerHub AI</h1>

          <p>
            Engineering intelligence dashboard
          </p>

        </div>

      </main>

    </div>
  );

}

export default App;