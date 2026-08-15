import React from 'react';
import {
  Sparkles,
  Gift,
  Flame,
  Feather,
  Baby,
  Trees,
  PackageOpen,
  Heart,
  Scissors,
  Flower2,
  Palette,
  Tag
} from 'lucide-react';
import { CategoryItem } from '../../types';

interface CategoriesSectionProps {
  onSelectCategory: (cat: string) => void;
  selectedCategory: string;
  categories?: CategoryItem[];
}

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({
  onSelectCategory,
  selectedCategory,
  categories = []
}) => {
  const activeCategories = categories.filter((c) => c.active !== false);

  const getCategoryIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Gift': return Gift;
      case 'Flame': return Flame;
      case 'Feather': return Feather;
      case 'Baby': return Baby;
      case 'Trees': return Trees;
      case 'PackageOpen': return PackageOpen;
      case 'Sparkles': return Sparkles;
      case 'Heart': return Heart;
      case 'Scissors': return Scissors;
      case 'Flower2': return Flower2;
      case 'Palette': return Palette;
      default: return Tag;
    }
  };

  if (activeCategories.length === 0) return null;

  return (
    <section id="categorias" className="py-16 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C4A574] mb-2">
            <Sparkles className="w-4 h-4 text-[#C4A574]" />
            Coleções Feitas com Alma
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#7A5C3A]">
            Nossas Categorias de Artesanato
          </h2>
          <p className="text-sm text-[#4A3C2A]/75 mt-2">
            Explore nossas criações pensadas com delicadeza para transformar ambientes e celebrar momentos.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {activeCategories.map((item, idx) => {
            const isSelected = selectedCategory === item.name;
            const Icon = getCategoryIcon(item.icon);
            return (
              <button
                key={item.id || idx}
                id={`category-card-${item.id || idx}`}
                onClick={() => onSelectCategory(item.name)}
                className={`group relative flex flex-col items-center p-4 rounded-2xl transition-all duration-300 text-center border overflow-hidden ${
                  isSelected
                    ? 'bg-[#7A5C3A] text-white border-[#7A5C3A] shadow-md scale-102'
                    : 'bg-[#F9F5F0] hover:bg-white text-[#4A3C2A] border-[#E8D9C5] hover:border-[#C4A574] hover:shadow-md'
                }`}
              >
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110 ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-[#7A5C3A]/10 text-[#7A5C3A] group-hover:bg-[#C4A574]/20'
                  }`}
                >
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-serif font-semibold text-xs sm:text-sm mb-1 leading-snug line-clamp-2">
                  {item.name}
                </h3>
                {item.description && (
                  <span
                    className={`text-[10px] hidden sm:block line-clamp-1 ${
                      isSelected ? 'text-white/80' : 'text-[#4A3C2A]/60'
                    }`}
                  >
                    {item.description}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
