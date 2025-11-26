import { Factory, DollarSign, Shield, Zap } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function WhyManufacturer() {
  const benefits = [
    {
      icon: DollarSign,
      title: "Direct Factory Pricing",
      description:
        "No middlemen, no markups. Get the best bulk rates directly from our Tirupur manufacturing facility.",
      color: "text-green-500",
    },
    {
      icon: Factory,
      title: "In-House Production",
      description:
        "Polo, Round Neck, Marathon Tees all stitched & printed in our own facility with complete quality control.",
      color: "text-blue-500",
    },
    {
      icon: Shield,
      title: "Quality Control",
      description:
        "Every piece is checked before dispatch. We maintain strict quality standards for corporate & event requirements.",
      color: "text-red-500",
    },
    {
      icon: Zap,
      title: "Customization at Scale",
      description:
        "Logos, colors, events — delivered your way. From screen printing to embroidery, we handle it all.",
      color: "text-orange-500",
    },
  ];

  const clients = [
    { name: "NICHIAS", logo: "/clogos/1.svg" },
    { name: "Kongu Kitchen", logo: "/clogos/2.webp" },
    { name: "Airpack Gases", logo: "/clogos/3.png" },
    { name: "Penta Laser", logo: "/clogos/4.png" },
    { name: "First Step Preschool", logo: "/clogos/5.png" },
    { name: "Powergrid Private Limited", logo: "/clogos/6.png" },
    { name: "Digital Triumph", logo: "/clogos/7.png" },
    { name: "Prowin Corporation", logo: "/clogos/8.png" },
    { name: "Dynamic Kitchen Equipments", logo: "/clogos/9.png" },
    { name: "AcurAA", logo: "/clogos/10.png" },
  ];

  const images = [
    {
      src: "/gallery/4.jpg",
      alt: "Factory Production",
    },
    {
      src: "/gallery/8.jpg",
      alt: "Quality Check",
    },
    {
      src: "/gallery/5.jpg",
      alt: "Printing Process",
    },
    {
      src: "/gallery/7.jpg",
      alt: "Finished Products",
    },
    {
      src: "/gallery/6.jpg",
      alt: "Fabric Cutting",
    },
    {
      src: "/gallery/9.jpg",
      alt: "Packaging",
    },
  ];

  return (
    <section
      id="why-manufacturer"
      className="py-12 max-[470px]:py-6 bg-white max-[470px]:mt-0 scroll-mt-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top grid: copy + factory images */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Why Buy Direct from Manufacturer?
            </h2>
            <p className="text-xl text-slate-600 mb-8">
              Cut costs, maintain quality, and get your bulk orders delivered
              on time — every time.
            </p>

            <div className="space-y-6">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div key={benefit.title + index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center">
                        <Icon className={`w-6 h-6 ${benefit.color}`} />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2">
                        {benefit.title}
                      </h3>
                      <p className="text-slate-600">{benefit.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-4 p-6 bg-slate-50 rounded-xl">
              <div className="text-center">
                <div className="text-2xl font-bold text-red-500">100%</div>
                <div className="text-sm text-slate-600">
                  In-House Production
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-500">7 Days</div>
                <div className="text-sm text-slate-600">Delivery Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-500">MOQ 50</div>
                <div className="text-sm text-slate-600">Minimum Order</div>
              </div>
            </div>
          </div>

          {/* Right Side - 6 Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            {images.map((image, index) => (
              <div
                key={image.src + index}
                className="relative group overflow-hidden rounded-xl shadow-lg aspect-square"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>

        {/* Logo Carousel */}
        <div className="w-full max-w-5xl mx-auto mt-10 sm:mt-12 max-[470px]:mt-5 lg:mt-8 transition-all duration-1000">
          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-slate-900 mb-6 sm:mb-8 text-center">
            Trusted by Leading Corporates & Events
          </h3>

          <div className="px-2 sm:px-4">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={25}
              slidesPerView={2}
              breakpoints={{
                400: { slidesPerView: 2, spaceBetween: 25 },
                480: { slidesPerView: 3, spaceBetween: 30 },
                640: { slidesPerView: 4, spaceBetween: 30 },
                768: { slidesPerView: 5, spaceBetween: 35 },
                1024: { slidesPerView: 6, spaceBetween: 35 },
                1280: { slidesPerView: 7, spaceBetween: 40 },
              }}
              autoplay={{
                delay: 2000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              loop
              className="w-full"
              aria-label="Client logos carousel"
            >
              {clients.map((client) => (
                <SwiperSlide key={`client-${client.name}`}>
                  <div className="flex items-center justify-center p-3 sm:p-4 lg:p-5 rounded-xl bg-white hover:bg-slate-50 transition-all duration-300 h-16 sm:h-20 lg:h-24 border border-slate-200">
                    <img
                      src={client.logo}
                      alt={`${client.name} logo`}
                      className="max-w-full max-h-8 sm:max-h-10 lg:max-h-12 xl:max-h-14 object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}
