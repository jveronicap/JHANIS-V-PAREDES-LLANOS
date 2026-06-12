import React, { useState } from "react";
import DepBootStrapCarr from "react-bootstrap/Carousel";
import { Link } from "react-router-dom"; // IMPORTANTE: Importamos Link

const Img1 =
  "https://intecsa.com.bo/wp-content/uploads/2024/07/ESCANER-FUJITSU-FI-7260-2.jpg";
const Img2 =
  "https://intecsa.com.bo/wp-content/uploads/2024/07/ESCANER-FUJITSU-FI-7280-2.jpg";
const Img3 = "https://intecsa.com.bo/wp-content/uploads/2024/07/FI7600-2.jpg";

function Escaners() {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex, e) => {
    setIndex(selectedIndex);
  };

  return (
    <DepBootStrapCarr activeIndex={index} onSelect={handleSelect}>
      {/* PRIMER ITEM */}
      <DepBootStrapCarr.Item>
        <img
          className="w-75 h-50 d-inline-block img-fluid rounded card-img-top" // Clases unificadas
          src={Img1}
          alt="Scanner Fujitsu 1"
        />
        {/* El link apunta a la ruta "/formulario" definida en App.js */}
        <br />
        <Link to="/formulario" className="btn btn-primary">
          Comprar
        </Link>
      </DepBootStrapCarr.Item>

      {/* SEGUNDO ITEM */}
      <DepBootStrapCarr.Item>
        <img
          className="w-75 h-50 d-inline-block img-fluid rounded card-img-top"
          src={Img2}
          alt="Scanner Fujitsu 2"
        />{" "}
        <br />
        <Link to="/formulario" className="btn btn-primary">
          {" "}
          Comprar
        </Link>
      </DepBootStrapCarr.Item>

      {/* TERCER ITEM */}
      <DepBootStrapCarr.Item>
        <img
          className="w-75 h-50 d-inline-block img-fluid rounded card-img-top"
          src={Img3}
          alt="Scanner Fujitsu 3"
        />{" "}
        <br />
        <Link to="/formulario" className="btn btn-primary">
          Comprar
        </Link>
      </DepBootStrapCarr.Item>
    </DepBootStrapCarr>
  );
}

export default Escaners;
