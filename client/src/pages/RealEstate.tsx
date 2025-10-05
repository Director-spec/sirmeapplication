import { Heart, Home, MapPin, MessageSquare, Search, SlidersHorizontal, User } from "lucide-react";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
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
    type: "secondary",
    lat: 55.75,
    lng: 37.62,
  },
  {
    id: 2,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$125 000",
    description: "Коттедж 145 м² на участке 3 сот.",
    location: "КП Пески, Рогачёвское шоссе, 35 км",
    rooms: 3,
    type: "secondary",
    lat: 55.76,
    lng: 37.63,
  },
  {
    id: 3,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$125 000",
    description: "Коттедж 145 м² на участке 3 сот.",
    location: "КП Пески, Рогачёвское шоссе, 35 км",
    rooms: 3,
    type: "secondary",
    lat: 55.77,
    lng: 37.64,
  },
  {
    id: 4,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$125 000",
    description: "Коттедж 145 м² на участке 3 сот.",
    location: "КП Пески, Рогачёвское шоссе, 35 км",
    rooms: 3,
    type: "secondary",
    lat: 55.74,
    lng: 37.65,
  },
  {
    id: 5,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$125 000",
    description: "Коттедж 145 м² на участке 3 сот.",
    location: "КП Пески, Рогачёвское шоссе, 35 км",
    rooms: 3,
    type: "secondary",
    lat: 55.78,
    lng: 37.61,
  },
  {
    id: 6,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$125 000",
    description: "Коттедж 145 м² на участке 3 сот.",
    location: "КП Пески, Рогачёвское шоссе, 35 км",
    rooms: 3,
    type: "secondary",
    lat: 55.79,
    lng: 37.66,
  },
];

export const RealEstate = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("buy");
  const [propertyType, setPropertyType] = useState("secondary");
  const [rooms, setRooms] = useState("all");
  const [priceRange, setPriceRange] = useState("all");

  const filteredProperties = properties.filter((property) => {
    const matchesType = propertyType === "all" || property.type === propertyType;
    const matchesRooms = rooms === "all" || property.rooms.toString() === rooms;
    return matchesType && matchesRooms;
  });

  return (
    <div className="h-screen w-full flex flex-col bg-white overflow-hidden">
      <header className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <div className="w-6 h-6 flex flex-col gap-1">
              <div className="w-full h-0.5 bg-gray-800"></div>
              <div className="w-full h-0.5 bg-gray-800"></div>
              <div className="w-full h-0.5 bg-gray-800"></div>
            </div>
          </button>

          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
              <Home className="w-5 h-5 text-white" />
            </div>
            <Select value="realestate" onValueChange={(val) => val !== "realestate" && setLocation("/")}>
              <SelectTrigger className="border-0 text-lg font-medium focus:ring-0">
                <SelectValue>Недвижимость</SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="realestate">Недвижимость</SelectItem>
                <SelectItem value="cars">Автомобили</SelectItem>
                <SelectItem value="services">Услуги</SelectItem>
                <SelectItem value="jobs">Работа</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Heart className="w-6 h-6 text-gray-700" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <MessageSquare className="w-6 h-6 text-gray-700" />
          </button>
          <Button className="bg-blue-500 hover:bg-blue-600 text-white px-6">
            Разместить
          </Button>
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <User className="w-6 h-6 text-gray-700" />
          </button>
        </div>
      </header>

      <div className="px-6 pt-6 pb-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Найдите дом вашей мечты
        </h1>

        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => setActiveTab("buy")}
            className={`px-6 py-2 rounded-full font-medium transition-colors ${
              activeTab === "buy"
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            купить
          </button>
          <button
            onClick={() => setActiveTab("rent")}
            className={`px-6 py-2 rounded-full font-medium transition-colors ${
              activeTab === "rent"
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            снять
          </button>
          <button
            onClick={() => setActiveTab("reserve")}
            className={`px-6 py-2 rounded-full font-medium transition-colors ${
              activeTab === "reserve"
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            забронировать
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <SlidersHorizontal className="w-5 h-5 text-gray-700" />
          </button>

          <Select value={propertyType} onValueChange={setPropertyType}>
            <SelectTrigger className="w-64 bg-gray-50 border-gray-200">
              <SelectValue placeholder="квартиры во вторичке" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все типы</SelectItem>
              <SelectItem value="secondary">квартиры во вторичке</SelectItem>
              <SelectItem value="new">новостройки</SelectItem>
              <SelectItem value="house">дома и коттеджи</SelectItem>
            </SelectContent>
          </Select>

          <Select value={rooms} onValueChange={setRooms}>
            <SelectTrigger className="w-48 bg-gray-50 border-gray-200">
              <SelectValue placeholder="кол-во комнат" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">любое</SelectItem>
              <SelectItem value="1">1 комната</SelectItem>
              <SelectItem value="2">2 комнаты</SelectItem>
              <SelectItem value="3">3 комнаты</SelectItem>
              <SelectItem value="4">4+ комнаты</SelectItem>
            </SelectContent>
          </Select>

          <Select value={priceRange} onValueChange={setPriceRange}>
            <SelectTrigger className="w-48 bg-gray-50 border-gray-200">
              <SelectValue placeholder="цена" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">любая</SelectItem>
              <SelectItem value="low">до $100,000</SelectItem>
              <SelectItem value="medium">$100,000 - $200,000</SelectItem>
              <SelectItem value="high">от $200,000</SelectItem>
            </SelectContent>
          </Select>

          <Button className="bg-blue-500 hover:bg-blue-600 text-white px-6 h-10">
            <Search className="w-5 h-5" />
          </Button>

          <button className="ml-auto px-4 py-2 text-blue-500 font-medium flex items-center gap-2 hover:bg-blue-50 rounded-lg">
            Ереван
            <MapPin className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 overflow-y-auto px-6 pb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProperties.map((property) => (
              <article
                key={property.id}
                className="flex flex-col gap-3 cursor-pointer hover:opacity-90 transition-opacity"
              >
                <div
                  className="w-full h-48 rounded-xl bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${property.image})`,
                  }}
                />

                <div className="flex flex-col gap-1">
                  <div className="text-xl font-bold text-gray-900">
                    {property.price}
                  </div>

                  <div className="text-sm text-gray-700">
                    {property.description}
                  </div>

                  <div className="flex items-start gap-1 text-xs text-gray-500">
                    <MapPin className="w-3 h-3 flex-shrink-0 mt-0.5" />
                    <span>{property.location}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="w-[500px] bg-gray-100 relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-full bg-gradient-to-br from-blue-100 via-green-50 to-gray-100 relative">
              <div className="absolute inset-0 opacity-20">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="gray" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>

              {filteredProperties.map((property, index) => (
                <div
                  key={property.id}
                  className="absolute w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg cursor-pointer hover:scale-110 transition-transform"
                  style={{
                    left: `${20 + (index % 3) * 30}%`,
                    top: `${20 + Math.floor(index / 3) * 25}%`,
                  }}
                >
                  {index === 1 && (
                    <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-48 bg-white rounded-lg shadow-xl p-3">
                      <img
                        src={property.image}
                        alt=""
                        className="w-full h-24 rounded-lg object-cover mb-2"
                      />
                      <div className="text-lg font-bold text-gray-900">{property.price}</div>
                      <div className="text-xs text-gray-600 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        684 Firth Ave
                      </div>
                      <div className="text-xs text-gray-500">
                        3 beds / 2 baths /1,320 sqft
                      </div>
                    </div>
                  )}
                  <MapPin className="w-5 h-5" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
