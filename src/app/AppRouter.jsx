/**
 * Enrutador principal de la aplicación
 * Define las rutas públicas del sistema
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import PublicLayout from "../layouts/PublicLayout.jsx";
import AgendaView from "../features/citas/AgendaView.jsx";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<AgendaView />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
