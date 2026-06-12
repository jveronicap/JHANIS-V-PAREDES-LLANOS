import { BrowserRouter, Route, Routes } from "react-router-dom"; // Corregido: 'import' en minúscula
import "./App.css";

import NavBar from "./Componentes/NavBar/NavBar";
import Home from "./Componentes/Home/Home";
import Footer from "./Componentes/Footer/Footer";

import Escaners from "./Componentes/Escaners/Escaners.js";
import Portatil from "./Componentes/Portatiles/Portatiles.js";
import PCescritorio from "./Componentes/Pcescritorio/Pcescritorio.js";
import Impresoras from "./Componentes/Impresoras/Impresoras.js";
import Contactanos from "./Componentes/Contactanos/Contactanos.js";

// NUEVO: Importamos el Formulario.
// Asumí que el archivo se llama "formulario.js" y está en la carpeta de Escaners.
import { Formulario } from "./Componentes/Portatiles/Compra";
import Venta from "./Componentes/Portatiles/Venta";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Escaners" element={<Escaners />} />
          <Route path="/Portatiles" element={<Portatil />} />
          <Route path="/Pcescritorio" element={<PCescritorio />} />
          <Route path="/Impresoras" element={<Impresoras />} />
          <Route path="/contactos" element={<Contactanos />} />

          {/* NUEVO: Esta es la ruta que carga el formulario */}
          <Route path="/Compra" element={<Formulario />} />
          <Route path="/Venta" element={<Venta />} />

          {/*<Route path="/venta" element={<Venta />} />*/}
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}
export default App;
