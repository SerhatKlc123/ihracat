// Export Job Management Types

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: 'admin' | 'user' | 'manager';
}

export interface Company {
  id: string;
  name: string;
  cariSet: string;
  vergiLevhasiNo: string;
  proformaId: string;
  products: string[];
  createdAt: string;
}

export interface ResponsiblePerson {
  id: string;
  name: string;
  phone: string;
  email: string;
}

export interface JobOrder {
  id: string;
  exportType: string;
  exportCode: string;
  companyId: string;
  companyName: string;
  labelColor: string;
  name: string;
  description: string;
  targetLocation: string;
  date: string;
  deadline: string;
  isActive: boolean;
  responsiblePerson: ResponsiblePerson;
  createdAt: string;
  status: 'pending' | 'active' | 'completed' | 'cancelled';
}

export interface DashboardStats {
  totalJobOrders: number;
  activeJobs: number;
  upcomingDeadlines: number;
}

export type MenuItem = {
  id: string;
  label: string;
  icon: React.ReactNode;
  href: string;
};

export type ExportTypeOption = {
  value: string;
  label: string;
};

