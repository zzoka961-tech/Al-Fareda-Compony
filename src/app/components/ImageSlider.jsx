"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const images = [
   "/images2.jpeg",
    "/images3.jpeg",
    "/images4.jpeg",
    "/images5.jpeg",
    "/images6.jpg",
    "/images7.jpg" ,
    "/images8.jpg" ,
    "/images9.jpg",
    "/images10.jpg",
    "/d48bb1dc-477b-4376-9f46-426cf0316bbd.png"
];

export default function ImageSlider() {
  return (
    <div className="py-10 ">
     

      <Swiper
        modules={[Autoplay]}
        spaceBetween={20}
        slidesPerView={3}
        loop={true}
        autoplay={{
          delay: 1000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          640: { slidesPerView: 3 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 3 },
        }}
      >
        {images.map((img, i) => (
          <SwiperSlide key={i}>
            <div className="overflow-hidden rounded-xl shadow-lg">
              <img
                src={img}
                alt="project"
                className="w-full h-56 object-cover hover:scale-110 transition duration-500"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}