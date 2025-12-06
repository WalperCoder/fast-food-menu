import React from 'react';
import { OrderItem } from '../types';

interface OrderDetailsProps extends React.PropsWithChildren {
    orderItems: OrderItem[];
    totalPrice: number;
    onRemoveItem: (itemId: string) => void;
    onClearOrder: () => void;
}

const OrderDetails: React.FC<OrderDetailsProps> = ({orderItems, totalPrice, onRemoveItem, onClearOrder,}) => {
    return (
        <div className="order-details">
            <h2>📋 Order Details</h2>

            {orderItems.length === 0 ? (
                <div className="empty-order">
                    <div className="empty-icon">🛒</div>
                    <p className="empty-message">Order is empty!</p>
                    <p className="empty-submessage">Please add some items!</p>
                </div>
            ) : (
                <>
                    <div className="order-items">
                        {orderItems.map(item => (
                            <div key={item.id} className="order-item">
                                <div className="item-info">
                                    <span className="item-name">{item.name}</span>
                                    <span className="item-quantity">x{item.quantity}</span>
                                    <span className="item-price">{item.price * item.quantity} KGS</span>
                                </div>
                                <button
                                    className="remove-btn"
                                    onClick={() => onRemoveItem(item.id)}
                                    aria-label={`Remove ${item.name}`}
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="order-summary">
                        <div className="total-price">
                            <span>Total price:</span>
                            <span className="total-amount">{totalPrice} KGS</span>
                        </div>

                        <button
                            className="clear-order-btn"
                            onClick={onClearOrder}
                        >
                            Clear Order
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default OrderDetails;