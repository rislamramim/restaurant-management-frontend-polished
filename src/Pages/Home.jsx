import { useState, useEffect } from 'react';
import axios from 'axios';
import TopFoods from '../components/home/TopFoods';
import ExtraSection1 from '../components/home/ExtraSection1';
import ExtraSection2 from '../components/home/ExtraSection2';
import Spinner from '../components/shared/Spinner';

const Home = () => {
  const [topFoods, setTopFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTopFoods = async () => {
      try {
        const response = await axios.get('/api/foods/top'); // Assume this endpoint fetches top foods
        setTopFoods(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching top foods", error);
        setLoading(false);
      }
    };

    fetchTopFoods();
  }, []);

  if (loading) {
    return <Spinner />;
  }

  return (
    <div className="home-page">
      {/* Banner Section */}
      <section className="banner bg-blue-600 text-white text-center py-16">
        <h1 className="text-4xl font-bold">Welcome to Our Restaurant</h1>
        <p className="mt-4">Explore our delicious food and make your orders online!</p>
        <button className="mt-6 px-6 py-3 bg-white text-blue-600 rounded-full">Explore All Foods</button>
      </section>

      {/* Top Foods Section */}
      <section className="top-foods py-16">
        <h2 className="text-3xl font-semibold text-center">Top Foods</h2>
        <TopFoods foods={topFoods} />
      </section>

      {/* Extra Sections */}
      <section className="extra-section-1 py-16">
        <ExtraSection1 />
      </section>

      <section className="extra-section-2 py-16">
        <ExtraSection2 />
      </section>
    </div>
  );
};

export default Home;
