import { ArrowUpIcon, MapPinIcon, MicIcon } from "lucide-react";
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";

const categories = [
  {
    title: "Автомобили",
    count: "8,421",
    image: "/figmaAssets/image-1.png",
    route: "/cars",
  },
  {
    title: "Недвижимость",
    count: "8,421",
    image: "/figmaAssets/image-1-1.png",
    route: "/realestate",
  },
  {
    title: "Услуги",
    count: "8,421",
    image: "/figmaAssets/image-1-3.png",
    route: "/services",
  },
  {
    title: "Работы",
    count: "8,421",
    image: "/figmaAssets/image-1-3.png",
    route: "/jobs",
  },
];

const properties = [
  {
    id: 1,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$125 000",
    description: "Коттедж 145 м² на участке 3 сот.",
    location: "КП Пески, Рогачёвское шоссе, 35 км",
  },
  {
    id: 2,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$125 000",
    description: "Коттедж 145 м² на участке 3 сот.",
    location: "КП Пески, Рогачёвское шоссе, 35 км",
  },
  {
    id: 3,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$125 000",
    description: "Коттедж 145 м² на участке 3 сот.",
    location: "КП Пески, Рогачёвское шоссе, 35 км",
  },
  {
    id: 4,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$125 000",
    description: "Коттедж 145 м² на участке 3 сот.",
    location: "КП Пески, Рогачёвское шоссе, 35 км",
  },
  {
    id: 5,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$125 000",
    description: "Коттедж 145 м² на участке 3 сот.",
    location: "КП Пески, Рогачёвское шоссе, 35 км",
  },
  {
    id: 6,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$125 000",
    description: "Коттедж 145 м² на участке 3 сот.",
    location: "КП Пески, Рогачёвское шоссе, 35 км",
  },
  {
    id: 7,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$125 000",
    description: "Коттедж 145 м² на участке 3 сот.",
    location: "КП Пески, Рогачёвское шоссе, 35 км",
  },
  {
    id: 8,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$125 000",
    description: "Коттедж 145 м² на участке 3 сот.",
    location: "КП Пески, Рогачёвское шоссе, 35 км",
  },
];

export const Home = (): JSX.Element => {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen w-full overflow-x-hidden border border-solid border-[#ffffff26] bg-gradient-to-b from-[#232323] to-[#232323] relative">
      <div 
        className="absolute inset-0 opacity-30 bg-cover bg-center"
        style={{ backgroundImage: "url(/figmaAssets/home.png)" }}
      />
      
      <div className="absolute bottom-0 left-0 w-full h-24 blur-[250px] bg-gradient-to-t from-[#539951] to-[#d9ff87] pointer-events-none" />
      
      <div className="relative z-10">
        <header className="flex items-center justify-between px-4 md:px-8 py-6 md:py-8">
          <Button variant="ghost" size="icon" className="h-auto w-6 p-0">
            <img
              className="w-6 h-6"
              alt="Square half"
              src="/figmaAssets/squarehalf.svg"
            />
          </Button>

          <div className="inline-flex items-center justify-center gap-1.5 pl-0 pr-2 py-0 bg-[#ffffff1a] rounded-xl border border-solid border-[#ffffff0d] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]">
            <Button
              variant="ghost"
              className="h-auto inline-flex items-center gap-2 px-3 py-1.5 bg-[#ffffff1a] rounded-xl overflow-hidden backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]"
            >
              <span className="[font-family:'SF_Pro-Regular',Helvetica] font-normal text-white text-sm md:text-base tracking-[-0.48px] leading-[normal] whitespace-nowrap">
                Ереван
              </span>
            </Button>

            <img
              className="w-4 h-4"
              alt="Gps fix"
              src="/figmaAssets/gpsfix.svg"
            />
          </div>

          <Button variant="ghost" size="icon" className="h-auto w-6 p-0">
            <img
              className="w-6 h-6"
              alt="Detective"
              src="/figmaAssets/detective.svg"
            />
          </Button>
        </header>

        <main className="flex flex-col items-center gap-6 md:gap-8 px-4 md:px-8 py-8 md:py-12 max-w-5xl mx-auto">
          <section className="flex flex-col w-full max-w-2xl items-center gap-6 md:gap-8">
            <img
              className="w-12 md:w-[54px] h-auto"
              alt="Vector"
              src="/figmaAssets/vector-8.svg"
            />

            <div className="flex flex-col items-center gap-2 w-full">
              <div className="flex flex-col w-full items-start justify-center gap-3 pt-4 pb-3 px-4 bg-[#ffffff1a] rounded-2xl md:rounded-3xl border border-solid border-[#ffffff0d] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]">
                <Input
                  placeholder="Ask anything…"
                  className="h-10 border-0 bg-transparent [font-family:'SF_Pro_Display-Regular',Helvetica] font-normal text-[#ffffff99] text-base tracking-[0] leading-6 placeholder:text-[#ffffff99] focus-visible:ring-0 focus-visible:ring-offset-0 p-0"
                />

                <div className="flex items-center justify-between w-full">
                  <img
                    className="flex-[0_0_auto] h-6"
                    alt="Radiogroup"
                    src="/figmaAssets/radiogroup.svg"
                  />

                  <div className="flex items-center justify-end gap-3 md:gap-4">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-auto w-4 p-0"
                    >
                      <MicIcon className="w-4 h-4 text-white" />
                    </Button>

                    <Button variant="ghost" size="icon" className="h-auto p-0">
                      <img
                        className="flex-[0_0_auto]"
                        alt="Frame"
                        src="/figmaAssets/frame-59.svg"
                      />
                    </Button>

                    <Button className="h-auto w-9 items-center justify-center gap-1 px-2 py-1 bg-[#ffffff1a] rounded-[55px] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] hover:bg-[#ffffff2a]">
                      <ArrowUpIcon className="w-4 h-4 text-white" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-3 w-full max-w-5xl">
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => setLocation(category.route)}
                className="h-24 md:h-[100px] bg-[#ffffff1a] rounded-2xl md:rounded-3xl overflow-hidden backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] relative hover:bg-[#ffffff2a] transition-colors"
              >
                <img
                  className={`absolute object-cover ${
                    index === 0
                      ? "-right-6 md:-right-9 bottom-0 w-24 md:w-[132px] h-20 md:h-[97px]"
                      : index === 1
                        ? "-right-10 md:right-[-55px] -bottom-2 w-20 md:w-[113px] h-16 md:h-[89px]"
                        : "-right-10 md:right-[-52px] -bottom-2 w-20 md:w-[116px] h-16 md:h-[89px]"
                  }`}
                  alt={category.title}
                  src={category.image}
                />

                <div className="absolute top-4 md:top-[31px] left-3 md:left-[19px] flex flex-col">
                  <div className="[font-family:'SF_Pro_Display-Regular',Helvetica] font-normal text-white text-sm md:text-base tracking-[0] leading-[normal] whitespace-nowrap text-left">
                    {category.title}
                  </div>

                  <div className="opacity-50 [font-family:'SF_Pro_Display-Regular',Helvetica] font-normal text-xs md:text-base whitespace-nowrap text-white tracking-[0] leading-[normal] text-left">
                    {category.count}
                  </div>
                </div>
              </button>
            ))}
          </section>

          <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 w-full max-w-5xl">
            {properties.map((property) => (
              <article
                key={property.id}
                className="flex flex-col items-start gap-2 cursor-pointer hover:opacity-90 transition-opacity"
              >
                <div
                  className="w-full h-32 md:h-[145px] rounded-xl bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${property.image})`,
                  }}
                />

                <div className="[font-family:'SF_Pro-Medium',Helvetica] font-medium text-base md:text-lg text-white tracking-[0] leading-[normal] w-full">
                  {property.price}
                </div>

                <div className="opacity-80 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-sm md:text-base text-white tracking-[0] leading-[normal] w-full line-clamp-2">
                  {property.description}
                </div>

                <div className="flex items-start gap-1 w-full">
                  <MapPinIcon className="w-4 h-4 text-white flex-shrink-0 mt-0.5" />

                  <div className="flex-1 opacity-40 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-xs md:text-sm text-white tracking-[0] leading-[normal] line-clamp-2">
                    {property.location}
                  </div>
                </div>
              </article>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
};
