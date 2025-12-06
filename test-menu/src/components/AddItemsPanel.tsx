import React from 'react';
import MenuItem from './MenuItem';
import { MenuItem as MenuItemType } from '../types';

interface AddItemsPanelProps extends React.PropsWithChildren {
    menuItems: MenuItemType[];
    onAddItem: (item: MenuItemType) => void;
}

const AddItemsPanel: React.FC<AddItemsPanelProps> = ({ menuItems, onAddItem }) => {
    return (
        <div className="add-items-panel">
            <h2>➕ Add Items</h2>
            <p className="panel-description">Click on any item to add it to your order</p>

            <div className="menu-grid">
                {menuItems.map(item => (
                    <MenuItem
                        key={item.id}
                        item={item}
                        onAddToOrder={onAddItem}
                    />
                ))}
            </div>
        </div>
    );
};

export default AddItemsPanel;