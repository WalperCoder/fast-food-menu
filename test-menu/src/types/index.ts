export interface MenuItem {
    id: string;
    name: string;
    price: number;
    description?: string;
}

export interface OrderItem extends MenuItem {
    quantity: number;
}