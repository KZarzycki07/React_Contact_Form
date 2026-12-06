import { Routes, Route, NavLink, HashRouter } from "react-router-dom";
import Kontakt from "./kontakt"
import Formularz from "./formularz"
import "./Apps.css";
function Router() {
  return (
    <HashRouter>
      <nav>
       <NavLink className="navv" to="/">
          Kontakt
        </NavLink>
        <NavLink className="navv" to="/formularz">
          Formularz
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Kontakt />} />
        <Route path="/formularz" element={<Formularz />} />
      </Routes>
    </HashRouter>
  );
}

export default Router;