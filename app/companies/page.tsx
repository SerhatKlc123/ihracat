'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MainLayout } from '@/components/layout';
import { Button, Badge, Input, EmptyCompanies } from '@/components/ui';
import { dummyCompanies } from '@/lib/dummy-data';
import { formatDate } from '@/lib/utils';
import {
  Plus,
  Search,
  Building2,
  Eye,
  Pencil,
  Trash2,
  Package,
  Hash,
  FileText,
  LayoutGrid,
  List,
} from 'lucide-react';

export default function CompaniesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const filteredCompanies = dummyCompanies.filter(
    (company) =>
      company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.cariSet.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.vergiLevhasiNo.includes(searchQuery)
  );

  return (
    <MainLayout title="Firmalar">
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">Firmalar</h2>
            <p className="text-slate-400 mt-1">Tüm firmaları görüntüleyin ve yönetin</p>
          </div>
          <Link href="/companies/new">
            <Button>
              <Plus className="w-4 h-4" />
              Yeni Firma
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Firma adı, cari set veya vergi no ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leftIcon={<Search className="w-4 h-4" />}
              />
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <LayoutGrid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'table' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('table')}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Content */}
        {filteredCompanies.length === 0 ? (
          <EmptyCompanies />
        ) : viewMode === 'grid' ? (
          /* Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCompanies.map((company) => (
              <div
                key={company.id}
                className="group bg-slate-900/50 border border-slate-800/50 rounded-2xl p-6 hover:border-slate-700/50 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-white mb-1">{company.name}</h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <Hash className="w-4 h-4" />
                    <span>Cari: {company.cariSet}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <FileText className="w-4 h-4" />
                    <span>VN: {company.vergiLevhasiNo}</span>
                  </div>
                </div>

                {company.products.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {company.products.slice(0, 3).map((product) => (
                      <Badge key={product} variant="default">
                        {product}
                      </Badge>
                    ))}
                    {company.products.length > 3 && (
                      <Badge variant="default">+{company.products.length - 3}</Badge>
                    )}
                  </div>
                )}

                <div className="text-xs text-slate-500 pt-4 border-t border-slate-800/50">
                  Eklenme: {formatDate(company.createdAt)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Table View */
          <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-800/30 border-b border-slate-800/50">
                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                      Firma
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                      Cari Set
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                      Vergi No
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                      Proforma ID
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                      Ürünler
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">
                      Aksiyonlar
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {filteredCompanies.map((company) => (
                    <tr key={company.id} className="hover:bg-slate-800/30 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                            <Building2 className="w-5 h-5 text-white" />
                          </div>
                          <span className="font-medium text-white">{company.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-300">{company.cariSet}</td>
                      <td className="px-6 py-4 text-sm text-slate-300 font-mono">{company.vergiLevhasiNo}</td>
                      <td className="px-6 py-4 text-sm text-slate-300">{company.proformaId}</td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1">
                          {company.products.slice(0, 2).map((product) => (
                            <Badge key={product} variant="default">
                              {product}
                            </Badge>
                          ))}
                          {company.products.length > 2 && (
                            <Badge variant="default">+{company.products.length - 2}</Badge>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors">
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

