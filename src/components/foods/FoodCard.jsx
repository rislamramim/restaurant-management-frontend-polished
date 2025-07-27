import { Link } from 'react-router-dom';

const FoodCard = ({ food }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <img src={food.image} alt={food.name} className="w-full h-40 object-cover rounded-md" />
      <h3 className="text-xl font-semibold mt-2">{food.name}</h3>
      <p className="text-gray-600">{food.description}</p>
      <div className="flex justify-between items-center mt-2">
        <span className="text-xl font-bold">${food.price}</span>
        <Link to={`/food/${food._id}`} className="text-blue-600 hover:underline">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default FoodCard;
