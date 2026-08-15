import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Sparkles, Image as ImageIcon, Search, Check, X, AlertCircle, Layers } from 'lucide-react';
import { Product } from '../../../types';

interface ProductsTabProps {
  products: Product[];
  categories: string[];
  onSaveProduct: (product: Product) => Promise<void>;
  onDeleteProduct: (productId: string) => Promise<void>;
}

export const ProductsTab: React.FC<ProductsTabProps> = ({
  products,
  categories,
  onSaveProduct,
  onDeleteProduct
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [isEditing, setIsEditing] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'Todos' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleOpenAdd = () => {
    setEditingProduct({
      id: `prod-${Date.now()}`,
      name: '',
      description: '',
      price: 0,
      promoPrice: undefined,
      category: categories.find((c) => c !== 'Todos') || 'Caixas Decoradas & MDF',
      stock: 5,
      images: [],
      featured: false,
      active: true,
      materials: '',
      dimensions: ''
    });
    setImageUrlInput('');
    setIsEditing(true);
  };

  const handleOpenEdit = (prod: Product) => {
    setEditingProduct({ ...prod });
    setImageUrlInput('');
    setIsEditing(true);
  };

  const handleAddImageUrl = () => {
    if (!imageUrlInput.trim() || !editingProduct) return;
    const currentImages = editingProduct.images || [];
    setEditingProduct({
      ...editingProduct,
      images: [...currentImages, imageUrlInput.trim()]
    });
    setImageUrlInput('');
  };

  const handleRemoveImage = (index: number) => {
    if (!editingProduct) return;
    const currentImages = [...(editingProduct.images || [])];
    currentImages.splice(index, 1);
    setEditingProduct({
      ...editingProduct,
      images: currentImages
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct || !editingProduct.name || !editingProduct.price) {
      alert('Por favor, preencha os campos obrigatórios.');
      return;
    }

    // Default image if none provided
    const images =
      editingProduct.images && editingProduct.images.length > 0
        ? editingProduct.images
        : [
            'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80'
          ];

    setIsSaving(true);
    try {
      await onSaveProduct({
        id: editingProduct.id || `prod-${Date.now()}`,
        name: editingProduct.name,
        description: editingProduct.description || '',
        price: Number(editingProduct.price),
        promoPrice: editingProduct.promoPrice ? Number(editingProduct.promoPrice) : undefined,
        category: editingProduct.category || 'Caixas Decoradas & MDF',
        stock: Number(editingProduct.stock || 0),
        images,
        featured: Boolean(editingProduct.featured),
        active: Boolean(editingProduct.active),
        materials: editingProduct.materials || '',
        dimensions: editingProduct.dimensions || '',
        updatedAt: new Date().toISOString()
      });
      setIsEditing(false);
      setEditingProduct(null);
    } catch (err) {
      console.error(err);
      alert('Erro ao salvar produto.');
    } finally {
      setIsSaving(false);
    }
  };

  const formatBRL = (val: number) => {
    return val.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header with Search and Add Product Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-[#E8D9C5]">
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-[#7A5C3A]/60 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="admin-product-search"
              type="text"
              placeholder="Buscar produtos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs bg-[#F9F5F0] border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
            />
          </div>

          {/* Filter Category */}
          <select
            id="admin-product-filter-category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            aria-label="Filtrar por categoria de artesanato"
            className="px-3 py-2 text-xs bg-[#F9F5F0] border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <button
          id="btn-add-new-product"
          onClick={handleOpenAdd}
          className="px-5 py-2.5 bg-[#7A5C3A] text-white rounded-xl text-xs font-semibold hover:bg-[#5E4427] shadow-md flex items-center justify-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Novo Artesanato</span>
        </button>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl border border-[#E8D9C5] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F9F5F0] text-[#7A5C3A] font-semibold uppercase tracking-wider border-b border-[#E8D9C5]">
              <tr>
                <th className="p-3.5">Produto</th>
                <th className="p-3.5">Categoria</th>
                <th className="p-3.5">Preço</th>
                <th className="p-3.5">Estoque</th>
                <th className="p-3.5">Destaque</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8D9C5]/50 text-[#4A3C2A]">
              {filteredProducts.map((prod) => (
                <tr key={prod.id} className="hover:bg-[#FDFBF7]">
                  <td className="p-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#F9F5F0] border border-[#E8D9C5] flex-shrink-0">
                        <img
                          src={
                            prod.images && prod.images[0]
                              ? prod.images[0]
                              : 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=200&q=80'
                          }
                          alt={prod.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-[#4A3C2A]">{prod.name}</div>
                        <div className="text-[10px] text-[#4A3C2A]/60">
                          {prod.images ? prod.images.length : 0} fotos
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-3.5 font-medium">{prod.category}</td>
                  <td className="p-3.5">
                    {prod.promoPrice ? (
                      <div>
                        <span className="font-bold text-[#7A5C3A]">
                          {formatBRL(prod.promoPrice)}
                        </span>
                        <span className="block text-[10px] text-[#4A3C2A]/50 line-through">
                          {formatBRL(prod.price)}
                        </span>
                      </div>
                    ) : (
                      <span className="font-bold text-[#7A5C3A]">{formatBRL(prod.price)}</span>
                    )}
                  </td>
                  <td className="p-3.5">
                    <span
                      className={`px-2 py-0.5 rounded-md font-bold text-[10px] ${
                        prod.stock <= 0
                          ? 'bg-rose-100 text-rose-700'
                          : prod.stock <= 3
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {prod.stock} un.
                    </span>
                  </td>
                  <td className="p-3.5">
                    {prod.featured ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#7A5C3A] bg-[#C4A574]/20 px-2 py-0.5 rounded-md">
                        <Sparkles className="w-3 h-3 text-[#C4A574]" /> Sim
                      </span>
                    ) : (
                      <span className="text-[10px] text-[#4A3C2A]/50">Não</span>
                    )}
                  </td>
                  <td className="p-3.5">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                        prod.active
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {prod.active ? 'Ativo' : 'Inativo'}
                    </span>
                  </td>
                  <td className="p-3.5 text-right space-x-2">
                    <button
                      id={`btn-edit-prod-${prod.id}`}
                      onClick={() => handleOpenEdit(prod)}
                      className="p-1.5 text-[#7A5C3A] hover:bg-[#F9F5F0] rounded-lg transition-colors"
                      title="Editar"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      id={`btn-delete-prod-${prod.id}`}
                      onClick={() => {
                        if (confirm(`Deseja excluir o produto "${prod.name}"?`)) {
                          onDeleteProduct(prod.id);
                        }
                      }}
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      title="Excluir"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {isEditing && editingProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FDFBF7] rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-[#E8D9C5] shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-[#E8D9C5] pb-4">
              <h3 className="font-serif font-bold text-lg text-[#7A5C3A]">
                {editingProduct.id?.startsWith('prod-') ? 'Novo Artesanato' : 'Editar Artesanato'}
              </h3>
              <button
                id="btn-close-product-edit-modal"
                onClick={() => setIsEditing(false)}
                className="p-1.5 text-[#7A5C3A] hover:bg-[#F9F5F0] rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                    Nome da Peça *
                  </label>
                  <input
                    id="input-edit-product-name"
                    type="text"
                    required
                    value={editingProduct.name || ''}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, name: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                    Categoria *
                  </label>
                  <select
                    id="select-edit-product-category"
                    value={editingProduct.category || ''}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, category: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                  >
                    {categories
                      .filter((c) => c !== 'Todos')
                      .map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                    Estoque Disponível *
                  </label>
                  <input
                    id="input-edit-product-stock"
                    type="number"
                    min="0"
                    required
                    value={editingProduct.stock ?? 0}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        stock: parseInt(e.target.value) || 0
                      })
                    }
                    className="w-full px-3.5 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                    Preço Regular (R$) *
                  </label>
                  <input
                    id="input-edit-product-price"
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={editingProduct.price ?? 0}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        price: parseFloat(e.target.value) || 0
                      })
                    }
                    className="w-full px-3.5 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                    Preço Promocional (Opcional)
                  </label>
                  <input
                    id="input-edit-product-promoprice"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="Deixe em branco se não houver"
                    value={editingProduct.promoPrice ?? ''}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        promoPrice: e.target.value ? parseFloat(e.target.value) : undefined
                      })
                    }
                    className="w-full px-3.5 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                    Materiais Utilizados
                  </label>
                  <input
                    id="input-edit-product-materials"
                    type="text"
                    placeholder="Ex: MDF, Cera Vegetal, Flores Secas"
                    value={editingProduct.materials || ''}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, materials: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                    Dimensões / Medidas
                  </label>
                  <input
                    id="input-edit-product-dimensions"
                    type="text"
                    placeholder="Ex: 20cm x 15cm x 10cm"
                    value={editingProduct.dimensions || ''}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, dimensions: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                  Descrição Completa da Peça
                </label>
                <textarea
                  id="textarea-edit-product-description"
                  rows={3}
                  value={editingProduct.description || ''}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, description: e.target.value })
                  }
                  className="w-full px-3.5 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                />
              </div>

              {/* Multi-Image Gallery Manager */}
              <div>
                <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                  Galeria de Fotos (URLs)
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    id="input-add-image-url"
                    type="url"
                    placeholder="Cole o link da imagem (ex: https://...)"
                    value={imageUrlInput}
                    onChange={(e) => setImageUrlInput(e.target.value)}
                    className="flex-1 px-3.5 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                  />
                  <button
                    type="button"
                    id="btn-confirm-add-image-url"
                    onClick={handleAddImageUrl}
                    className="px-4 py-2 bg-[#7A5C3A] text-white text-xs font-semibold rounded-xl hover:bg-[#5E4427]"
                  >
                    Adicionar Foto
                  </button>
                </div>

                {/* Thumbnails preview */}
                <div className="flex flex-wrap gap-3 mt-2 p-3 bg-[#F9F5F0] rounded-xl border border-[#E8D9C5] min-h-[70px] items-center">
                  {editingProduct.images && editingProduct.images.length > 0 ? (
                    editingProduct.images.map((img, idx) => (
                      <div
                        key={idx}
                        className="relative w-16 h-16 rounded-lg overflow-hidden border border-[#E8D9C5] group"
                      >
                        <img src={img} alt={`Foto ${idx + 1}`} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="absolute inset-0 bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  ) : (
                    <span className="text-xs text-[#4A3C2A]/60">Nenhuma foto adicionada ainda.</span>
                  )}
                </div>
              </div>

              {/* Toggles */}
              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#4A3C2A]">
                  <input
                    id="checkbox-edit-product-featured"
                    type="checkbox"
                    checked={editingProduct.featured || false}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, featured: e.target.checked })
                    }
                    className="w-4 h-4 rounded text-[#7A5C3A] accent-[#7A5C3A]"
                  />
                  <span>Destacar na Vitrine Principal</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#4A3C2A]">
                  <input
                    id="checkbox-edit-product-active"
                    type="checkbox"
                    checked={editingProduct.active !== false}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, active: e.target.checked })
                    }
                    className="w-4 h-4 rounded text-[#7A5C3A] accent-[#7A5C3A]"
                  />
                  <span>Produto Ativo (Visível ao Público)</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#E8D9C5]">
                <button
                  type="button"
                  id="btn-cancel-product-edit"
                  onClick={() => setIsEditing(false)}
                  className="px-5 py-2.5 rounded-xl border border-[#E8D9C5] text-xs font-semibold text-[#4A3C2A] hover:bg-[#F9F5F0]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  id="btn-save-product-submit"
                  disabled={isSaving}
                  className="px-6 py-2.5 bg-[#7A5C3A] text-white rounded-xl text-xs font-semibold hover:bg-[#5E4427] shadow-md disabled:opacity-50"
                >
                  {isSaving ? 'Salvando...' : 'Salvar Artesanato'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
