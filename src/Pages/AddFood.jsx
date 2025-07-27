import { useState } from 'react';
import axios from 'axios';

const AddFood = () => {
  const [foodData, setFoodData] = useState({
    name: '',
    image: '',
    category: '',
    quantity: '',
    price: '',
    description: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFoodData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/foods', foodData); // API call to add food
      alert('Food added successfully!');
    } catch (error) {
      console.error('Error adding food', error);
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold">Add Food Item</h2>
      <form onSubmit={handleSubmit} className="mt-4">
        <input
          type="text"
          name="name"
          value={foodData.name}
          onChange={handleChange}
          placeholder="Food Name"
          className="border border-gray-300 p-2 w-full rounded-md mb-2"
        />
        <input
          type="text"
          name="image"
          value={foodData.image}
          onChange={handleChange}
          placeholder="Image URL"
          className="border border-gray-300 p-2 w-full rounded-md mb-2"
        />
        <input
          type="text"
          name="category"
          value={foodData.category}
          onChange={handleChange}
          placeholder="Category"
          className="border border-gray-300 p-2 w-full rounded-md mb-2"
        />
        <input
          type="number"
          name="quantity"
          value={foodData.quantity}
          onChange={handleChange}
          placeholder="Quantity"
          className="border border-gray-300 p-2 w-full rounded-md mb-2"
        />
        <input
          type="number"
          name="price"
          value={foodData.price}
          onChange={handleChange}
          placeholder="Price"
          className="border border-gray-300 p-2 w-full rounded-md mb-2"
        />
        <textarea
          name="description"
          value={foodData.description}
          onChange={handleChange}
          placeholder="Description"
          className="border border-gray-300 p-2 w-full rounded-md mb-4"
        ></textarea>
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 px-4 rounded-md"
        >
          Add Food
        </button>
      </form>
    </div>
  );
};

export default AddFood;
