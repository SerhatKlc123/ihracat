'use client';

import { useState } from 'react';
import { Input, Textarea, Button, Badge } from '@/components/ui';
import { Building2, Hash, FileText, Package, X, Plus } from 'lucide-react';
import { Company } from '@/types';

export interface CompanyFormData {
  name: string;
  cariSet: string;
  vergiLevhasiNo: string;
  proformaId: string;
  products: string[];
}

export interface CompanyFormProps {
  initialData?: Company;
  onSubmit: (data: CompanyFormData) => void;
  isLoading?: boolean;
}

const defaultFormData: CompanyFormData = {
  name: '',
  cariSet: '',
  vergiLevhasiNo: '',
  proformaId: '',
  products: [],
};

export function CompanyForm({ initialData, onSubmit, isLoading }: CompanyFormProps) {
  const [formData, setFormData] = useState<CompanyFormData>(
    initialData
      ? {
          name: initialData.name,
          cariSet: initialData.cariSet,
          vergiLevhasiNo: initialData.vergiLevhasiNo,
          proformaId: initialData.proformaId,
          products: initialData.products,
        }
      : defaultFormData
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [newProduct, setNewProduct] = useState('');

  const updateField = <K extends keyof CompanyFormData>(
    field: K,
    value: CompanyFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const addProduct = () => {
    if (newProduct.trim() && !formData.products.includes(newProduct.trim())) {
      updateField('products', [...formData.products, newProduct.trim()]);
      setNewProduct('');
    }
  };

  const removeProduct = (product: string) => {
    updateField(
      'products',
      formData.products.filter((p) => p !== product)
    );
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addProduct();
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Firma adı zorunludur';
    if (!formData.cariSet.trim()) newErrors.cariSet = 'Cari set zorunludur';
    if (!formData.vergiLevhasiNo.trim()) {
      newErrors.vergiLevhasiNo = 'Vergi levhası no zorunludur';
    }
    if (!formData.proformaId.trim()) newErrors.proformaId = 'Proforma ID zorunludur';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Firma Bilgileri */}
      <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
          <Building2 className="w-5 h-5 text-indigo-400" />
          Firma Bilgileri
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Firma Adı"
            placeholder="Örn: ABC Tekstil A.Ş."
            value={formData.name}
            onChange={(e) => updateField('name', e.target.value)}
            error={errors.name}
          />

          <Input
            label="Cari Set"
            placeholder="Örn: CS-001"
            value={formData.cariSet}
            onChange={(e) => updateField('cariSet', e.target.value)}
            leftIcon={<Hash className="w-4 h-4" />}
            error={errors.cariSet}
          />

          <Input
            label="Vergi Levhası No"
            placeholder="Örn: 1234567890"
            value={formData.vergiLevhasiNo}
            onChange={(e) => updateField('vergiLevhasiNo', e.target.value)}
            leftIcon={<FileText className="w-4 h-4" />}
            error={errors.vergiLevhasiNo}
          />

          <Input
            label="Proforma ID"
            placeholder="Örn: PRF-2024-001"
            value={formData.proformaId}
            onChange={(e) => updateField('proformaId', e.target.value)}
            leftIcon={<Hash className="w-4 h-4" />}
            error={errors.proformaId}
          />
        </div>
      </div>

      {/* Ürünler */}
      <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
          <Package className="w-5 h-5 text-indigo-400" />
          İlgili Ürünler
        </h3>

        <div className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Ürün adı ekle..."
              value={newProduct}
              onChange={(e) => setNewProduct(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1"
            />
            <Button type="button" onClick={addProduct} variant="secondary">
              <Plus className="w-4 h-4" />
              Ekle
            </Button>
          </div>

          {formData.products.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {formData.products.map((product) => (
                <Badge key={product} className="gap-1.5 pr-1.5">
                  {product}
                  <button
                    type="button"
                    onClick={() => removeProduct(product)}
                    className="ml-1 text-slate-400 hover:text-white transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}

          {formData.products.length === 0 && (
            <p className="text-sm text-slate-500">Henüz ürün eklenmedi</p>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-4">
        <Button type="button" variant="outline">
          İptal
        </Button>
        <Button type="submit" isLoading={isLoading}>
          {initialData ? 'Güncelle' : 'Kaydet'}
        </Button>
      </div>
    </form>
  );
}

