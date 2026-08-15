import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Image as ImageIcon, Eye, X, Check } from 'lucide-react';
import { Banner } from '../../../types';

interface BannersTabProps {
  banners: Banner[];
  onSaveBanner: (banner: Banner) => Promise<void>;
  onDeleteBanner: (bannerId: string) => Promise<void>;
}

export const BannersTab: React.FC<BannersTabProps> = ({
  banners,
  onSaveBanner,
  onDeleteBanner
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Partial<Banner> | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleOpenAdd = () => {
    setEditingBanner({
      id: `banner-${Date.now()}`,
      title: '',
      subtitle: '',
      imageUrl: '',
      ctaText: 'Ver Coleção',
      ctaLink: '#vitrine',
      order: banners.length + 1,
      active: true
    });
    setIsEditing(true);
  };

  const handleOpenEdit = (banner: Banner) => {
    setEditingBanner({ ...banner });
    setIsEditing(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBanner || !editingBanner.title || !editingBanner.imageUrl) {
      alert('Por favor, preencha o título e a URL da imagem.');
      return;
    }

    setIsSaving(true);
    try {
      await onSaveBanner({
        id: editingBanner.id || `banner-${Date.now()}`,
        title: editingBanner.title,
        subtitle: editingBanner.subtitle || '',
        imageUrl: editingBanner.imageUrl,
        ctaText: editingBanner.ctaText || 'Ver Coleção',
        ctaLink: editingBanner.ctaLink || '#vitrine',
        order: Number(editingBanner.order || 1),
        active: Boolean(editingBanner.active)
      });
      setIsEditing(false);
      setEditingBanner(null);
    } catch (err) {
      console.error(err);
      alert('Erro ao salvar banner.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between bg-white p-5 rounded-2xl border border-[#E8D9C5]">
        <div>
          <h3 className="font-serif font-bold text-base text-[#7A5C3A]">
            Banners Rotativos do Topo (Hero)
          </h3>
          <p className="text-xs text-[#4A3C2A]/70">
            Gerencie os slides e chamadas em destaque da página inicial
          </p>
        </div>
        <button
          id="btn-add-new-banner"
          onClick={handleOpenAdd}
          className="px-5 py-2.5 bg-[#7A5C3A] text-white rounded-xl text-xs font-semibold hover:bg-[#5E4427] shadow-md flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Novo Slide</span>
        </button>
      </div>

      {/* Banners Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {banners
          .sort((a, b) => (a.order || 0) - (b.order || 0))
          .map((b) => (
            <div
              key={b.id}
              className="bg-white rounded-2xl border border-[#E8D9C5] overflow-hidden shadow-xs flex flex-col justify-between"
            >
              {/* Image Preview */}
              <div className="relative h-44 w-full bg-[#F9F5F0]">
                <img
                  src={b.imageUrl}
                  alt={b.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#7A5C3A] text-white shadow-xs">
                    Ordem #{b.order}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                      b.active ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {b.active ? 'Ativo' : 'Pausado'}
                  </span>
                </div>
              </div>

              {/* Text Info */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-serif font-bold text-base text-[#4A3C2A]">{b.title}</h4>
                  <p className="text-xs text-[#4A3C2A]/70 mt-1 line-clamp-2">{b.subtitle}</p>
                  <div className="mt-3 text-[11px] text-[#7A5C3A] font-semibold flex items-center gap-1.5">
                    <span>Botão: "{b.ctaText}"</span>
                    <span className="text-[#4A3C2A]/50">→ {b.ctaLink}</span>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-[#E8D9C5] flex justify-end gap-2">
                  <button
                    id={`btn-edit-banner-${b.id}`}
                    onClick={() => handleOpenEdit(b)}
                    className="px-3 py-1.5 rounded-lg border border-[#E8D9C5] text-xs font-semibold text-[#7A5C3A] hover:bg-[#F9F5F0] flex items-center gap-1"
                  >
                    <Edit2 className="w-3.5 h-3.5" /> Editar
                  </button>
                  <button
                    id={`btn-delete-banner-${b.id}`}
                    onClick={() => {
                      if (confirm('Deseja remover este slide?')) {
                        onDeleteBanner(b.id);
                      }
                    }}
                    className="px-3 py-1.5 rounded-lg bg-rose-50 text-rose-700 text-xs font-semibold hover:bg-rose-100 flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Excluir
                  </button>
                </div>
              </div>
            </div>
          ))}
      </div>

      {/* Edit Banner Modal */}
      {isEditing && editingBanner && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FDFBF7] rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-[#E8D9C5] shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-[#E8D9C5] pb-3">
              <h3 className="font-serif font-bold text-base text-[#7A5C3A]">
                {editingBanner.id?.startsWith('banner-') ? 'Novo Slide' : 'Editar Slide'}
              </h3>
              <button
                id="btn-close-banner-modal"
                onClick={() => setIsEditing(false)}
                className="p-1 text-[#7A5C3A] hover:bg-[#F9F5F0] rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                  Título Principal *
                </label>
                <input
                  id="input-banner-title"
                  type="text"
                  required
                  value={editingBanner.title || ''}
                  onChange={(e) =>
                    setEditingBanner({ ...editingBanner, title: e.target.value })
                  }
                  className="w-full px-3.5 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                  Subtítulo / Descrição
                </label>
                <textarea
                  id="textarea-banner-subtitle"
                  rows={2}
                  value={editingBanner.subtitle || ''}
                  onChange={(e) =>
                    setEditingBanner({ ...editingBanner, subtitle: e.target.value })
                  }
                  className="w-full px-3.5 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                  URL da Imagem de Fundo *
                </label>
                <input
                  id="input-banner-imageurl"
                  type="url"
                  required
                  placeholder="https://images.unsplash.com/..."
                  value={editingBanner.imageUrl || ''}
                  onChange={(e) =>
                    setEditingBanner({ ...editingBanner, imageUrl: e.target.value })
                  }
                  className="w-full px-3.5 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                    Texto do Botão CTA
                  </label>
                  <input
                    id="input-banner-ctatext"
                    type="text"
                    value={editingBanner.ctaText || ''}
                    onChange={(e) =>
                      setEditingBanner({ ...editingBanner, ctaText: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                    Link do Botão
                  </label>
                  <input
                    id="input-banner-ctalink"
                    type="text"
                    value={editingBanner.ctaLink || ''}
                    onChange={(e) =>
                      setEditingBanner({ ...editingBanner, ctaLink: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                    Ordem de Exibição
                  </label>
                  <input
                    id="input-banner-order"
                    type="number"
                    min="1"
                    value={editingBanner.order || 1}
                    onChange={(e) =>
                      setEditingBanner({
                        ...editingBanner,
                        order: parseInt(e.target.value) || 1
                      })
                    }
                    className="w-full px-3.5 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                  />
                </div>
                <div className="flex items-center pt-5">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#4A3C2A]">
                    <input
                      id="checkbox-banner-active"
                      type="checkbox"
                      checked={editingBanner.active !== false}
                      onChange={(e) =>
                        setEditingBanner({ ...editingBanner, active: e.target.checked })
                      }
                      className="w-4 h-4 rounded text-[#7A5C3A] accent-[#7A5C3A]"
                    />
                    <span>Slide Ativo</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#E8D9C5]">
                <button
                  type="button"
                  id="btn-cancel-banner-edit"
                  onClick={() => setIsEditing(false)}
                  className="px-5 py-2 rounded-xl border border-[#E8D9C5] text-xs font-semibold text-[#4A3C2A]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  id="btn-save-banner-submit"
                  disabled={isSaving}
                  className="px-6 py-2 bg-[#7A5C3A] text-white rounded-xl text-xs font-semibold hover:bg-[#5E4427]"
                >
                  {isSaving ? 'Salvando...' : 'Salvar Slide'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
