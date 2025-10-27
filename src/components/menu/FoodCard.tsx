import React from 'react';

interface FoodCardProps {
    imageUrl: string;
    name: string;
    price: number;
    stock: number;
    onAddToCart: () => void;
}

const FoodCard: React.FC<FoodCardProps> = ({ imageUrl, name, price, stock, onAddToCart }) => {
    return (
        <div className="bg-gray-800 rounded-lg shadow-lg p-4 flex flex-col items-center">
            <img src={imageUrl} alt={name} className="w-full h-32 object-cover rounded-md mb-2" />
            <h3 className="text-lg font-semibold text-white">{name}</h3>
            <p className="text-blue-400">${price.toFixed(2)}</p>
            <p className={`text-sm ${stock > 0 ? 'text-green-400' : 'text-red-400'}`}>
                {stock > 0 ? `${stock} in stock` : 'Out of stock'}
            </p>
            <button 
                onClick={onAddToCart} 
                disabled={stock === 0} 
                className={`mt-2 px-4 py-2 rounded bg-blue-600 text-white ${stock === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700'}`}
            >
                Add to Cart
            </button>
        </div>
    );
};

export { FoodCard };
export default FoodCard;