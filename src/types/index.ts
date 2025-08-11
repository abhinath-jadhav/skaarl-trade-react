// Auth Types
export interface LoginCredentials {
    username: string;
    password: string;
}

export interface AuthResponse {
    success: boolean;
    message?: string;
    data?: {
        token: string;
        user?: User;
    };
}

export interface User {
    id: string;
    username: string;
    email?: string;
    name?: string;
}

// API Response Types
export interface ApiResponse<T = any> {
    success: boolean;
    message?: string;
    data?: T;
}

// Stock Types
export interface Stock {
    symbol: string;
    name: string;
    price?: number;
    change?: number;
    changePercent?: number;
}

export interface CandleData {
    time: number;
    open: number;
    high: number;
    low: number;
    close: number;
    volume?: number;
}

// Order Types
export interface Order {
    id: string;
    symbol: string;
    quantity: number;
    price: number;
    type: 'BUY' | 'SELL';
    status: 'PENDING' | 'COMPLETED' | 'CANCELLED';
    timestamp: string;
}

// Component Props Types
export interface LoginProps {
    setPage: (page: string) => void;
}

export interface ChartProps {
    symbol?: string;
    data?: CandleData[];
}

// Redux State Types
export interface RootState {
    auth: AuthState;
    stock: StockState;
    currentPrice: CurrentPriceState;
    safeOrder: SafeOrderState;
    theme: ThemeState;
}

export interface AuthState {
    isAuthenticated: boolean;
    user: User | null;
    token: string | null;
    loading: boolean;
    error: string | null;
}

export interface StockState {
    stocks: Stock[];
    watchlist: Stock[];
    loading: boolean;
    error: string | null;
}

export interface CurrentPriceState {
    prices: Record<string, string>;
    loading: boolean;
    error: string | null;
}

export interface SafeOrderState {
    orders: Order[];
    loading: boolean;
    error: string | null;
}

export interface ThemeState {
    isDark: boolean;
} 