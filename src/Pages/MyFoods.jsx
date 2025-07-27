import { useState, useEffect } from 'react';
import axios from 'axios';

const MyFoods = () => {
  const [myFoods, setMyFoods] = useState([]);

  useEffect(() => {
    const fetchMyFoods = async () => {
      try {
        const response = await axios.get('/api/foods/user'); // API to fetch foods added by logged-in user
        setMyFoods(response.data);
      } catch (error) {
        console.error("Error fetching my foods", error);
      }
    };

    fetchMyFoods();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/foods/${id}`);
      setMyFoods(myFoods.filter((food) => food._id !== id));
    } catch (error) {
      console.error("Error deleting food", error);
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold">My Food Items</h2>
      <div className="mt-4">
        {myFoods.length === 0 ? (
          <p>No food items found.</p>
        ) : (
          myFoods.map((food) => (
            <div key={food._id} className="flex justify-between items-center bg-gray-100 p-4 rounded-md mb-4">
              <div>
                <h3 className="text-xl font-semibold">{food.name}</h3>
                <p>{food.category}</p>
                <span className="text-gray-600">${food.price}</span>
              </div>
              <button
                onClick={() => handleDelete(food._id)}
                className="bg-red-600 text-white py-1 px-3 rounded-md"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyFoods;
