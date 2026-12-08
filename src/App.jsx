
import { useState, useEffect } from "react";

import {
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

const STORAGE_KEY = "skycast-temperature-unit";

function App() {

  const [unit, setUnit] = useState(() => {

    const savedUnit =
      localStorage.getItem(STORAGE_KEY);

    return savedUnit === "fahrenheit"
      ? "fahrenheit"
      : "celsius";

  });

  // Save temperature preference
  useEffect(() => {

    localStorage.setItem(
      STORAGE_KEY,
      unit
    );

  }, [unit]);

  // Toggle temperature unit
  const toggleUnit = () => {

    setUnit((previousUnit) =>
      previousUnit === "celsius"
        ? "fahrenheit"
        : "celsius"
    );

  };

  return (

    <div className="app">

      <Navbar />

      <main className="main">

        <Routes>

          <Route
            path="/"
            element={
              <Home
                unit={unit}
                onToggleUnit={toggleUnit}
              />
            }
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />

          <Route
            path="*"
            element={
              <h1>404 - Page Not Found</h1>
            }
          />

        </Routes>

      </main>

      <footer>
        SkyCast Weather Dashboard
      </footer>

    </div>

  );

}

export default App;
