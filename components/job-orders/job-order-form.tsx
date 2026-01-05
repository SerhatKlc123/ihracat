'use client';

import { useState } from 'react';
import {
  Input,
  Select,
  Textarea,
  DatePicker,
  ColorPicker,
  Toggle,
  Button,
} from '@/components/ui';
import { ResponsiblePersonModal } from './responsible-person-modal';
import {
  dummyCompanies,
  dummyResponsiblePersons,
  exportTypeOptions,
  targetLocations,
} from '@/lib/dummy-data';
import { ResponsiblePerson } from '@/types';
import {
  Package,
  Hash,
  Building2,
  User,
  Plus,
  FileText,
  Tag,
} from 'lucide-react';
import { Badge } from '@/components/ui';

export interface JobOrderFormData {
  exportType: string;
  exportCode: string;
  companyId: string;
  labelColor: string;
  name: string;
  description: string;
  targetLocation: string;
  date: string;
  deadline: string;
  isActive: boolean;
  responsiblePersonId: string;
}

export interface JobOrderFormProps {
  initialData?: JobOrderFormData;
  onSubmit: (data: JobOrderFormData) => void;
  isLoading?: boolean;
}

const defaultFormData: JobOrderFormData = {
  exportType: '',
  exportCode: '',
  companyId: '',
  labelColor: '#3B82F6',
  name: '',
  description: '',
  targetLocation: '',
  date: '',
  deadline: '',
  isActive: true,
  responsiblePersonId: '',
};

export function JobOrderForm({ initialData, onSubmit, isLoading }: JobOrderFormProps) {
  const [formData, setFormData] = useState<JobOrderFormData>(initialData || defaultFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPersonModal, setShowPersonModal] = useState(false);
  const [responsiblePersons, setResponsiblePersons] = useState(dummyResponsiblePersons);

  const updateField = <K extends keyof JobOrderFormData>(
    field: K,
    value: JobOrderFormData[K]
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

  const validateExportCode = (code: string) => {
    // Format: 4 letters + 10 digits (e.g., ABCD1234567890)
    const upperCode = code.toUpperCase();
    if (upperCode && !/^[A-Z]{0,4}[0-9]{0,10}$/.test(upperCode)) return;
    if (upperCode.length > 14) return;
    updateField('exportCode', upperCode);
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.exportType) newErrors.exportType = 'İhracat tipi seçiniz';
    if (!formData.exportCode) newErrors.exportCode = 'İhracat kodu zorunludur';
    else if (!/^[A-Z]{4}\d{10}$/.test(formData.exportCode)) {
      newErrors.exportCode = 'İhracat kodu 4 harf + 10 rakam olmalıdır (örn: ABCD1234567890)';
    }
    if (!formData.companyId) newErrors.companyId = 'Firma seçiniz';
    if (!formData.name.trim()) newErrors.name = 'İsim zorunludur';
    if (!formData.targetLocation) newErrors.targetLocation = 'Hedef konum seçiniz';
    if (!formData.date) newErrors.date = 'Tarih seçiniz';
    if (!formData.deadline) newErrors.deadline = 'Deadline seçiniz';
    if (!formData.responsiblePersonId) newErrors.responsiblePersonId = 'Sorumlu kişi seçiniz';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const handleAddPerson = (person: ResponsiblePerson) => {
    setResponsiblePersons((prev) => [...prev, person]);
    updateField('responsiblePersonId', person.id);
  };

  const companyOptions = dummyCompanies.map((c) => ({ value: c.id, label: c.name }));
  const personOptions = responsiblePersons.map((p) => ({ value: p.id, label: p.name }));
  const locationOptions = targetLocations.map((l) => ({ value: l, label: l }));

  // Get selected company details
  const selectedCompany = dummyCompanies.find((c) => c.id === formData.companyId);

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* İhracat Bilgileri */}
        <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <Package className="w-5 h-5 text-indigo-400" />
            İhracat Bilgileri
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select
              label="İhracat Tipi"
              placeholder="Seçiniz..."
              options={exportTypeOptions.map((o) => ({ value: o.value, label: o.label }))}
              value={formData.exportType}
              onChange={(value) => updateField('exportType', value)}
              error={errors.exportType}
            />

            <Input
              label="İhracat Kodu"
              placeholder="ABCD1234567890"
              value={formData.exportCode}
              onChange={(e) => validateExportCode(e.target.value)}
              leftIcon={<Hash className="w-4 h-4" />}
              error={errors.exportCode}
              hint="4 harf + 10 rakam (örn: ABCD1234567890)"
              maxLength={14}
            />
          </div>
        </div>

        {/* Firma ve Sorumlu */}
        <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-indigo-400" />
            Firma ve Sorumlu Bilgileri
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Select
                label="Firma"
                placeholder="Firma seçiniz..."
                options={companyOptions}
                value={formData.companyId}
                onChange={(value) => updateField('companyId', value)}
                error={errors.companyId}
                searchable
              />
              <a
                href="/companies/new"
                className="inline-flex items-center gap-1.5 mt-2 text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Yeni Firma Ekle
              </a>
            </div>

            <div>
              <Select
                label="Sorumlu Kişi"
                placeholder="Sorumlu seçiniz..."
                options={personOptions}
                value={formData.responsiblePersonId}
                onChange={(value) => updateField('responsiblePersonId', value)}
                error={errors.responsiblePersonId}
                searchable
              />
              <button
                type="button"
                onClick={() => setShowPersonModal(true)}
                className="inline-flex items-center gap-1.5 mt-2 text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Yeni Sorumlu Ekle
              </button>
            </div>
          </div>

          {/* Firma Detayları - Firma seçildikten sonra görünür */}
          {selectedCompany && (
            <div className="mt-6 p-4 bg-slate-800/30 border border-slate-700/30 rounded-xl animate-fade-in">
              <div className="flex items-center gap-2 mb-4">
                <Tag className="w-4 h-4 text-indigo-400" />
                <h4 className="text-sm font-medium text-white">Firma Detayları</h4>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <span className="text-xs text-slate-500">Proforma ID</span>
                  <p className="text-sm text-white font-mono mt-0.5">{selectedCompany.proformaId}</p>
                </div>
                <div>
                  <span className="text-xs text-slate-500">Cari Set</span>
                  <p className="text-sm text-white font-mono mt-0.5">{selectedCompany.cariSet}</p>
                </div>
              </div>

              {selectedCompany.products.length > 0 && (
                <div>
                  <span className="text-xs text-slate-500 block mb-2">İlgili Ürünler</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCompany.products.map((product) => (
                      <Badge key={product} variant="default">
                        {product}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Etiket Rengi - Firma seçildikten sonra */}
              <div className="mt-4 pt-4 border-t border-slate-700/30">
                <ColorPicker
                  label="Etiket Rengi (Opsiyonel)"
                  value={formData.labelColor}
                  onChange={(color) => updateField('labelColor', color)}
                />
              </div>
            </div>
          )}
        </div>

        {/* İş Emri Detayları */}
        <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-400" />
            İş Emri Detayları
          </h3>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="İş Emri Adı"
                placeholder="Örn: Tekstil İhracatı - Almanya"
                value={formData.name}
                onChange={(e) => updateField('name', e.target.value)}
                error={errors.name}
              />

              <Select
                label="Hedef Konum"
                placeholder="Konum seçiniz..."
                options={locationOptions}
                value={formData.targetLocation}
                onChange={(value) => updateField('targetLocation', value)}
                error={errors.targetLocation}
                searchable
              />
            </div>

            <Textarea
              label="Açıklama"
              placeholder="İş emri hakkında detaylı bilgi..."
              value={formData.description}
              onChange={(e) => updateField('description', e.target.value)}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <DatePicker
                label="Tarih"
                value={formData.date}
                onChange={(e) => updateField('date', e.target.value)}
                error={errors.date}
              />

              <DatePicker
                label="Deadline"
                includeTime
                value={formData.deadline}
                onChange={(e) => updateField('deadline', e.target.value)}
                error={errors.deadline}
              />
            </div>

            <div className="flex items-center">
              <Toggle
                checked={formData.isActive}
                onChange={(checked) => updateField('isActive', checked)}
                label="Aktif"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-4">
          <Button type="button" variant="outline">
            İptal
          </Button>
          <Button type="submit" isLoading={isLoading}>
            {initialData ? 'Güncelle' : 'Oluştur'}
          </Button>
        </div>
      </form>

      <ResponsiblePersonModal
        isOpen={showPersonModal}
        onClose={() => setShowPersonModal(false)}
        onSave={handleAddPerson}
      />
    </>
  );
}

