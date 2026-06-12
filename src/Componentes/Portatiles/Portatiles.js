import React, { useState } from "react";
import DepBootStrapCarr from "react-bootstrap/Carousel";
import { Link } from "react-router-dom"; // IMPORTANTE: Importamos Link

const Img1 =
  "https://intecsa.com.bo/wp-content/uploads/2024/07/LATITUDE-3420-2.jpg";
const Img2 =
  "https://intecsa.com.bo/wp-content/uploads/2024/07/DELL-NB-2n1-Inspiron-14-5410-2.jpg";
const Img3 =
  "https://intecsa.com.bo/wp-content/uploads/2024/07/NB-HP-PROBOOK-450-G8-2.jpg";

function Portatiles() {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex, e) => {
    setIndex(selectedIndex);
  };

  return (
    <DepBootStrapCarr activeIndex={index} onSelect={handleSelect}>
      <DepBootStrapCarr.Item>
        <img
          className="w-75 h-50 d-inline-block img-fluid rounded card-img-top" // Clases unificadas
          class="card-img-top"
          src={Img1}
          alt="Waterfall"
        />
        <br />
        <Link to="/Compra" className="btn btn-primary">
          Comprar
        </Link>
      </DepBootStrapCarr.Item>
      <DepBootStrapCarr.Item>
        <img
          className="w-75 h-50 d-inline-block img-fluid rounded card-img-top"
          class="card-img-top"
          src={Img2}
          alt="Sunset Over the Sea"
        />
        <br />
        <Link to="/Compra" className="btn btn-primary">
          Comprar
        </Link>
      </DepBootStrapCarr.Item>
      <DepBootStrapCarr.Item>
        <img
          className="w-75 h-50 d-inline-block img-fluid rounded card-img-top"
          src={Img3}
          class="card-img-top"
          alt="Sunset over the Sea"
        />
        <br />
        <Link to="/Compra" className="btn btn-primary">
          Comprar
        </Link>
      </DepBootStrapCarr.Item>
    </DepBootStrapCarr>
  );
}

export default Portatiles;
