import { Nav, Container, Navbar as BootstrapNavbar } from "react-bootstrap";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

import "./App.css";
import Game from "./pages/Game";
import Home from "./pages/Home";

function App() {

  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);

  const [stats, setStats] = useState({
    gamesPlayed: 0,
    matches: 0
  });

  // Load stats from localStorage
  useEffect(() => {
    const updateStats = () => {
      const gamesPlayed = Number(localStorage.getItem("gamesPlayed")) || 0;
      const matches = Number(localStorage.getItem("matches")) || 0;

      setStats({ gamesPlayed, matches });
    };

    updateStats();

    // updates if another tab changes storage
    window.addEventListener("storage", updateStats);

    return () => window.removeEventListener("storage", updateStats);
  }, []);

  const accuracy =
    stats.gamesPlayed === 0
      ? 0
      : Math.round((stats.matches / stats.gamesPlayed) * 100);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <BrowserRouter>

      <BootstrapNavbar expand="lg" className="custom-navbar">

        <Container>

          <Nav className="ms-auto">

            <Nav.Link onClick={() => window.location.href = '/'}>
              Home
            </Nav.Link>

            <div className="menu-wrapper" ref={menuRef}>

              <span
                className="hamburger"
                onClick={() => setShowMenu(prev => !prev)}
              >
                Stats Menu ☰
              </span>

              {showMenu && (
                <div className="menu-panel">
                  <h3><u>Game Stats</u></h3>
                  <p>Games Played: {stats.gamesPlayed}</p>
                  <p>Matches: {stats.matches}</p>
                  <p>Accuracy: {accuracy}%</p>
                </div>
              )}

            </div>

          </Nav>

        </Container>
      </BootstrapNavbar>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/game" element={<Game />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;