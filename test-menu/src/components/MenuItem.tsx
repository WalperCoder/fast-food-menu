import React from 'react';
import { MenuItem as MenuItemType } from '../types';

interface MenuItemProps extends React.PropsWithChildren {
    item: MenuItemType;
    onAddToOrder: (item: MenuItemType) => void;
}

const MenuItem: React.FC<MenuItemProps> = ({ item, onAddToOrder }) => {
    const getItemIcon = (itemName: string): string => {
        const icons: Record<string, string> = {
            'Hamburger': '🍔',
            'Cheeseburger': '🍔🧀',
            'Pizza': '🍕',
            'Fries': '🍟',
            'Coffee': '☕',
            'Tea': '🍵',
            'Cola': '🥤',
            'Salad': '🥗',
        };
        return icons[itemName] || '🍽️';
    };

    return (
        <div className="menu-item">
            <div className="item-icon">{getItemIcon(item.name)}</div>

            <div className="item-content">
                <h3 className="item-name">{item.name}</h3>
                <p className="item-description">{item.description}</p>
                <div className="item-price">{item.price} KGS</div>
            </div>

            <button
                className="add-btn"
                onClick={() => onAddToOrder(item)}
                aria-label={`Add ${item.name} to order`}
            >
                Add to Order
            </button>
        </div>
    );
};

export default MenuItem;