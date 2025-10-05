import { Heart, Home, MapPin, MessageSquare, Search, SlidersHorizontal, User } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

const properties = [
  {
    id: 1,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$125 000",
    description: "Коттедж 145 м² на участке 3 сот.",
    location: "КП Пески, Рогачёвское...",
    lat: 40.1872,
    lng: 44.5152,
  },
  {
    id: 2,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$125 000",
    description: "Коттедж 145 м² на участке 3 сот.",
    location: "КП Пески, Рогачёвское...",
    lat: 40.1812,
    lng: 44.5092,
  },
  {
    id: 3,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$125 000",
    description: "Коттедж 145 м² на участке 3 сот.",
    location: "КП Пески, Рогачёвское...",
    lat: 40.1762,
    lng: 44.5212,
  },
  {
    id: 4,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$125 000",
    description: "Коттедж 145 м² на участке 3 сот.",
    location: "КП Пески, Рогачёвское...",
    lat: 40.1892,
    lng: 44.5062,
  },
  {
    id: 5,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$125 000",
    description: "Коттедж 145 м² на участке 3 сот.",
    location: "КП Пески, Рогачёвское...",
    lat: 40.1852,
    lng: 44.5172,
  },
  {
    id: 6,
    image: "/figmaAssets/frame-2147223573-7.png",
    price: "$125 000",
    description: "Коттедж 145 м² на участке 3 сот.",
    location: "КП Пески, Рогачёвское...",
    lat: 40.1782,
    lng: 44.5122,
  },
];

export const RealEstate = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("buy");
  const [selectedProperty, setSelectedProperty] = useState<number | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    const initMap = async () => {
      try {
        const maplibregl = await import('maplibre-gl');
        await import('maplibre-gl/dist/maplibre-gl.css');
        const { Protocol } = await import('pmtiles');
        
        let protocol = new Protocol();
        maplibregl.addProtocol("pmtiles", protocol.tile);

        const map = new maplibregl.Map({
          container: mapContainerRef.current!,
          style: {
            version: 8,
            sources: {
              protomaps: {
                type: "vector",
                url: "pmtiles://https://build.protomaps.com/20230901.pmtiles",
                attribution: '<a href="https://protomaps.com">Protomaps</a> © <a href="https://openstreetmap.org">OpenStreetMap</a>'
              }
            },
            layers: [
              {
                id: "background",
                type: "background",
                paint: { "background-color": "#e8f4f8" }
              },
              {
                id: "earth",
                type: "fill",
                source: "protomaps",
                "source-layer": "earth",
                paint: { "fill-color": "#fcfcfa" }
              },
              {
                id: "landuse_park",
                type: "fill",
                source: "protomaps",
                "source-layer": "landuse",
                filter: ["any", ["==", "pmap:kind", "park"], ["==", "pmap:kind", "cemetery"], ["==", "pmap:kind", "protected_area"], ["==", "pmap:kind", "nature_reserve"]],
                paint: { "fill-color": "#d4e7d4" }
              },
              {
                id: "water",
                type: "fill",
                source: "protomaps",
                "source-layer": "water",
                paint: { "fill-color": "#b3d9e8" }
              },
              {
                id: "roads",
                type: "line",
                source: "protomaps",
                "source-layer": "roads",
                paint: {
                  "line-color": "#ffffff",
                  "line-width": ["interpolate", ["linear"], ["zoom"], 10, 1, 14, 2, 16, 4]
                }
              },
              {
                id: "roads_labels",
                type: "symbol",
                source: "protomaps",
                "source-layer": "roads",
                minzoom: 12,
                layout: {
                  "text-field": ["get", "name"],
                  "text-font": ["sans-serif"],
                  "text-size": 11,
                  "symbol-placement": "line",
                  "text-rotation-alignment": "map"
                },
                paint: {
                  "text-color": "#666",
                  "text-halo-color": "#fff",
                  "text-halo-width": 2
                }
              },
              {
                id: "places",
                type: "symbol",
                source: "protomaps",
                "source-layer": "places",
                layout: {
                  "text-field": ["get", "name"],
                  "text-font": ["sans-serif"],
                  "text-size": 12
                },
                paint: {
                  "text-color": "#333",
                  "text-halo-color": "#fff",
                  "text-halo-width": 2
                }
              }
            ]
          },
          center: [44.5152, 40.1872],
          zoom: 13
        });

        properties.forEach((property) => {
          const el = document.createElement('div');
          el.className = 'marker';
          el.style.width = '32px';
          el.style.height = '32px';
          el.style.borderRadius = '50%';
          el.style.backgroundColor = '#0090ff';
          el.style.display = 'flex';
          el.style.alignItems = 'center';
          el.style.justifyContent = 'center';
          el.style.cursor = 'pointer';
          el.style.boxShadow = '0 2px 8px rgba(0,0,0,0.3)';
          el.innerHTML = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 0C5.24 0 3 2.24 3 5C3 8.5 8 16 8 16C8 16 13 8.5 13 5C13 2.24 10.76 0 8 0ZM8 7C6.9 7 6 6.1 6 5C6 3.9 6.9 3 8 3C9.1 3 10 3.9 10 5C10 6.1 9.1 7 8 7Z" fill="white"/>
          </svg>`;

          el.addEventListener('click', () => {
            setSelectedProperty(property.id);
          });

          new maplibregl.Marker({ element: el })
            .setLngLat([property.lng, property.lat])
            .addTo(map);
        });

        mapRef.current = map;

        return () => {
          map.remove();
          maplibregl.removeProtocol("pmtiles");
        };
      } catch (error) {
        console.error('Map initialization error:', error);
      }
    };

    initMap();
  }, []);

  return (
    <div className="w-full h-screen bg-white flex flex-col overflow-hidden">
      <header className="w-full px-4 md:px-6 py-4 md:py-6 flex justify-between items-center border-b border-gray-100 flex-shrink-0">
        <div className="flex items-center gap-3 md:gap-4">
          <button className="w-8 h-8 flex flex-col justify-center gap-1.5 p-1">
            <div className="w-full h-0.5 bg-black"></div>
            <div className="w-full h-0.5 bg-black"></div>
            <div className="w-full h-0.5 bg-black"></div>
          </button>

          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-blue-500 rounded-full flex items-center justify-center shadow-sm">
              <Home className="w-5 h-5 text-white" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xl md:text-2xl font-semibold text-black" style={{ fontFamily: 'SF Pro Display', letterSpacing: '-0.72px' }}>
                Недвижимость
              </span>
              <button className="w-4 h-4 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M13.3538 6.35372L8.35375 11.3537C8.30732 11.4002 8.25217 11.4371 8.19147 11.4623C8.13077 11.4874 8.06571 11.5004 8 11.5004C7.9343 11.5004 7.86923 11.4874 7.80853 11.4623C7.74783 11.4371 7.69269 11.4002 7.64625 11.3537L2.64625 6.35372C2.55243 6.2599 2.49973 6.13265 2.49973 5.99997C2.49973 5.86729 2.55243 5.74004 2.64625 5.64622C2.74007 5.5524 2.86732 5.49969 3 5.49969C3.13269 5.49969 3.25993 5.5524 3.35375 5.64622L8 10.2931L12.6463 5.64622C12.7401 5.5524 12.8674 5.49969 13 5.49969C13.1327 5.49969 13.2599 5.5524 13.3538 5.64622C13.4476 5.74004 13.5003 5.86729 13.5003 5.99997C13.5003 6.13265 13.4476 6.2599 13.3538 6.35372Z" fill="black"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2">
          <button className="w-8 h-8 flex items-center justify-center">
            <Heart className="w-6 h-6 text-gray-700" />
          </button>
          <button className="w-8 h-8 flex items-center justify-center">
            <MessageSquare className="w-6 h-6 text-gray-700" />
          </button>
          <button className="px-4 py-2 bg-blue-500 rounded-xl text-white text-base font-medium" style={{ fontFamily: 'SF Pro', letterSpacing: '-0.48px' }}>
            Разместить
          </button>
          <button className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-gray-700" />
          </button>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row gap-0 overflow-hidden">
        <div className="flex-1 flex flex-col gap-4 px-4 md:px-6 py-4 md:py-6 overflow-y-auto">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl md:text-3xl font-medium text-black" style={{ fontFamily: 'SF Pro', letterSpacing: '-0.96px' }}>
              Найдите дом вашей мечты
            </h1>
          </div>

          <div className="w-full p-3 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-wrap gap-3">
            <div className="flex items-center bg-gray-100 rounded-xl border border-gray-100 overflow-hidden">
              <button
                onClick={() => setActiveTab("buy")}
                className={`px-4 py-2 text-base transition-colors ${
                  activeTab === "buy"
                    ? "bg-blue-500 text-white rounded-xl"
                    : "text-black"
                }`}
                style={{ fontFamily: 'SF Pro', letterSpacing: '-0.48px' }}
              >
                купить
              </button>
              <button
                onClick={() => setActiveTab("rent")}
                className={`px-4 py-2 text-base transition-colors ${
                  activeTab === "rent"
                    ? "bg-blue-500 text-white rounded-xl"
                    : "text-black"
                }`}
                style={{ fontFamily: 'SF Pro', letterSpacing: '-0.48px' }}
              >
                снять
              </button>
              <button
                onClick={() => setActiveTab("reserve")}
                className={`px-4 py-2 text-base transition-colors ${
                  activeTab === "reserve"
                    ? "bg-blue-500 text-white rounded-xl"
                    : "text-black"
                }`}
                style={{ fontFamily: 'SF Pro', letterSpacing: '-0.48px' }}
              >
                забронировать
              </button>
            </div>

            <button className="pr-2 bg-blue-500 rounded-xl border border-blue-500 flex items-center gap-1.5">
              <div className="px-3 py-1.5 bg-white rounded-xl">
                <span className="text-base text-black" style={{ fontFamily: 'SF Pro', letterSpacing: '-0.48px' }}>
                  Ереван
                </span>
              </div>
              <MapPin className="w-4 h-4 text-white mr-1" />
            </button>
          </div>

          <div className="w-full flex flex-wrap items-center gap-2">
            <button className="px-3 py-2 bg-gray-100 rounded-xl flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4 text-gray-700" />
            </button>

            <button className="px-3 py-2 bg-gray-100 rounded-xl flex items-center gap-2">
              <span className="text-base text-black" style={{ fontFamily: 'SF Pro', letterSpacing: '-0.48px' }}>
                квартиры во вторичке
              </span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M13.3538 6.35372L8.35375 11.3537C8.30732 11.4002 8.25217 11.4371 8.19147 11.4623C8.13077 11.4874 8.06571 11.5004 8 11.5004C7.9343 11.5004 7.86923 11.4874 7.80853 11.4623C7.74783 11.4371 7.69269 11.4002 7.64625 11.3537L2.64625 6.35372C2.55243 6.2599 2.49973 6.13265 2.49973 5.99997C2.49973 5.86729 2.55243 5.74004 2.64625 5.64622C2.74007 5.5524 2.86732 5.49969 3 5.49969C3.13269 5.49969 3.25993 5.5524 3.35375 5.64622L8 10.2931L12.6463 5.64622C12.7401 5.5524 12.8674 5.49969 13 5.49969C13.1327 5.49969 13.2599 5.5524 13.3538 5.64622C13.4476 5.74004 13.5003 5.86729 13.5003 5.99997C13.5003 6.13265 13.4476 6.2599 13.3538 6.35372Z" fill="black"/>
              </svg>
            </button>

            <button className="px-3 py-2 bg-gray-100 rounded-xl flex items-center gap-2">
              <span className="text-base text-black" style={{ fontFamily: 'SF Pro', letterSpacing: '-0.48px' }}>
                кол-во комнат
              </span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M13.3538 6.35372L8.35375 11.3537C8.30732 11.4002 8.25217 11.4371 8.19147 11.4623C8.13077 11.4874 8.06571 11.5004 8 11.5004C7.9343 11.5004 7.86923 11.4874 7.80853 11.4623C7.74783 11.4371 7.69269 11.4002 7.64625 11.3537L2.64625 6.35372C2.55243 6.2599 2.49973 6.13265 2.49973 5.99997C2.49973 5.86729 2.55243 5.74004 2.64625 5.64622C2.74007 5.5524 2.86732 5.49969 3 5.49969C3.13269 5.49969 3.25993 5.5524 3.35375 5.64622L8 10.2931L12.6463 5.64622C12.7401 5.5524 12.8674 5.49969 13 5.49969C13.1327 5.49969 13.2599 5.5524 13.3538 5.64622C13.4476 5.74004 13.5003 5.86729 13.5003 5.99997C13.5003 6.13265 13.4476 6.2599 13.3538 6.35372Z" fill="black"/>
              </svg>
            </button>

            <button className="px-3 py-2 bg-gray-100 rounded-xl flex items-center gap-2">
              <span className="text-base text-black" style={{ fontFamily: 'SF Pro', letterSpacing: '-0.48px' }}>
                цена
              </span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M13.3538 6.35372L8.35375 11.3537C8.30732 11.4002 8.25217 11.4371 8.19147 11.4623C8.13077 11.4874 8.06571 11.5004 8 11.5004C7.9343 11.5004 7.86923 11.4874 7.80853 11.4623C7.74783 11.4371 7.69269 11.4002 7.64625 11.3537L2.64625 6.35372C2.55243 6.2599 2.49973 6.13265 2.49973 5.99997C2.49973 5.86729 2.55243 5.74004 2.64625 5.64622C2.74007 5.5524 2.86732 5.49969 3 5.49969C3.13269 5.49969 3.25993 5.5524 3.35375 5.64622L8 10.2931L12.6463 5.64622C12.7401 5.5524 12.8674 5.49969 13 5.49969C13.1327 5.49969 13.2599 5.5524 13.3538 5.64622C13.4476 5.74004 13.5003 5.86729 13.5003 5.99997C13.5003 6.13265 13.4476 6.2599 13.3538 6.35372Z" fill="black"/>
              </svg>
            </button>

            <button className="flex-1 min-w-[100px] px-3 py-2 bg-blue-500 rounded-xl flex items-center justify-center">
              <Search className="w-4 h-4 text-white" />
            </button>
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pb-4">
            {properties.map((property) => (
              <div key={property.id} className="flex flex-col gap-2 cursor-pointer" onClick={() => setSelectedProperty(property.id)}>
                <div
                  className="w-full h-36 rounded-xl bg-cover bg-center"
                  style={{ backgroundImage: `url(${property.image})` }}
                />
                <div className="text-lg font-medium text-black" style={{ fontFamily: 'SF Pro' }}>
                  {property.price}
                </div>
                <div className="text-base text-black opacity-80" style={{ fontFamily: 'SF Pro' }}>
                  {property.description}
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-black opacity-40" />
                  <span className="text-sm text-black opacity-40 truncate" style={{ fontFamily: 'SF Pro' }}>
                    {property.location}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden lg:block w-full lg:w-[500px] xl:w-[600px] flex-shrink-0 relative">
          <div ref={mapContainerRef} className="w-full h-full rounded-3xl overflow-hidden" />
          {selectedProperty && (
            <div className="absolute top-4 left-4 w-48 bg-white rounded-xl shadow-xl p-3 z-10">
              {properties.find(p => p.id === selectedProperty) && (
                <>
                  <img
                    src={properties.find(p => p.id === selectedProperty)!.image}
                    alt=""
                    className="w-full h-24 rounded-lg object-cover mb-2"
                  />
                  <div className="text-lg font-bold text-black">
                    {properties.find(p => p.id === selectedProperty)!.price}
                  </div>
                  <div className="text-xs text-gray-600 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    684 Firth Ave
                  </div>
                  <div className="text-xs text-gray-500">
                    3 beds / 2 baths / 1,320 sqft
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
