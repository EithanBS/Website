import React from "react";

type Props = {
  item: any;
  onAdd?: () => void;
};

const FoodCard: React.FC<Props> = ({ item, onAdd }) => {
  return (
    <div className="bg-white/5 rounded-lg p-4 shadow-md">
      <img
        src={item?.image_url || "/placeholder.png"}
        alt={item?.name}
        className="w-full h-40 object-cover rounded"
      />
      <h3 className="mt-2 text-lg font-semibold">{item?.name}</h3>
      <p className="text-sm text-gray-300">Rp {item?.price}</p>
      <p className="text-xs text-gray-400">Stock: {item?.stock ?? 0}</p>
      <button
        disabled={(item?.stock ?? 0) <= 0}
        onClick={onAdd}
        className="mt-2 w-full bg-blue-500 text-white py-2 rounded disabled:opacity-50"
      >
        Add to Cart
      </button>
    </div>
  );
};

export { FoodCard };
export default FoodCard;