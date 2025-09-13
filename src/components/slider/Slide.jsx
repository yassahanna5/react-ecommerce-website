import React, { Component } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./slide.css";

export default class PauseOnHover extends Component {
  render() {
    const settings = {
      dots: true,
      infinite: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 1000, // 2 ثواني لكل صورة
      pauseOnHover: true,
      arrows: false,
    };

    return (
      <div className="slide">
        <Slider {...settings}>
          <div>
            <img
              src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200"
              alt="Smartphone"
            />
          </div>
          <div>
            <img
              src="https://unsplash.com/photos/a-group-of-four-cell-phones-sitting-next-to-each-other-uoUuGpYR79c?utm_content=creditShareLink&utm_medium=referral&utm_source=unsplash"
              alt="Headphones"
            />
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=1200"
              alt="Laptop"
            />
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1606813902912-c4c945b83f59?w=1200"
              alt="Smartwatch"
            />
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1503602642458-232111445657?w=1200"
              alt="Camera"
            />
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1611078489935-0cb3e4619f47?w=1200"
              alt="Gaming Console"
            />
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1616331378868-c15a8f43c3e2?w=1200"
              alt="VR Headset"
            />
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1616594039964-b11c6d1b5a1f?w=1200"
              alt="Tablet"
            />
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200"
              alt="Drone"
            />
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1606813903061-72ef08d8d8e0?w=1200"
              alt="Smart Speaker"
            />
          </div>
        </Slider>
      </div>
    );
  }
}
