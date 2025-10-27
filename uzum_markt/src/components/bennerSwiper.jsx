// components/BannerSwiper.jsx
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

const BannerSwiper = () => {
  const banners = [
    {
      id: 1,
      title: "Ulgurji narxlarda",
      discount: "-30% gacha",
      product: "Persil Color 3kg",
      image: "/images/persil.png",
    },
    {
      id: 2,
      title: "Yozgi aksiya",
      discount: "-20% gacha",
      product: "Cola, 2L",
      image: "/images/cola.png",
    },
    {
      id: 2,
      title: "Yozgi aksiya",
      discount: "-20% gacha",
      product: "Cola, 2L",
      image: "/images/cola.png",
    },
    {
      id: 2,
      title: "Yozgi aksiya",
      discount: "-20% gacha",
      product: "Cola, 2L",
      image: "/images/cola.png",
    },
    {
      id: 2,
      title: "Yozgi aksiya",
      discount: "-20% gacha",
      product: "Cola, 2L",
      image: "/images/cola.png",
    },
    {
      id: 2,
      title: "Yozgi aksiya",
      discount: "-20% gacha",
      product: "Cola, 2L",
      image: "/images/cola.png",
    },
    {
      id: 2,
      title: "Yozgi aksiya",
      discount: "-20% gacha",
      product: "Cola, 2L",
      image: "/images/cola.png",
    },
    {
      id: 2,
      title: "Yozgi aksiya",
      discount: "-20% gacha",
      product: "Cola, 2L",
      image: "/images/cola.png",
    },
    {
      id: 2,
      title: "Yozgi aksiya",
      discount: "-20% gacha",
      product: "Cola, 2L",
      image: "/images/cola.png",
    },
    {
      id: 2,
      title: "Yozgi aksiya",
      discount: "-20% gacha",
      product: "Cola, 2L",
      image: "/images/cola.png",
    },
  ];

  return (
    <div className="w-full px-10 mt-6">
      <Swiper
        className="rounded-lg"
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 4000 }}
        pagination={{ clickable: true }}
        modules={[Pagination, Autoplay]}
      >
        {banners.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="flex items-center justify-between bg-blue-50 p-6 rounded-lg h-[500px]">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">{item.title}</h2>
                <p className="text-lg text-red-500 font-semibold">
                  {item.discount}
                </p>
                <p className="text-gray-700">{item.product}</p>
              </div>
              <img src={item.image} alt={item.title} className="w-40 h-auto" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default BannerSwiper;
