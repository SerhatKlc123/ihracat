'use client';

import { useState } from 'react';
import { Modal, ModalFooter, Input, Button } from '@/components/ui';
import { User, Phone, Mail } from 'lucide-react';
import { ResponsiblePerson } from '@/types';
import { generateId } from '@/lib/utils';

export interface ResponsiblePersonModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (person: ResponsiblePerson) => void;
  initialData?: ResponsiblePerson;
}

export function ResponsiblePersonModal({
  isOpen,
  onClose,
  onSave,
  initialData,
}: ResponsiblePersonModalProps) {
  const [name, setName] = useState(initialData?.name || '');
  const [phone, setPhone] = useState(initialData?.phone || '');
  const [email, setEmail] = useState(initialData?.email || '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'İsim zorunludur';
    if (!phone.trim()) newErrors.phone = 'Telefon zorunludur';
    if (!email.trim()) newErrors.email = 'E-posta zorunludur';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Geçerli bir e-posta adresi girin';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;

    onSave({
      id: initialData?.id || generateId(),
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
    });

    handleClose();
  };

  const handleClose = () => {
    setName('');
    setPhone('');
    setEmail('');
    setErrors({});
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={initialData ? 'Sorumlu Kişi Düzenle' : 'Yeni Sorumlu Kişi'}
      description="İş emri için sorumlu kişi bilgilerini girin"
      size="md"
    >
      <div className="space-y-4">
        <Input
          label="İsim Soyisim"
          placeholder="Örn: Ahmet Yılmaz"
          value={name}
          onChange={(e) => setName(e.target.value)}
          leftIcon={<User className="w-4 h-4" />}
          error={errors.name}
        />

        <Input
          label="Telefon Numarası"
          placeholder="+90 5XX XXX XX XX"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          leftIcon={<Phone className="w-4 h-4" />}
          error={errors.phone}
        />

        <Input
          label="E-posta Adresi"
          type="email"
          placeholder="ornek@sirket.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          leftIcon={<Mail className="w-4 h-4" />}
          error={errors.email}
        />
      </div>

      <ModalFooter>
        <Button variant="outline" onClick={handleClose}>
          İptal
        </Button>
        <Button onClick={handleSave}>
          {initialData ? 'Güncelle' : 'Kaydet'}
        </Button>
      </ModalFooter>
    </Modal>
  );
}

