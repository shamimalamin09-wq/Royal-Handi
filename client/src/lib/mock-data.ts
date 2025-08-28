// Mock data utilities for the Royal Handi restaurant management system
// This file provides realistic mock data for demonstration purposes

export interface MockOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  tableNumber: number;
  items: string[];
  amount: number;
  status: 'Pending' | 'Preparing' | 'Ready' | 'Served';
  time: string;
}

export interface MockTable {
  id: string;
  number: number;
  capacity: number;
  location: string;
  status: 'Available' | 'Occupied' | 'Reserved';
  customer?: string;
  reservationTime?: string;
}

export interface MockInventoryItem {
  id: string;
  name: string;
  category: string;
  currentStock: number;
  unit: string;
  minStock: number;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  lastUpdated: string;
}

export interface MockStaffMember {
  id: string;
  employeeId: string;
  name: string;
  position: string;
  department: string;
  status: 'On Duty' | 'Off Duty';
  contact: string;
  pendingTasks: number;
}

export interface MockReservation {
  id: string;
  reservationId: string;
  customerName: string;
  tableNumber: number;
  guests: number;
  time: string;
  status: 'Confirmed' | 'Checked-in' | 'Cancelled';
}

export interface MockFeedback {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  time: string;
  orderId?: string;
}

// Analytics data for reports
export interface MockAnalytics {
  monthlyRevenue: number[];
  topItems: Array<{
    name: string;
    orders: number;
    revenue: number;
    rating: number;
    margin: number;
  }>;
  customerSatisfaction: number;
  salesByTime: Record<string, number>;
}

export const generateMockOrders = (): MockOrder[] => [
  {
    id: '1',
    orderNumber: '#1234',
    customerName: 'Smith Family',
    tableNumber: 5,
    items: ['Chicken Biryani', 'Butter Naan'],
    amount: 850,
    status: 'Pending',
    time: '5 mins ago'
  },
  {
    id: '2',
    orderNumber: '#1233',
    customerName: 'John Doe',
    tableNumber: 3,
    items: ['Mutton Curry', 'Basmati Rice', 'Dal Tadka', 'Roti'],
    amount: 1200,
    status: 'Preparing',
    time: '12 mins ago'
  },
  {
    id: '3',
    orderNumber: '#1232',
    customerName: 'Sarah Wilson',
    tableNumber: 8,
    items: ['Paneer Makhani', 'Garlic Naan', 'Lassi'],
    amount: 650,
    status: 'Ready',
    time: '18 mins ago'
  }
];

export const generateMockTables = (): MockTable[] => [
  {
    id: '1',
    number: 1,
    capacity: 4,
    location: 'Main Hall',
    status: 'Available'
  },
  {
    id: '2',
    number: 2,
    capacity: 6,
    location: 'Main Hall',
    status: 'Occupied',
    customer: 'Smith Family'
  },
  {
    id: '3',
    number: 3,
    capacity: 4,
    location: 'VIP Area',
    status: 'Reserved',
    customer: 'John Doe',
    reservationTime: '7:30 PM'
  },
  {
    id: '4',
    number: 4,
    capacity: 2,
    location: 'Outdoor',
    status: 'Available'
  }
];

export const generateMockInventory = (): MockInventoryItem[] => [
  {
    id: '1',
    name: 'Basmati Rice',
    category: 'Grains',
    currentStock: 5,
    unit: 'kg',
    minStock: 10,
    status: 'Low Stock',
    lastUpdated: '2 hours ago'
  },
  {
    id: '2',
    name: 'Chicken (Fresh)',
    category: 'Meat',
    currentStock: 15,
    unit: 'kg',
    minStock: 5,
    status: 'In Stock',
    lastUpdated: '1 hour ago'
  },
  {
    id: '3',
    name: 'Onions',
    category: 'Vegetables',
    currentStock: 0,
    unit: 'kg',
    minStock: 8,
    status: 'Out of Stock',
    lastUpdated: '30 mins ago'
  }
];

export const generateMockStaff = (): MockStaffMember[] => [
  {
    id: '1',
    employeeId: 'EMP001',
    name: 'Rahul Kumar',
    position: 'Head Chef',
    department: 'Kitchen',
    status: 'On Duty',
    contact: '+91 98765 43210',
    pendingTasks: 3
  },
  {
    id: '2',
    employeeId: 'EMP002',
    name: 'Priya Sharma',
    position: 'Waitress',
    department: 'Service',
    status: 'On Duty',
    contact: '+91 87654 32109',
    pendingTasks: 1
  }
];

export const generateMockReservations = (): MockReservation[] => [
  {
    id: '1',
    reservationId: '#R001',
    customerName: 'John Doe',
    tableNumber: 3,
    guests: 4,
    time: '7:30 PM',
    status: 'Confirmed'
  }
];

export const generateMockFeedback = (): MockFeedback[] => [
  {
    id: '1',
    customerName: 'Sarah Johnson',
    rating: 5,
    comment: 'Excellent food and service! The chicken biryani was absolutely delicious. Will definitely come back!',
    time: '2 hours ago',
    orderId: '#1234'
  },
  {
    id: '2',
    customerName: 'Michael Chen',
    rating: 4,
    comment: 'Good food but the wait time was a bit long. The staff was very friendly though.',
    time: '5 hours ago',
    orderId: '#1231'
  }
];

export const generateMockAnalytics = (): MockAnalytics => ({
  monthlyRevenue: [28000, 32000, 29000, 35000, 38000, 42000, 45000, 48000, 44000, 50000, 47000, 52000],
  topItems: [
    { name: 'Chicken Biryani', orders: 245, revenue: 61250, rating: 4.8, margin: 65 },
    { name: 'Mutton Curry', orders: 189, revenue: 56700, rating: 4.6, margin: 58 },
    { name: 'Butter Naan', orders: 234, revenue: 10530, rating: 4.7, margin: 72 },
    { name: 'Dal Tadka', orders: 156, revenue: 18720, rating: 4.5, margin: 68 }
  ],
  customerSatisfaction: 4.7,
  salesByTime: {
    'lunch': 75,
    'dinner': 80,
    'evening': 50
  }
});

// Utility functions for generating random data
export const generateRandomOrderNumber = (): string => {
  return `#${Math.floor(1000 + Math.random() * 9000)}`;
};

export const generateRandomEmployeeId = (): string => {
  return `EMP${String(Math.floor(100 + Math.random() * 900)).padStart(3, '0')}`;
};

export const generateRandomReservationId = (): string => {
  return `R${String(Math.floor(100 + Math.random() * 900)).padStart(3, '0')}`;
};

// Date formatters for consistent display
export const formatTimeAgo = (date: Date): string => {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 60) return `${diffMins} mins ago`;
  if (diffHours < 24) return `${diffHours} hours ago`;
  return `${diffDays} days ago`;
};

export const formatCurrency = (amount: number): string => {
  return `₹${amount.toLocaleString()}`;
};

export const formatPercentage = (value: number, total: number): string => {
  return `${Math.round((value / total) * 100)}%`;
};
