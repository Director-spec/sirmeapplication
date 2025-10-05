import { ArrowUpIcon, MapPinIcon, MicIcon } from "lucide-react";
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const categories = [
  {
    title: "Автомобили",
    count: "8,421",
    image: "/figmaAssets/image-1.png",
  },
  {
    title: "Недвижимость",
    count: "8,421",
    image: "/figmaAssets/image-1-1.png",
  },
  {
    title: "Услуги",
    count: "8,421",
    image: "/figmaAssets/image-1-3.png",
  },
  {
    title: "Работы",
    count: "8,421",
    image: "/figmaAssets/image-1-3.png",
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
  return (
    <div className="overflow-hidden border border-solid border-[#ffffff26] [background:url(../figmaAssets/home.png)_50%_50%_/_cover,linear-gradient(0deg,rgba(35,35,35,1)_0%,rgba(35,35,35,1)_100%)] w-full min-w-[1280px] min-h-[832px] relative">
      <header className="flex items-center justify-between px-8 py-8">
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
            <span className="[font-family:'SF_Pro-Regular',Helvetica] font-normal text-white text-base tracking-[-0.48px] leading-[normal] whitespace-nowrap">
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

      <div className="absolute top-[741px] left-0 w-[1280px] h-[91px] rounded-[640px/45.5px] blur-[250px] bg-[linear-gradient(180deg,rgba(83,153,81,1)_0%,rgba(217,255,135,1)_100%)]" />

      <main className="flex flex-col w-[852px] items-center gap-4 absolute top-[150px] left-[214px]">
        <section className="flex flex-col w-[642px] items-center gap-8">
          <img
            className="w-[54px] h-[40.22px]"
            alt="Vector"
            src="/figmaAssets/vector-8.svg"
          />

          <div className="flex flex-col items-center gap-2 w-full">
            <div className="flex flex-col w-[642px] items-start justify-center gap-3 pt-4 pb-3 px-4 bg-[#ffffff1a] rounded-3xl border border-solid border-[#ffffff0d] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)]">
              <Input
                placeholder="Ask anything…"
                className="h-10 border-0 bg-transparent [font-family:'SF_Pro_Display-Regular',Helvetica] font-normal text-[#ffffff99] text-base tracking-[0] leading-6 placeholder:text-[#ffffff99] focus-visible:ring-0 focus-visible:ring-offset-0 p-0"
              />

              <div className="flex items-center justify-between w-full">
                <img
                  className="flex-[0_0_auto]"
                  alt="Radiogroup"
                  src="/figmaAssets/radiogroup.svg"
                />

                <div className="flex items-center justify-end gap-4 flex-1">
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

        <section className="flex items-center gap-2 w-full">
          {categories.map((category, index) => (
            <button
              key={index}
              className="flex-1 h-[100px] bg-[#ffffff1a] rounded-3xl overflow-hidden backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] relative hover:bg-[#ffffff2a] transition-colors"
            >
              <img
                className={`absolute object-cover ${
                  index === 0
                    ? "-right-9 bottom-0 w-[132px] h-[97px]"
                    : index === 1
                      ? "right-[-55px] -bottom-2 w-[113px] h-[89px]"
                      : "right-[-52px] -bottom-2 w-[116px] h-[89px]"
                }`}
                alt={category.title}
                src={category.image}
              />

              <div className="absolute top-[31px] left-[19px] flex flex-col">
                <div className="[font-family:'SF_Pro_Display-Regular',Helvetica] font-normal text-white text-base tracking-[0] leading-[normal] whitespace-nowrap text-left">
                  {category.title}
                </div>

                <div className="opacity-50 [font-family:'SF_Pro_Display-Regular',Helvetica] font-normal text-base whitespace-nowrap text-white tracking-[0] leading-[normal] text-left">
                  {category.count}
                </div>
              </div>
            </button>
          ))}
        </section>

        <section className="grid grid-cols-4 gap-4 w-full">
          {properties.map((property) => (
            <article
              key={property.id}
              className="flex flex-col items-start gap-2 cursor-pointer hover:opacity-90 transition-opacity"
            >
              <div
                className="w-full h-[145px] rounded-xl bg-cover bg-center"
                style={{
                  backgroundImage: `url(${property.image})`,
                }}
              />

              <div className="[font-family:'SF_Pro-Medium',Helvetica] font-medium text-lg text-white tracking-[0] leading-[normal] w-full">
                {property.price}
              </div>

              <div className="opacity-80 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-base text-white tracking-[0] leading-[normal] w-full">
                {property.description}
              </div>

              <div className="flex items-center justify-center gap-1 w-full">
                <MapPinIcon className="w-4 h-4 text-white flex-shrink-0" />

                <div className="flex-1 opacity-40 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-sm text-white tracking-[0] leading-[normal]">
                  {property.location}
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
};
