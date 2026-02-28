export type Role = 'admin' | 'manager' | 'merchandiser';

export interface User {
    id: string;
    name: string;
    email: string;
    role: Role;
    avatarUrl?: string;
}

export interface Location {
    lat: number;
    lng: number;
    timestamp: number;
}

export interface Outlet {
    id: string;
    name: string;
    address: string;
    location: { lat: number; lng: number };
    category: 'A' | 'B' | 'C';
    priority: 'high' | 'medium' | 'low';
    lastVisit?: string; // ISO date
}

export interface Product {
    id: string;
    name: string;
    brand: string;
    sku: string;
}

export interface Route {
    id: string;
    name: string;
    merchandiserId: string;
    date: string; // ISO date YYYY-MM-DD
    status: 'pending' | 'active' | 'completed';
    stops: RouteStop[];
}

export interface RouteStop {
    id: string;
    outletId: string;
    status: 'pending' | 'in-progress' | 'completed' | 'skipped';
    visitId?: string;
    order: number;
}

export interface Visit {
    id: string;
    routeId: string;
    outletId: string;
    merchandiserId: string;
    checkInTime: number;
    checkOutTime?: number;
    locationCheckIn?: Location;
    beforePhoto?: string; // URL
    afterPhoto?: string; // URL
    notes?: string;
    stock?: StockEntry[];
}

export interface StockEntry {
    productId: string;
    currentStock: number;
    soldQuantity: number;
    expiryDate?: string;
    isPromotional: boolean;
}
