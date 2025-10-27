import React from 'react';
import FoodCard from './FoodCard';

interface MenuGridProps {
  items: {
    id: number;
    name: string;
    price: number;
    stock: number;
    image_url: string;
  }[];
}

const MenuGrid: React.FC<MenuGridProps> = ({ items }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {items.map(item => (
        <FoodCard key={item.id} item={item} />
      ))}
    </div>
  );
};

export default MenuGrid;