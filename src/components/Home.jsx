import React from "react";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Home() {

    const SliderComponent = Slider.default ? Slider.default : Slider;

    const settings = {
        dots: true,
        fade: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        waitForAnimate: false,
        autoplay: true,
    };

    const images = [
        "https://i.pinimg.com/1200x/68/09/e3/6809e367127531df79431506a3aea05a.jpg",
        "https://i.pinimg.com/736x/ea/11/57/ea11572b2cff30b60a5c227a17456d66.jpg",
        "https://i.pinimg.com/1200x/1f/5b/c7/1f5bc788567c6c722c8d09f0b13a5eac.jpg",
        "https://i.pinimg.com/736x/6d/b1/50/6db1505d7ed8a9c89b9555e165822bdb.jpg",
        "https://i.pinimg.com/736x/7e/b7/5c/7eb75ceb6359ef858100598562466b62.jpg"
    ];

    return (
        <div className="w-[80%] mx-auto mt-10">
            <h2 className="text-2xl font-bold mb-4 text-center">Image Slider</h2>

            <SliderComponent {...settings}>
                {images.map((url, index) => (
                    <div key={index}>
                        <img
                            src={url}
                            alt={`slide-${index}`}
                            className="w-full h-[650px] object-cover rounded-xl"
                        />
                    </div>
                ))}
            </SliderComponent>
        </div>
    );
}