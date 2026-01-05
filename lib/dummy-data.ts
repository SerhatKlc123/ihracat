import { Company, JobOrder, ResponsiblePerson, DashboardStats, ExportTypeOption } from '@/types';

export const dummyCompanies: Company[] = [
  {
    id: '1',
    name: 'ABC Tekstil A.Ş.',
    cariSet: 'CS-001',
    vergiLevhasiNo: '1234567890',
    proformaId: 'PRF-2024-001',
    products: ['Pamuklu Kumaş', 'Polyester', 'Karışık Kumaş'],
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Global Export Ltd.',
    cariSet: 'CS-002',
    vergiLevhasiNo: '0987654321',
    proformaId: 'PRF-2024-002',
    products: ['Elektronik', 'Makine Parçası'],
    createdAt: '2024-02-20',
  },
  {
    id: '3',
    name: 'Marmara Gıda San.',
    cariSet: 'CS-003',
    vergiLevhasiNo: '5678901234',
    proformaId: 'PRF-2024-003',
    products: ['Zeytinyağı', 'Konserve', 'Bakliyat'],
    createdAt: '2024-03-10',
  },
  {
    id: '4',
    name: 'Ege Mobilya A.Ş.',
    cariSet: 'CS-004',
    vergiLevhasiNo: '4321098765',
    proformaId: 'PRF-2024-004',
    products: ['Ahşap Mobilya', 'Metal Aksesuar'],
    createdAt: '2024-04-05',
  },
  {
    id: '5',
    name: 'Anadolu Otomotiv',
    cariSet: 'CS-005',
    vergiLevhasiNo: '6789012345',
    proformaId: 'PRF-2024-005',
    products: ['Yedek Parça', 'Motor Aksamı', 'Lastik'],
    createdAt: '2024-05-12',
  },
];

export const dummyResponsiblePersons: ResponsiblePerson[] = [
  { id: '1', name: 'Ahmet Yılmaz', phone: '+90 532 123 4567', email: 'ahmet@example.com' },
  { id: '2', name: 'Fatma Demir', phone: '+90 533 234 5678', email: 'fatma@example.com' },
  { id: '3', name: 'Mehmet Kaya', phone: '+90 534 345 6789', email: 'mehmet@example.com' },
  { id: '4', name: 'Ayşe Öztürk', phone: '+90 535 456 7890', email: 'ayse@example.com' },
  { id: '5', name: 'Can Arslan', phone: '+90 536 567 8901', email: 'can@example.com' },
];

export const dummyJobOrders: JobOrder[] = [
  {
    id: '1',
    exportType: 'A → B',
    exportCode: 'TEKS1234567890',
    companyId: '1',
    companyName: 'ABC Tekstil A.Ş.',
    labelColor: '#3B82F6',
    name: 'Tekstil İhracatı - Almanya',
    description: 'Almanya\'ya pamuklu kumaş ihracatı',
    targetLocation: 'Hamburg, Almanya',
    date: '2024-06-15',
    deadline: '2024-07-01T18:00',
    isActive: true,
    responsiblePerson: dummyResponsiblePersons[0],
    createdAt: '2024-06-10',
    status: 'active',
  },
  {
    id: '2',
    exportType: 'B → C',
    exportCode: 'ELKT2345678901',
    companyId: '2',
    companyName: 'Global Export Ltd.',
    labelColor: '#10B981',
    name: 'Elektronik İhracatı - İngiltere',
    description: 'Londra\'ya elektronik ürün ihracatı',
    targetLocation: 'Londra, İngiltere',
    date: '2024-06-20',
    deadline: '2024-07-05T12:00',
    isActive: true,
    responsiblePerson: dummyResponsiblePersons[1],
    createdAt: '2024-06-12',
    status: 'active',
  },
  {
    id: '3',
    exportType: 'A → C',
    exportCode: 'GIDA3456789012',
    companyId: '3',
    companyName: 'Marmara Gıda San.',
    labelColor: '#F59E0B',
    name: 'Gıda İhracatı - Fransa',
    description: 'Paris\'e zeytinyağı ihracatı',
    targetLocation: 'Paris, Fransa',
    date: '2024-06-25',
    deadline: '2024-07-10T09:00',
    isActive: false,
    responsiblePerson: dummyResponsiblePersons[2],
    createdAt: '2024-06-14',
    status: 'pending',
  },
  {
    id: '4',
    exportType: 'A → B',
    exportCode: 'MOBL4567890123',
    companyId: '4',
    companyName: 'Ege Mobilya A.Ş.',
    labelColor: '#EF4444',
    name: 'Mobilya İhracatı - Hollanda',
    description: 'Amsterdam\'a ahşap mobilya ihracatı',
    targetLocation: 'Amsterdam, Hollanda',
    date: '2024-06-28',
    deadline: '2024-07-15T15:00',
    isActive: true,
    responsiblePerson: dummyResponsiblePersons[3],
    createdAt: '2024-06-16',
    status: 'active',
  },
  {
    id: '5',
    exportType: 'B → C',
    exportCode: 'OTMV5678901234',
    companyId: '5',
    companyName: 'Anadolu Otomotiv',
    labelColor: '#8B5CF6',
    name: 'Otomotiv İhracatı - İtalya',
    description: 'Milano\'ya yedek parça ihracatı',
    targetLocation: 'Milano, İtalya',
    date: '2024-07-01',
    deadline: '2024-07-20T10:00',
    isActive: true,
    responsiblePerson: dummyResponsiblePersons[4],
    createdAt: '2024-06-18',
    status: 'pending',
  },
  {
    id: '6',
    exportType: 'A → C',
    exportCode: 'TKST6789012345',
    companyId: '1',
    companyName: 'ABC Tekstil A.Ş.',
    labelColor: '#EC4899',
    name: 'Tekstil İhracatı - İspanya',
    description: 'Barcelona\'ya polyester ihracatı',
    targetLocation: 'Barcelona, İspanya',
    date: '2024-07-05',
    deadline: '2024-07-25T14:00',
    isActive: false,
    responsiblePerson: dummyResponsiblePersons[0],
    createdAt: '2024-06-20',
    status: 'completed',
  },
];

export const dashboardStats: DashboardStats = {
  totalJobOrders: 156,
  activeJobs: 42,
  upcomingDeadlines: 8,
};

export const exportTypeOptions: ExportTypeOption[] = [
  { value: 'A → B', label: 'A → B (Standart İhracat)' },
  { value: 'B → C', label: 'B → C (Transit İhracat)' },
  { value: 'A → C', label: 'A → C (Direkt İhracat)' },
  { value: 'C → A', label: 'C → A (Ters İhracat)' },
];

export const labelColors: string[] = [
  '#3B82F6', // Blue
  '#10B981', // Green
  '#F59E0B', // Amber
  '#EF4444', // Red
  '#8B5CF6', // Purple
  '#EC4899', // Pink
  '#06B6D4', // Cyan
  '#84CC16', // Lime
  '#F97316', // Orange
  '#6366F1', // Indigo
];

export const targetLocations: string[] = [
  'Hamburg, Almanya',
  'Londra, İngiltere',
  'Paris, Fransa',
  'Amsterdam, Hollanda',
  'Milano, İtalya',
  'Barcelona, İspanya',
  'Berlin, Almanya',
  'Brüksel, Belçika',
  'Viyana, Avusturya',
  'Prag, Çekya',
];

export const currentUser = {
  id: '1',
  name: 'Admin Kullanıcı',
  email: 'admin@exportjob.com',
  role: 'admin' as const,
  avatar: undefined,
};

