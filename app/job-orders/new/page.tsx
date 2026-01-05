'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MainLayout } from '@/components/layout';
import { JobOrderForm, JobOrderFormData } from '@/components/job-orders';
import { Toast, ToastContainer } from '@/components/ui';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewJobOrderPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (data: JobOrderFormData) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setShowSuccess(true);

    // Redirect after showing success
    setTimeout(() => {
      router.push('/job-orders');
    }, 2000);
  };

  return (
    <MainLayout title="Yeni İş Emri" showSearch={false}>
      <div className="max-w-4xl mx-auto animate-fade-in">
        {/* Back Button */}
        <Link
          href="/job-orders"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          İş Emirlerine Dön
        </Link>

        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white">Yeni İş Emri Oluştur</h2>
          <p className="text-slate-400 mt-1">İhracat iş emri bilgilerini doldurun</p>
        </div>

        {/* Form */}
        <JobOrderForm onSubmit={handleSubmit} isLoading={isLoading} />

        {/* Success Toast */}
        {showSuccess && (
          <ToastContainer>
            <Toast
              type="success"
              title="İş emri oluşturuldu!"
              message="Yönlendiriliyorsunuz..."
            />
          </ToastContainer>
        )}
      </div>
    </MainLayout>
  );
}

