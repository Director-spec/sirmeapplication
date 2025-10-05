import { ArrowLeftIcon, Search, SlidersHorizontal } from "lucide-react";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const cars = [
  {
    id: 1,
    image: "/figmaAssets/image-1.png",
    price: "$25,000",
    title: "Toyota Camry 2021",
    specs: "2.5L • Автомат • 35,000 км",
    location: "Ереван, Центр",
    year: 2021,
    brand: "toyota",
  },
  {
    id: 2,
    image: "/figmaAssets/image-1.png",
    price: "$18,500",
    title: "Honda Civic 2019",
    specs: "1.8L • Механика • 52,000 км",
    location: "Ереван, Малатия",
    year: 2019,
    brand: "honda",
  },
  {
    id: 3,
    image: "/figmaAssets/image-1.png",
    price: "$45,000",
    title: "BMW X5 2022",
    specs: "3.0L • Автомат • 15,000 км",
    location: "Ереван, Арабкир",
    year: 2022,
    brand: "bmw",
  },
  {
    id: 4,
    image: "/figmaAssets/image-1.png",
    price: "$32,000",
    title: "Mercedes-Benz C-Class 2020",
    specs: "2.0L • Автомат • 28,000 км",
    location: "Ереван, Давташен",
    year: 2020,
    brand: "mercedes",
  },
  {
    id: 5,
    image: "/figmaAssets/image-1.png",
    price: "$15,000",
    title: "Volkswagen Polo 2018",
    specs: "1.6L • Механика • 68,000 км",
    location: "Ереван, Эребуни",
    year: 2018,
    brand: "volkswagen",
  },
  {
    id: 6,
    image: "/figmaAssets/image-1.png",
    price: "$22,000",
    title: "Hyundai Tucson 2020",
    specs: "2.0L • Автомат • 42,000 км",
    location: "Ереван, Нор Норк",
    year: 2020,
    brand: "hyundai",
  },
];

export const Cars = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [brand, setBrand] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [year, setYear] = useState("all");

  const filteredCars = cars.filter((car) => {
    const matchesSearch = car.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase()) ||
      car.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesBrand = brand === "all" || car.brand === brand;
    
    const matchesYear = year === "all" || 
      (year === "new" && car.year >= 2021) ||
      (year === "recent" && car.year >= 2019 && car.year < 2021) ||
      (year === "older" && car.year < 2019);
    
    const price = parseInt(car.price.replace(/[$,]/g, ""));
    let matchesPrice = true;
    if (priceRange === "low") matchesPrice = price < 20000;
    else if (priceRange === "medium") matchesPrice = price >= 20000 && price < 35000;
    else if (priceRange === "high") matchesPrice = price >= 35000;

    return matchesSearch && matchesBrand && matchesYear && matchesPrice;
  });

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#1a1a2e] to-[#16213e] relative">
      <div className="absolute bottom-0 left-0 w-full h-24 blur-[250px] bg-gradient-to-t from-[#0f3460] to-[#533483] pointer-events-none" />
      
      <div className="relative z-10">
        <header className="flex items-center justify-between px-4 md:px-8 py-6 md:py-8 border-b border-[#ffffff1a]">
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-auto w-6 p-0"
            onClick={() => setLocation("/")}
          >
            <ArrowLeftIcon className="w-6 h-6 text-white" />
          </Button>

          <h1 className="text-white text-lg md:text-xl font-medium [font-family:'SF_Pro-Medium',Helvetica]">
            Автомобили
          </h1>

          <Button variant="ghost" size="icon" className="h-auto w-6 p-0">
            <SlidersHorizontal className="w-6 h-6 text-white" />
          </Button>
        </header>

        <main className="px-4 md:px-8 py-6 md:py-8 max-w-7xl mx-auto">
          <div className="mb-6 md:mb-8">
            <div className="relative mb-4">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
              <Input
                placeholder="Поиск автомобиля..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-12 pr-4 bg-[#ffffff1a] border border-[#ffffff0d] rounded-2xl text-white placeholder:text-white/60 focus-visible:ring-1 focus-visible:ring-white/20"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
              <Select value={brand} onValueChange={setBrand}>
                <SelectTrigger className="h-12 bg-[#ffffff1a] border-[#ffffff0d] text-white rounded-xl">
                  <SelectValue placeholder="Марка" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Все марки</SelectItem>
                  <SelectItem value="toyota">Toyota</SelectItem>
                  <SelectItem value="honda">Honda</SelectItem>
                  <SelectItem value="bmw">BMW</SelectItem>
                  <SelectItem value="mercedes">Mercedes-Benz</SelectItem>
                  <SelectItem value="volkswagen">Volkswagen</SelectItem>
                  <SelectItem value="hyundai">Hyundai</SelectItem>
                </SelectContent>
              </Select>

              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="h-12 bg-[#ffffff1a] border-[#ffffff0d] text-white rounded-xl">
                  <SelectValue placeholder="Цена" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Любая цена</SelectItem>
                  <SelectItem value="low">До $20,000</SelectItem>
                  <SelectItem value="medium">$20,000 - $35,000</SelectItem>
                  <SelectItem value="high">От $35,000</SelectItem>
                </SelectContent>
              </Select>

              <Select value={year} onValueChange={setYear}>
                <SelectTrigger className="h-12 bg-[#ffffff1a] border-[#ffffff0d] text-white rounded-xl">
                  <SelectValue placeholder="Год выпуска" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Любой год</SelectItem>
                  <SelectItem value="new">2021 и новее</SelectItem>
                  <SelectItem value="recent">2019-2020</SelectItem>
                  <SelectItem value="older">До 2019</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mb-4 text-white/60 text-sm">
            Найдено: {filteredCars.length} автомобилей
          </div>

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredCars.map((car) => (
              <article
                key={car.id}
                className="flex flex-col items-start gap-3 p-4 bg-[#ffffff0d] rounded-2xl border border-[#ffffff1a] cursor-pointer hover:bg-[#ffffff15] transition-all"
              >
                <div
                  className="w-full h-48 md:h-56 rounded-xl bg-cover bg-center bg-[#2a2a3e]"
                  style={{
                    backgroundImage: `url(${car.image})`,
                  }}
                />

                <div className="w-full">
                  <div className="[font-family:'SF_Pro-Medium',Helvetica] font-medium text-xl text-white tracking-[0] leading-[normal] mb-2">
                    {car.price}
                  </div>

                  <div className="[font-family:'SF_Pro-Semibold',Helvetica] font-semibold text-lg text-white tracking-[0] leading-[normal] mb-1">
                    {car.title}
                  </div>

                  <div className="opacity-70 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-sm text-white tracking-[0] leading-[normal] mb-2">
                    {car.specs}
                  </div>

                  <div className="opacity-60 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-sm text-white tracking-[0] leading-[normal]">
                    {car.location}
                  </div>
                </div>
              </article>
            ))}
          </section>

          {filteredCars.length === 0 && (
            <div className="text-center py-16">
              <p className="text-white/60 text-lg">По вашему запросу ничего не найдено</p>
              <Button
                onClick={() => {
                  setSearchQuery("");
                  setBrand("all");
                  setPriceRange("all");
                  setYear("all");
                }}
                className="mt-4 bg-[#ffffff1a] hover:bg-[#ffffff2a]"
              >
                Сбросить фильтры
              </Button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
