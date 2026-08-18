import { useState } from "react";
import "./CarGallery.css";

// Simple image gallery with a large preview and thumbnail strip.
const CarGallery = ({ images, alt }) => {
  const [active, setActive] = useState(0);

  return (
    <div className="de-gallery">
      <div className="de-gallery-main">
        <img src={images[active]} alt={alt} />
      </div>
      {images.length > 1 && (
        <div className="de-gallery-thumbs">
          {images.map((img, i) => (
            <button
              key={img}
              className={`de-gallery-thumb ${i === active ? "active" : ""}`}
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}`}
            >
              <img src={img} alt={`${alt} thumbnail ${i + 1}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CarGallery;
