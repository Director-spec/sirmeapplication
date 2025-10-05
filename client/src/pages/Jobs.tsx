import { ArrowLeftIcon, Briefcase, DollarSign, MapPin, Search } from "lucide-react";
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

const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Tech Solutions Ltd",
    location: "Ереван (удаленно)",
    salary: "$2,000 - $3,500",
    type: "fulltime",
    experience: "middle",
    category: "it",
    description: "Разработка современных веб-приложений на React",
  },
  {
    id: 2,
    title: "UX/UI Designer",
    company: "Design Studio",
    location: "Ереван, Центр",
    salary: "$1,500 - $2,500",
    type: "fulltime",
    experience: "junior",
    category: "design",
    description: "Создание дизайна для мобильных и веб-приложений",
  },
  {
    id: 3,
    title: "Product Manager",
    company: "StartUp Inc",
    location: "Ереван (гибрид)",
    salary: "$3,000 - $4,500",
    type: "fulltime",
    experience: "senior",
    category: "management",
    description: "Управление продуктом и координация команды",
  },
  {
    id: 4,
    title: "Копирайтер",
    company: "Marketing Agency",
    location: "Ереван (удаленно)",
    salary: "$800 - $1,200",
    type: "parttime",
    experience: "junior",
    category: "marketing",
    description: "Создание текстов для рекламных кампаний",
  },
  {
    id: 5,
    title: "Data Analyst",
    company: "Big Data Corp",
    location: "Ереван, Арабкир",
    salary: "$2,500 - $4,000",
    type: "fulltime",
    experience: "middle",
    category: "it",
    description: "Анализ данных и создание отчетов",
  },
  {
    id: 6,
    title: "HR Manager",
    company: "Consulting Group",
    location: "Ереван, Центр",
    salary: "$1,800 - $2,800",
    type: "fulltime",
    experience: "middle",
    category: "management",
    description: "Подбор персонала и управление HR процессами",
  },
];

export const Jobs = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [jobType, setJobType] = useState("all");
  const [experience, setExperience] = useState("all");

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = job.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = category === "all" || job.category === category;
    const matchesType = jobType === "all" || job.type === jobType;
    const matchesExperience = experience === "all" || job.experience === experience;

    return matchesSearch && matchesCategory && matchesType && matchesExperience;
  });

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e] relative">
      <div className="absolute bottom-0 left-0 w-full h-24 blur-[250px] bg-gradient-to-t from-[#16213e] to-[#0f3460] pointer-events-none" />
      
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
            Работа
          </h1>

          <Button variant="ghost" size="icon" className="h-auto w-6 p-0">
            <Briefcase className="w-6 h-6 text-white" />
          </Button>
        </header>

        <main className="px-4 md:px-8 py-6 md:py-8 max-w-7xl mx-auto">
          <div className="mb-6 md:mb-8">
            <div className="relative mb-4">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
              <Input
                placeholder="Поиск вакансий..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-12 pr-4 bg-[#ffffff1a] border border-[#ffffff0d] rounded-2xl text-white placeholder:text-white/60 focus-visible:ring-1 focus-visible:ring-white/20"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="h-12 bg-[#ffffff1a] border-[#ffffff0d] text-white rounded-xl">
                  <SelectValue placeholder="Категория" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Все категории</SelectItem>
                  <SelectItem value="it">IT / Технологии</SelectItem>
                  <SelectItem value="design">Дизайн</SelectItem>
                  <SelectItem value="management">Менеджмент</SelectItem>
                  <SelectItem value="marketing">Маркетинг</SelectItem>
                </SelectContent>
              </Select>

              <Select value={jobType} onValueChange={setJobType}>
                <SelectTrigger className="h-12 bg-[#ffffff1a] border-[#ffffff0d] text-white rounded-xl">
                  <SelectValue placeholder="Тип занятости" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Все типы</SelectItem>
                  <SelectItem value="fulltime">Полная занятость</SelectItem>
                  <SelectItem value="parttime">Частичная занятость</SelectItem>
                </SelectContent>
              </Select>

              <Select value={experience} onValueChange={setExperience}>
                <SelectTrigger className="h-12 bg-[#ffffff1a] border-[#ffffff0d] text-white rounded-xl">
                  <SelectValue placeholder="Опыт" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Любой опыт</SelectItem>
                  <SelectItem value="junior">Junior (до 2 лет)</SelectItem>
                  <SelectItem value="middle">Middle (2-5 лет)</SelectItem>
                  <SelectItem value="senior">Senior (5+ лет)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mb-4 text-white/60 text-sm">
            Найдено: {filteredJobs.length} вакансий
          </div>

          <section className="flex flex-col gap-4">
            {filteredJobs.map((job) => (
              <article
                key={job.id}
                className="flex flex-col md:flex-row gap-4 p-4 md:p-6 bg-[#ffffff0d] rounded-2xl border border-[#ffffff1a] cursor-pointer hover:bg-[#ffffff15] transition-all"
              >
                <div className="flex-1">
                  <h3 className="[font-family:'SF_Pro-Semibold',Helvetica] font-semibold text-xl text-white tracking-[0] leading-[normal] mb-2">
                    {job.title}
                  </h3>

                  <p className="[font-family:'SF_Pro-Medium',Helvetica] font-medium text-base text-white/80 tracking-[0] leading-[normal] mb-3">
                    {job.company}
                  </p>

                  <p className="opacity-70 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-sm text-white tracking-[0] leading-[normal] mb-4">
                    {job.description}
                  </p>

                  <div className="flex flex-wrap gap-3 text-sm text-white/60">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4" />
                      <span>{job.salary}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4" />
                      <span>{job.type === "fulltime" ? "Полная занятость" : "Частичная занятость"}</span>
                    </div>
                  </div>
                </div>

                <div className="flex md:flex-col gap-2 items-start md:items-end justify-between md:justify-start">
                  <span className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded-lg text-sm font-medium">
                    {job.experience === "junior" ? "Junior" : job.experience === "middle" ? "Middle" : "Senior"}
                  </span>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white whitespace-nowrap">
                    Откликнуться
                  </Button>
                </div>
              </article>
            ))}
          </section>

          {filteredJobs.length === 0 && (
            <div className="text-center py-16">
              <p className="text-white/60 text-lg">По вашему запросу ничего не найдено</p>
              <Button
                onClick={() => {
                  setSearchQuery("");
                  setCategory("all");
                  setJobType("all");
                  setExperience("all");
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
