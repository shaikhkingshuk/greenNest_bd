import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

export default function SloganSlider() {
  const slides = [
    {
      image:
        "https://images.unsplash.com/photo-1585204529434-c9b617366243?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=811",
      slogan: "Breathe Easy with Green Friends 🌿",
    },
    {
      image:
        "https://images.unsplash.com/photo-1551538720-4427e4510937?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074",
      slogan: "Grow Love, Grow Life 🌸",
    },
    {
      image:
        "https://images.unsplash.com/photo-1463320898484-cdee8141c787?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
      slogan: "Bring Nature Home 🌼",
    },
    {
      image:
        "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
      slogan: "Plants Make People Happy 🌱",
    },
  ];

  return (
    <div className="w-full h-[60vh] md:h-[70vh] rounded-3xl overflow-hidden relative z-0">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop={true}
        className="w-full h-full z-0"
      >
        {slides.map((item, i) => (
          <SwiperSlide key={i}>
            <div className="relative w-full h-full">
              <img
                src={item.image}
                alt={item.slogan}
                className="w-full h-full object-cover"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              {/* Text */}
              <div className="absolute bottom-12 left-8 md:left-16 text-white">
                <h2 className="text-2xl md:text-4xl font-bold drop-shadow-lg">
                  {item.slogan}
                </h2>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
