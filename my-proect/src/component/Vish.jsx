import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const Vish = () => {
  const [images, setImages] = useState([]);
  const cardRefs = useRef([]); 


  const getImage = async () => {
    try {
      const response = await fetch("https://picsum.photos/v2/list");
      const data = await response.json();
      setImages(data);
    } catch (error) {
      console.log("Error fetching image:", error);
    }
  };

  
  useEffect(() => {
    getImage();
  }, []);

  
  const handleEnter = (index) => {
    gsap.to(cardRefs.current[index], {
      scale: 1.15,
      y: -20,
      duration: 0.4,
      ease: "power3.out",
      boxShadow: "0px 15px 30px rgba(0,0,0,0.3)",
    });
  };


  const handleLeave = (index) => {
    gsap.to(cardRefs.current[index], {
      scale: 1,
      y: 0,
      duration: 0.4,
      ease: "power3.inOut",
      boxShadow: "0px 0px 0px rgba(0,0,0,0)",
    });
  };

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {images.length > 0 ? (
        images.map((elem, index) => (
          <div
            key={elem.id}
            ref={(el) => (cardRefs.current[index] = el)}
            onMouseEnter={() => handleEnter(index)}
            onMouseLeave={() => handleLeave(index)}
            className="p-4 bg-white shadow-lg rounded-2xl cursor-pointer transform transition-all"
          >
            <img
              className="h-40 w-full object-cover rounded-xl"
              src={elem.download_url}
              alt={elem.author}
            />
            <p className="text-sm mt-2 text-gray-700 leading-4 text-center font-bold">
              {elem.author}
            </p>
          </div>
        ))
      ) : (
        <p className="text-center text-gray-500 font-semibold col-span-4">
          Loading images...
        </p>
      )}
    </div>
  );
};

export default Vish;
