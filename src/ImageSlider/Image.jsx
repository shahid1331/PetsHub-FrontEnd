import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import "./Image.css"; //

const Image = () => {
  const settings = {
    // dots: true,
    infinite: true,
    speed: 400,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
  };

  return (
    <div className="slider-container">
      <Slider {...settings}>
        <div>
          <img src="./prjpic.jpeg" alt="Slide 1" />
        </div>
        <div>
          <img src="prjpic2.jpeg" alt="Slide 2" />
        </div>
        <div>
          <img src="https://petsworld.in/cdn/shop/files/pets-banner4.webp?v=1724321687&width=3000" alt="Slide 3" />
        </div>
      </Slider>
    </div>
  );
};

export default Image;
