'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MainLayout } from '@/components/layout';
import { CompanyForm, CompanyFormData } from '@/components/companies';
import { Toast, ToastContainer } from '@/components/ui';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewCompanyPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (_data: CompanyFormData) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setShowSuccess(true);

    // Redirect after showing success
    setTimeout(() => {
      router.push('/companies');
    }, 2000);
  };

  return (
    <MainLayout title="Yeni Firma" showSearch={false}>
      <div className="max-w-4xl mx-auto animate-fade-in">
        {/* Back Button */}
        <Link
          href="/companies"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Firmalara Dön
        </Link>

        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white">Yeni Firma Ekle</h2>
          <p className="text-slate-400 mt-1">Firma bilgilerini doldurun</p>
        </div>

        {/* Form */}
        <CompanyForm onSubmit={handleSubmit} isLoading={isLoading} />

        {/* Success Toast */}
        {showSuccess && (
          <ToastContainer>
            <Toast
              type="success"
              title="Firma eklendi!"
              message="Yönlendiriliyorsunuz..."
            />
          </ToastContainer>
        )}
      </div>
    </MainLayout>
  );
}

