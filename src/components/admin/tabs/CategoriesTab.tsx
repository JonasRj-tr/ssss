import React, { useState } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  Layers,
  Sparkles,
  Search,
  Check,
  X,
  AlertCircle,
  Image as ImageIcon,
  Tag,
  Package,
  Gift,
  Flame,
  Feather,
  Baby,
  Trees,
  PackageOpen,
  Heart,
  Scissors,
  Flower2,
  Palette
} from 'lucide-react';
import { CategoryItem, Product } from '../../../types';

interface CategoriesTabProps {
  categories: CategoryItem[];
  products: Product[];
  onSaveCategory: (cat: CategoryItem) => Promise<void>;
  onDeleteCategory: (catId: string, catName: string, targetCategoryName?: string) => Promise<void>;
  onRenameCategoryCascade: (oldName: string, newName: string) => Promise<void>;
}

const AVAILABLE_ICONS = [
  { name: 'Gift', label: 'Presente', icon: Gift },
  { name: 'Flame', label: 'Vela / Chama', icon: Flame },
  { name: 'Feather', label: 'Macramê / Pena', icon: Feather },
  { name: 'Baby', label: 'Maternidade / Bebê', icon: Baby },
  { name: 'Trees', label: 'Madeira / Resina', icon: Trees },
  { name: 'PackageOpen', label: 'Caixas / Kits', icon: PackageOpen },
  { name: 'Sparkles', label: 'Brilho / Especial', icon: Sparkles },
  { name: 'Heart', label: 'Amor / Afetivo', icon: Heart },
  { name: 'Scissors', label: 'Costura / Fios', icon: Scissors },
  { name: 'Flower2', label: 'Floral / Botânica', icon: Flower2 },
  { name: 'Palette', label: 'Pintura / Arte', icon: Palette }
];

const PRESET_IMAGES = [
  { label: 'Caixas MDF', url: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80' },
  { label: 'Velas Aromáticas', url: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=600&q=80' },
  { label: 'Macramê & Fios', url: 'https://images.unsplash.com/photo-1622372738946-62e02505feb3?auto=format&fit=crop&w=600&q=80' },
  { label: 'Maternidade & Bebê', url: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=600&q=80' },
  { label: 'Madeira & Resina', url: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80' },
  { label: 'Kits Presente', url: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=600&q=80' },
  { label: 'Cerâmica & Flores', url: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80' }
];

export const CategoriesTab: React.FC<CategoriesTabProps> = ({
  categories,
  products,
  onSaveCategory,
  onDeleteCategory,
  onRenameCategoryCascade
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Partial<CategoryItem> | null>(null);
  const [originalName, setOriginalName] = useState<string>('');
  const [isSaving, setIsSaving] = useState(false);

  // Delete modal state
  const [categoryToDelete, setCategoryToDelete] = useState<CategoryItem | null>(null);
  const [targetCategoryOnDelete, setTargetCategoryOnDelete] = useState<string>('Outros');
  const [isDeleting, setIsDeleting] = useState(false);

  const getProductCountForCategory = (catName: string) => {
    return products.filter((p) => p.category === catName).length;
  };

  const filteredCategories = categories.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (c.description && c.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleOpenAdd = () => {
    setEditingCategory({
      id: `cat-${Date.now()}`,
      name: '',
      description: '',
      imageUrl: PRESET_IMAGES[0].url,
      icon: 'Gift',
      order: categories.length + 1,
      active: true
    });
    setOriginalName('');
    setIsEditing(true);
  };

  const handleOpenEdit = (cat: CategoryItem) => {
    setEditingCategory({ ...cat });
    setOriginalName(cat.name);
    setIsEditing(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory || !editingCategory.name?.trim()) {
      alert('Por favor, informe o nome da categoria.');
      return;
    }

    const trimmedName = editingCategory.name.trim();
    setIsSaving(true);
    try {
      const categoryToSave: CategoryItem = {
        id: editingCategory.id || `cat-${Date.now()}`,
        name: trimmedName,
        description: editingCategory.description?.trim() || '',
        imageUrl: editingCategory.imageUrl || PRESET_IMAGES[0].url,
        icon: editingCategory.icon || 'Gift',
        order: Number(editingCategory.order || categories.length + 1),
        active: editingCategory.active !== undefined ? editingCategory.active : true
      };

      await onSaveCategory(categoryToSave);

      // If category name was edited, cascade update products
      if (originalName && originalName !== trimmedName) {
        await onRenameCategoryCascade(originalName, trimmedName);
      }

      setIsEditing(false);
      setEditingCategory(null);
      setOriginalName('');
    } catch (err) {
      console.error(err);
      alert('Erro ao salvar categoria.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!categoryToDelete) return;
    setIsDeleting(true);
    try {
      await onDeleteCategory(categoryToDelete.id, categoryToDelete.name, targetCategoryOnDelete);
      setCategoryToDelete(null);
    } catch (err) {
      console.error(err);
      alert('Erro ao remover categoria.');
    } finally {
      setIsDeleting(false);
    }
  };

  const renderIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Gift': return <Gift className="w-5 h-5" />;
      case 'Flame': return <Flame className="w-5 h-5" />;
      case 'Feather': return <Feather className="w-5 h-5" />;
      case 'Baby': return <Baby className="w-5 h-5" />;
      case 'Trees': return <Trees className="w-5 h-5" />;
      case 'PackageOpen': return <PackageOpen className="w-5 h-5" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      case 'Heart': return <Heart className="w-5 h-5" />;
      case 'Scissors': return <Scissors className="w-5 h-5" />;
      case 'Flower2': return <Flower2 className="w-5 h-5" />;
      case 'Palette': return <Palette className="w-5 h-5" />;
      default: return <Tag className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Search and Add Category Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-[#E8D9C5]">
        <div>
          <h2 className="text-xl font-serif font-bold text-[#7A5C3A] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#C4A574]" />
            Gerenciar Categorias da Vitrine
          </h2>
          <p className="text-xs text-[#4A3C2A]/70 mt-1">
            Crie, edite ou remova categorias. As alterações refletem diretamente na vitrine e filtros da loja.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative w-full sm:w-56">
            <Search className="w-4 h-4 text-[#7A5C3A]/60 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="admin-category-search"
              type="text"
              placeholder="Buscar categoria..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs bg-[#F9F5F0] border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
            />
          </div>

          <button
            id="btn-admin-add-category"
            onClick={handleOpenAdd}
            className="flex items-center gap-2 px-4 py-2 bg-[#7A5C3A] text-white rounded-xl text-xs font-semibold hover:bg-[#5E4427] transition-all duration-200 shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Nova Categoria</span>
          </button>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCategories.map((cat) => {
          const prodCount = getProductCountForCategory(cat.name);
          return (
            <div
              key={cat.id}
              className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden flex flex-col justify-between ${
                cat.active ? 'border-[#E8D9C5] hover:border-[#C4A574] shadow-xs' : 'border-dashed border-gray-300 opacity-75'
              }`}
            >
              {/* Category Cover Image Header */}
              <div className="relative h-28 w-full bg-[#F9F5F0] overflow-hidden">
                {cat.imageUrl ? (
                  <img
                    src={cat.imageUrl}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#E8D9C5]/40 text-[#7A5C3A]">
                    <ImageIcon className="w-8 h-8 opacity-40" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                {/* Icon Badge */}
                <div className="absolute bottom-3 left-3 flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-[#7A5C3A] text-white flex items-center justify-center shadow-md">
                    {renderIcon(cat.icon)}
                  </div>
                  <span className="text-white font-serif font-bold text-sm drop-shadow-xs truncate max-w-[180px]">
                    {cat.name}
                  </span>
                </div>

                {/* Status Badge */}
                <div className="absolute top-3 right-3 flex items-center gap-1.5">
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                      cat.active
                        ? 'bg-emerald-500 text-white'
                        : 'bg-gray-500 text-white'
                    }`}
                  >
                    {cat.active ? 'Ativa' : 'Inativa'}
                  </span>
                </div>
              </div>

              {/* Category Details */}
              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#4A3C2A]/75 line-clamp-2 min-h-[32px]">
                    {cat.description || 'Sem descrição cadastrada.'}
                  </p>

                  <div className="flex items-center gap-2 mt-3 pt-2 border-t border-[#E8D9C5]/50 text-xs text-[#7A5C3A]">
                    <Package className="w-3.5 h-3.5" />
                    <span className="font-semibold">{prodCount} {prodCount === 1 ? 'produto na vitrine' : 'produtos na vitrine'}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E8D9C5]/60">
                  <button
                    id={`btn-edit-cat-${cat.id}`}
                    onClick={() => handleOpenEdit(cat)}
                    className="p-2 text-[#7A5C3A] hover:bg-[#F9F5F0] rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Editar</span>
                  </button>

                  <button
                    id={`btn-delete-cat-${cat.id}`}
                    onClick={() => {
                      setCategoryToDelete(cat);
                      // default target category
                      const otherCats = categories.filter((c) => c.id !== cat.id);
                      setTargetCategoryOnDelete(otherCats.length > 0 ? otherCats[0].name : 'Outros');
                    }}
                    className="p-2 text-rose-600 hover:bg-rose-50 rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remover</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit / Create Modal */}
      {isEditing && editingCategory && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 border border-[#E8D9C5] shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-[#E8D9C5] pb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#7A5C3A]/10 text-[#7A5C3A] flex items-center justify-center">
                  <Tag className="w-4 h-4" />
                </div>
                <h3 className="font-serif font-bold text-lg text-[#7A5C3A]">
                  {originalName ? 'Editar Categoria' : 'Nova Categoria da Vitrine'}
                </h3>
              </div>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setEditingCategory(null);
                }}
                className="p-2 text-[#7A5C3A] hover:bg-[#F9F5F0] rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {/* Category Name */}
              <div>
                <label className="block font-semibold text-[#4A3C2A] mb-1">
                  Nome da Categoria *
                </label>
                <input
                  id="modal-category-name"
                  type="text"
                  required
                  placeholder="Ex: Caixas Decoradas & MDF"
                  value={editingCategory.name || ''}
                  onChange={(e) =>
                    setEditingCategory({ ...editingCategory, name: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-[#F9F5F0] border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                />
                {originalName && originalName !== editingCategory.name && (
                  <p className="text-[11px] text-amber-700 mt-1 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Ao salvar, os produtos da categoria "{originalName}" serão atualizados para "{editingCategory.name}".
                  </p>
                )}
              </div>

              {/* Description */}
              <div>
                <label className="block font-semibold text-[#4A3C2A] mb-1">
                  Descrição Curta (para a vitrine)
                </label>
                <textarea
                  id="modal-category-desc"
                  rows={2}
                  placeholder="Ex: Peças exclusivas em madeira trabalhada e acabamento fino."
                  value={editingCategory.description || ''}
                  onChange={(e) =>
                    setEditingCategory({ ...editingCategory, description: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-[#F9F5F0] border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                />
              </div>

              {/* Icon Selector */}
              <div>
                <label className="block font-semibold text-[#4A3C2A] mb-1.5">
                  Ícone Visual Representativo
                </label>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                  {AVAILABLE_ICONS.map((ic) => {
                    const IconComp = ic.icon;
                    const isSelected = (editingCategory.icon || 'Gift') === ic.name;
                    return (
                      <button
                        key={ic.name}
                        type="button"
                        onClick={() => setEditingCategory({ ...editingCategory, icon: ic.name })}
                        className={`flex flex-col items-center gap-1 p-2 rounded-xl border text-center transition-all ${
                          isSelected
                            ? 'bg-[#7A5C3A] text-white border-[#7A5C3A] shadow-xs'
                            : 'bg-[#F9F5F0] text-[#4A3C2A] border-[#E8D9C5] hover:border-[#7A5C3A]'
                        }`}
                      >
                        <IconComp className="w-4 h-4" />
                        <span className="text-[9px] truncate w-full">{ic.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Image URL & Presets */}
              <div>
                <label className="block font-semibold text-[#4A3C2A] mb-1">
                  Imagem de Capa (URL)
                </label>
                <input
                  id="modal-category-image"
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={editingCategory.imageUrl || ''}
                  onChange={(e) =>
                    setEditingCategory({ ...editingCategory, imageUrl: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-[#F9F5F0] border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                />
                
                {/* Presets */}
                <div className="mt-2">
                  <span className="text-[10px] text-[#4A3C2A]/60 block mb-1">
                    Ou selecione uma foto pronta de alta qualidade:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {PRESET_IMAGES.map((img, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setEditingCategory({ ...editingCategory, imageUrl: img.url })}
                        className="px-2 py-1 bg-[#F9F5F0] hover:bg-[#E8D9C5] border border-[#E8D9C5] rounded-lg text-[10px] text-[#7A5C3A]"
                      >
                        {img.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Active Toggle */}
              <div className="flex items-center gap-2 pt-2">
                <input
                  id="modal-category-active"
                  type="checkbox"
                  checked={editingCategory.active !== false}
                  onChange={(e) =>
                    setEditingCategory({ ...editingCategory, active: e.target.checked })
                  }
                  className="w-4 h-4 text-[#7A5C3A] rounded border-[#E8D9C5] focus:ring-[#7A5C3A]"
                />
                <label htmlFor="modal-category-active" className="font-semibold text-[#4A3C2A]">
                  Exibir esta categoria na vitrine da loja
                </label>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E8D9C5]">
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    setEditingCategory(null);
                  }}
                  className="px-4 py-2.5 text-[#4A3C2A] hover:bg-[#F9F5F0] rounded-xl font-semibold"
                >
                  Cancelar
                </button>
                <button
                  id="btn-save-category-submit"
                  type="submit"
                  disabled={isSaving}
                  className="px-5 py-2.5 bg-[#7A5C3A] text-white rounded-xl font-semibold hover:bg-[#5E4427] transition-colors flex items-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  <span>{isSaving ? 'Salvando...' : 'Salvar Categoria'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {categoryToDelete && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-[#E8D9C5] shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3 text-rose-600">
              <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-[#4A3C2A]">
                  Remover Categoria
                </h3>
                <p className="text-xs text-[#4A3C2A]/70">
                  Tem certeza que deseja excluir <strong>"{categoryToDelete.name}"</strong>?
                </p>
              </div>
            </div>

            {getProductCountForCategory(categoryToDelete.name) > 0 && (
              <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-amber-900 space-y-2">
                <p>
                  Existem <strong>{getProductCountForCategory(categoryToDelete.name)} produtos</strong> cadastrados nesta categoria.
                </p>
                <div>
                  <label className="block font-semibold text-amber-950 mb-1">
                    Mover estes produtos para:
                  </label>
                  <select
                    value={targetCategoryOnDelete}
                    onChange={(e) => setTargetCategoryOnDelete(e.target.value)}
                    className="w-full p-2 bg-white border border-amber-300 rounded-xl text-xs text-[#4A3C2A]"
                  >
                    {categories
                      .filter((c) => c.id !== categoryToDelete.id)
                      .map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    <option value="Outros">Outros / Diversos</option>
                    <option value="Sem Categoria">Sem Categoria</option>
                  </select>
                </div>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#E8D9C5]">
              <button
                type="button"
                onClick={() => setCategoryToDelete(null)}
                className="px-4 py-2 text-xs font-semibold text-[#4A3C2A] hover:bg-[#F9F5F0] rounded-xl"
              >
                Cancelar
              </button>
              <button
                id="btn-confirm-delete-category"
                type="button"
                disabled={isDeleting}
                onClick={handleConfirmDelete}
                className="px-4 py-2 text-xs font-semibold bg-rose-600 text-white rounded-xl hover:bg-rose-700 transition-colors"
              >
                {isDeleting ? 'Removendo...' : 'Confirmar Remoção'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
