import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const FoodPurchase = () => {
  const { id } = useParams(); // Get food ID from URL
  const [food, setFood] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    // Fetch food details by ID
    const fetchFood = async () => {
      try {
        const response = await axios.get(`/api/foods/${id}`);
        setFood(response.data);
      } catch (error) {
        console.error("Error fetching food details", error);
      }
    };

    fetchFood();
  }, [id]);

  if (!food) return <div>Loading...</div>;

  const handlePurchase = () => {
    // Purchase logic here (Send data to server)
    alert(`Purchased ${quantity} of ${food.name}`);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <img src={food.image} alt={food.name} className="w-full h-60 object-cover rounded-md" />
      <h2 className="text-3xl font-semibold mt-4">{food.name}</h2>
      <p className="text-gray-700 mt-2">{food.description}</p>
      <span className="text-xl font-bold mt-4">${food.price}</span>

      <div className="mt-6">
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(Math.min(e.target.value, food.quantity))}
          min="1"
          max={food.quantity}
          className="border border-gray-300 rounded-md p-2 w-24"
        />
        <button
          onClick={handlePurchase}
          disabled={food.quantity === 0}
          className="ml-4 bg-blue-600 text-white py-2 px-4 rounded-md"
        >
          {food.quantity === 0 ? 'Out of Stock' : 'Purchase'}
        </button>
      </div>
    </div>
  );
};

export default FoodPurchase;
