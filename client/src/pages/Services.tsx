import { ArrowLeftIcon, Calendar, Clock, Search, Star } from "lucide-react";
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

const services = [
  {
    id: 1,
    image: "/figmaAssets/image-1-3.png",
    title: "Барбершоп 'Стиль'",
    category: "beauty",
    description: "Мужские стрижки и уход за бородой",
    price: "от 1,500 ₽",
    rating: 4.8,
    location: "ул. Арбат, 25",
    duration: "45 мин",
  },
  {
    id: 2,
    image: "/figmaAssets/image-1-3.png",
    title: "Массажный салон 'Релакс'",
    category: "health",
    description: "Классический и спортивный массаж",
    price: "от 2,000 ₽",
    rating: 4.9,
    location: "пр. Мира, 108",
    duration: "60 мин",
  },
  {
    id: 3,
    image: "/figmaAssets/image-1-3.png",
    title: "Салон красоты 'Красотка'",
    category: "beauty",
    description: "Маникюр, педикюр, укладки",
    price: "от 1,200 ₽",
    rating: 4.7,
    location: "ул. Тверская, 15",
    duration: "90 мин",
  },
  {
    id: 4,
    image: "/figmaAssets/image-1-3.png",
    title: "Фитнес-центр 'Энергия'",
    category: "fitness",
    description: "Персональные тренировки",
    price: "от 1,800 ₽",
    rating: 4.6,
    location: "ул. Ленина, 45",
    duration: "60 мин",
  },
  {
    id: 5,
    image: "/figmaAssets/image-1-3.png",
    title: "Стоматология 'Дентал Плюс'",
    category: "health",
    description: "Лечение и профилактика",
    price: "от 2,500 ₽",
    rating: 4.9,
    location: "пр. Победы, 78",
    duration: "30 мин",
  },
  {
    id: 6,
    image: "/figmaAssets/image-1-3.png",
    title: "Йога-студия 'Гармония'",
    category: "fitness",
    description: "Групповые и индивидуальные занятия",
    price: "от 1,000 ₽",
    rating: 4.8,
    location: "ул. Пушкина, 12",
    duration: "75 мин",
  },
];

export const Services = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("all");

  const filteredServices = services.filter((service) => {
    const matchesSearch = service.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = category === "all" || service.category === category;
    
    const price = parseInt(service.price.replace(/[^\d]/g, ""));
    let matchesPrice = true;
    if (priceRange === "low") matchesPrice = price < 1500;
    else if (priceRange === "medium") matchesPrice = price >= 1500 && price < 2500;
    else if (priceRange === "high") matchesPrice = price >= 2500;

    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#2d1b4e] to-[#1a0f2e] relative">
      <div className="absolute bottom-0 left-0 w-full h-24 blur-[250px] bg-gradient-to-t from-[#8e44ad] to-[#c39bd3] pointer-events-none" />
      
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
            Услуги
          </h1>

          <Button variant="ghost" size="icon" className="h-auto w-6 p-0">
            <Calendar className="w-6 h-6 text-white" />
          </Button>
        </header>

        <main className="px-4 md:px-8 py-6 md:py-8 max-w-7xl mx-auto">
          <div className="mb-6 md:mb-8">
            <div className="relative mb-4">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
              <Input
                placeholder="Поиск услуг..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-12 pr-4 bg-[#ffffff1a] border border-[#ffffff0d] rounded-2xl text-white placeholder:text-white/60 focus-visible:ring-1 focus-visible:ring-white/20"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="h-12 bg-[#ffffff1a] border-[#ffffff0d] text-white rounded-xl">
                  <SelectValue placeholder="Категория" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Все категории</SelectItem>
                  <SelectItem value="beauty">Красота</SelectItem>
                  <SelectItem value="health">Здоровье</SelectItem>
                  <SelectItem value="fitness">Фитнес</SelectItem>
                </SelectContent>
              </Select>

              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="h-12 bg-[#ffffff1a] border-[#ffffff0d] text-white rounded-xl">
                  <SelectValue placeholder="Цена" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Любая цена</SelectItem>
                  <SelectItem value="low">До 1,500 ₽</SelectItem>
                  <SelectItem value="medium">1,500 - 2,500 ₽</SelectItem>
                  <SelectItem value="high">От 2,500 ₽</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mb-4 text-white/60 text-sm">
            Найдено: {filteredServices.length} услуг
          </div>

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="flex flex-col gap-4 p-4 bg-[#ffffff0d] rounded-2xl border border-[#ffffff1a] cursor-pointer hover:bg-[#ffffff15] transition-all"
              >
                <div
                  className="w-full h-48 rounded-xl bg-cover bg-center bg-[#3d2859]"
                  style={{
                    backgroundImage: `url(${service.image})`,
                  }}
                />

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="[font-family:'SF_Pro-Semibold',Helvetica] font-semibold text-lg text-white tracking-[0] leading-[normal] flex-1">
                      {service.title}
                    </h3>
                    <div className="flex items-center gap-1 bg-yellow-500/20 px-2 py-1 rounded-lg">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-white text-sm font-medium">{service.rating}</span>
                    </div>
                  </div>

                  <p className="opacity-70 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-sm text-white tracking-[0] leading-[normal] mb-3">
                    {service.description}
                  </p>

                  <div className="flex items-center gap-2 mb-2 text-white/60 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{service.duration}</span>
                  </div>

                  <div className="opacity-60 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-sm text-white tracking-[0] leading-[normal] mb-3">
                    {service.location}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="[font-family:'SF_Pro-Medium',Helvetica] font-medium text-xl text-white">
                      {service.price}
                    </span>
                    <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                      Забронировать
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </section>

          {filteredServices.length === 0 && (
            <div className="text-center py-16">
              <p className="text-white/60 text-lg">По вашему запросу ничего не найдено</p>
              <Button
                onClick={() => {
                  setSearchQuery("");
                  setCategory("all");
                  setPriceRange("all");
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
