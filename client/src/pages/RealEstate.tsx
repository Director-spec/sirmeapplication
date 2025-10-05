import { ArrowLeftIcon, MapPinIcon, Search, SlidersHorizontal } from "lucide-react";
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

const properties = [
  {
    id: 1,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$125 000",
    description: "Коттедж 145 м² на участке 3 сот.",
    location: "КП Пески, Рогачёвское шоссе, 35 км",
    rooms: 3,
    type: "house",
  },
  {
    id: 2,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$95 000",
    description: "Квартира 65 м² в новом доме",
    location: "ЖК Центральный, ул. Пушкина, д. 10",
    rooms: 2,
    type: "apartment",
  },
  {
    id: 3,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$180 000",
    description: "Коттедж 200 м² с бассейном",
    location: "КП Озёрный, Минское шоссе, 25 км",
    rooms: 4,
    type: "house",
  },
  {
    id: 4,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$75 000",
    description: "Студия 35 м² в центре",
    location: "ул. Ленина, д. 45",
    rooms: 1,
    type: "apartment",
  },
  {
    id: 5,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$120 000",
    description: "Дом 120 м² с участком",
    location: "КП Лесной, Ленинградское шоссе, 30 км",
    rooms: 3,
    type: "house",
  },
  {
    id: 6,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$110 000",
    description: "Квартира 80 м² с ремонтом",
    location: "ЖК Парковый, ул. Садовая, д. 22",
    rooms: 3,
    type: "apartment",
  },
];

export const RealEstate = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [propertyType, setPropertyType] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [rooms, setRooms] = useState("all");

  const filteredProperties = properties.filter((property) => {
    const matchesSearch = property.description
      .toLowerCase()
      .includes(searchQuery.toLowerCase()) ||
      property.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = propertyType === "all" || property.type === propertyType;
    
    const matchesRooms = rooms === "all" || property.rooms.toString() === rooms;
    
    const price = parseInt(property.price.replace(/[$,\s]/g, ""));
    let matchesPrice = true;
    if (priceRange === "low") matchesPrice = price < 100000;
    else if (priceRange === "medium") matchesPrice = price >= 100000 && price < 150000;
    else if (priceRange === "high") matchesPrice = price >= 150000;

    return matchesSearch && matchesType && matchesRooms && matchesPrice;
  });

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#232323] to-[#1a1a1a] relative">
      <div className="absolute bottom-0 left-0 w-full h-24 blur-[250px] bg-gradient-to-t from-[#539951] to-[#d9ff87] pointer-events-none" />
      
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
            Недвижимость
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
                placeholder="Поиск по описанию или локации..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-12 pr-4 bg-[#ffffff1a] border border-[#ffffff0d] rounded-2xl text-white placeholder:text-white/60 focus-visible:ring-1 focus-visible:ring-white/20"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
              <Select value={propertyType} onValueChange={setPropertyType}>
                <SelectTrigger className="h-12 bg-[#ffffff1a] border-[#ffffff0d] text-white rounded-xl">
                  <SelectValue placeholder="Тип недвижимости" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Все типы</SelectItem>
                  <SelectItem value="apartment">Квартира</SelectItem>
                  <SelectItem value="house">Дом/Коттедж</SelectItem>
                </SelectContent>
              </Select>

              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="h-12 bg-[#ffffff1a] border-[#ffffff0d] text-white rounded-xl">
                  <SelectValue placeholder="Цена" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Любая цена</SelectItem>
                  <SelectItem value="low">До $100,000</SelectItem>
                  <SelectItem value="medium">$100,000 - $150,000</SelectItem>
                  <SelectItem value="high">От $150,000</SelectItem>
                </SelectContent>
              </Select>

              <Select value={rooms} onValueChange={setRooms}>
                <SelectTrigger className="h-12 bg-[#ffffff1a] border-[#ffffff0d] text-white rounded-xl">
                  <SelectValue placeholder="Комнаты" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Любое количество</SelectItem>
                  <SelectItem value="1">1 комната</SelectItem>
                  <SelectItem value="2">2 комнаты</SelectItem>
                  <SelectItem value="3">3 комнаты</SelectItem>
                  <SelectItem value="4">4+ комнаты</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mb-4 text-white/60 text-sm">
            Найдено: {filteredProperties.length} объявлений
          </div>

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredProperties.map((property) => (
              <article
                key={property.id}
                className="flex flex-col items-start gap-3 p-4 bg-[#ffffff0d] rounded-2xl border border-[#ffffff1a] cursor-pointer hover:bg-[#ffffff15] transition-all"
              >
                <div
                  className="w-full h-48 md:h-56 rounded-xl bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${property.image})`,
                  }}
                />

                <div className="w-full">
                  <div className="[font-family:'SF_Pro-Medium',Helvetica] font-medium text-xl text-white tracking-[0] leading-[normal] mb-2">
                    {property.price}
                  </div>

                  <div className="opacity-80 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-base text-white tracking-[0] leading-[normal] mb-2">
                    {property.description}
                  </div>

                  <div className="flex items-start gap-2">
                    <MapPinIcon className="w-4 h-4 text-white flex-shrink-0 mt-1" />
                    <div className="flex-1 opacity-60 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-sm text-white tracking-[0] leading-[normal]">
                      {property.location}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </section>

          {filteredProperties.length === 0 && (
            <div className="text-center py-16">
              <p className="text-white/60 text-lg">По вашему запросу ничего не найдено</p>
              <Button
                onClick={() => {
                  setSearchQuery("");
                  setPropertyType("all");
                  setPriceRange("all");
                  setRooms("all");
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
