import { create } from 'zustand';
import { User, Outlet, Route, Visit, Product } from './types';

interface AppState {
    currentUser: User | null;
    users: User[];
    outlets: Outlet[];
    routes: Route[];
    visits: Visit[];
    products: Product[];

    // Actions
    login: (role: User['role']) => void;
    logout: () => void;
    startRoute: (routeId: string) => void;
    checkIn: (routeId: string, outletId: string, location: { lat: number, lng: number }) => void;
    completeVisit: (visitId: string, data: Partial<Visit>) => void;
}

// Mock Data
const MOCK_USERS: User[] = [
    { id: 'u1', name: 'John Merch', email: 'john@example.com', role: 'merchandiser' },
    { id: 'u2', name: 'Admin User', email: 'admin@example.com', role: 'admin' },
];

const MOCK_OUTLETS: Outlet[] = [
    { id: 'o1', name: 'Super Mart Colpetty', address: '123 Galle Rd', location: { lat: 6.90, lng: 79.85 }, category: 'A', priority: 'high' },
    { id: 'o2', name: 'Fresh Grocers', address: '45 Union Place', location: { lat: 6.92, lng: 79.86 }, category: 'B', priority: 'medium' },
];

export const useStore = create<AppState>((set, get) => ({
    currentUser: null,
    users: MOCK_USERS,
    outlets: MOCK_OUTLETS,
    routes: [
        {
            id: 'r1',
            name: 'Colombo Central',
            merchandiserId: 'u1',
            date: new Date().toISOString().split('T')[0],
            status: 'pending',
            stops: [
                { id: 's1', outletId: 'o1', order: 1, status: 'pending' },
                { id: 's2', outletId: 'o2', order: 2, status: 'pending' },
            ]
        }
    ],
    visits: [],
    products: [
        { id: 'p1', name: 'Biscuits 100g', brand: 'Munchee', sku: 'BIS-001' },
        { id: 'p2', name: 'Soda 500ml', brand: 'Elephant', sku: 'BVG-002' },
    ],

    login: (role) => {
        const user = get().users.find(u => u.role === role);
        set({ currentUser: user || null });
    },

    logout: () => set({ currentUser: null }),

    startRoute: (routeId) => {
        set(state => ({
            routes: state.routes.map(r => r.id === routeId ? { ...r, status: 'active' } : r)
        }));
    },

    checkIn: (routeId, outletId, location) => {
        const checkInTime = Date.now(); // Fixed timestamp
        const newVisit: Visit = {
            id: Math.random().toString(36).substr(2, 9),
            routeId,
            outletId,
            merchandiserId: get().currentUser?.id || '',
            checkInTime,
            locationCheckIn: { ...location, timestamp: checkInTime },
        };
        set(state => ({
            visits: [...state.visits, newVisit],
            routes: state.routes.map(r => r.id === routeId ? {
                ...r,
                stops: r.stops.map(s => s.outletId === outletId ? { ...s, status: 'in-progress' } : s)
            } : r)
        }));
    },

    completeVisit: (visitId, data) => {
        set(state => ({
            visits: state.visits.map(v => v.id === visitId ? { ...v, ...data, checkOutTime: Date.now() } : v),
            // Update route stop status needs to be handled carefully, assumed done for now
        }));
    }
}));
