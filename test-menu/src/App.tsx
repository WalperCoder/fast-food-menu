import React, { useState } from 'react';
import OrderDetails from './components/OrderDetails';
import AddItemsPanel from './components/AddItemsPanel';
import { MenuItem, OrderItem } from './types';
import './App.css';

const App: React.FC = () => {
    const [orderItems, setOrderItems] = useState<OrderItem[]>([]);

    const menuItems: MenuItem[] = [
        { id: '1', name: 'Hamburger', price: 80, description: 'Сочная говяжья котлета с овощами' },
        { id: '2', name: 'Coffee', price: 70, description: 'Свежесваренный кофе' },
        { id: '3', name: 'Cheeseburger', price: 90, description: 'Гамбургер с сыром' },
        { id: '4', name: 'Tea', price: 50, description: 'Ароматный чай' },
        { id: '5', name: 'Fries', price: 45, description: 'Хрустящая картошка фри' },
        { id: '6', name: 'Cola', price: 40, description: 'Освежающая кола' },
        { id: '7', name: 'Pizza', price: 120, description: 'Итальянская пицца' },
        { id: '8', name: 'Salad', price: 65, description: 'Свежий овощной салат' },
    ];

    const addItemToOrder = (item: MenuItem): void => {
        setOrderItems(prevItems => {
            const existingItem = prevItems.find(orderItem => orderItem.id === item.id);

            if (existingItem) {
                return prevItems.map(orderItem =>
                    orderItem.id === item.id
                        ? { ...orderItem, quantity: orderItem.quantity + 1 }
                        : orderItem
                );
            } else {
                return [...prevItems, { ...item, quantity: 1 }];
            }
        });
    };

    const removeItemFromOrder = (itemId: string): void => {
        setOrderItems(prevItems =>
            prevItems.reduce((acc, item) => {
                if (item.id === itemId) {
                    if (item.quantity > 1) {
                        acc.push({ ...item, quantity: item.quantity - 1 });
                    }
                } else {
                    acc.push(item);
                }
                return acc;
            }, [] as OrderItem[])
        );
    };

    const calculateTotal = (): number => {
        return orderItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const clearOrder = (): void => {
        setOrderItems([]);
    };

    return (
        <div className="app">
            <header className="app-header">
                <h1>🍔 Fast-Food Kiosk 🍟</h1>
                <p className="subtitle">Система заказов оператора</p>
            </header>

            <div className="container">
                <div className="order-section">
                    <OrderDetails
                        orderItems={orderItems}
                        totalPrice={calculateTotal()}
                        onRemoveItem={removeItemFromOrder}
                        onClearOrder={clearOrder}
                    />
                </div>

                <div className="menu-section">
                    <AddItemsPanel
                        menuItems={menuItems}
                        onAddItem={addItemToOrder}
                    />
                </div>
            </div>

            <footer className="app-footer">
                <p>Fast-Food Kiosk © 2024 | Total Orders: {orderItems.reduce((acc, item) => acc + item.quantity, 0)} items</p>
            </footer>
        </div>
    );

};

export default App;