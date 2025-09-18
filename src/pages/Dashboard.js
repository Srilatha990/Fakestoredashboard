import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "../components/Sidebar";
import CardItem from "../components/CardItem";
import AveragePriceChart from '../components/Charts/AveragePriceChart'
import ProductsChart from "../components/Charts/ProductsChart";
import CategoryChart from "../components/Charts/CategoryChart";
import AverageRatingChart from "../components/Charts/AverageRatingChart";
import OverallAverageChart from "../components/Charts/OverallAverageChart";
import axios from "axios";

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://fakestoreapi.com/products");
        setProducts(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <p>Loading...</p>;

  // KPI calculations
  const totalProducts = products.length;
  const categories = [...new Set(products.map((p) => p.category))];
  const totalCategories = categories.length;
  const averagePrice = (
    products.reduce((sum, p) => sum + p.price, 0) / totalProducts
  ).toFixed(2);
  const averageRating = (
    products.reduce((sum, p) => sum + p.rating.rate, 0) / totalProducts
  ).toFixed(2);

  // Prepare chart data
  const productsPerCategory = categories.map((cat) => ({
    category: cat,
    count: products.filter((p) => p.category === cat).length,
    avgPrice: (
      products
        .filter((p) => p.category === cat)
        .reduce((sum, p) => sum + p.price, 0) /
      products.filter((p) => p.category === cat).length
    ).toFixed(2),
    avgRating: (
      products
        .filter((p) => p.category === cat)
        .reduce((sum, p) => sum + p.rating.rate, 0) /
      products.filter((p) => p.category === cat).length
    ).toFixed(2),
  }));

  
  const getRandomChange = () => {
    const change = (Math.random() * 20 - 10).toFixed(1); 
    return change > 0 ? `↑ ${change}%` : `↓ ${Math.abs(change)}%`;
  };

  return (
    <div
      className="d-flex"
      style={{
        minHeight: "100vh",
        overflow: "hidden",
      }}
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div
        className="flex-grow-1 d-flex flex-column p-3"
        style={{
          overflowY: "auto",
          marginLeft: window.innerWidth >= 768 ? "240px" : "0", 
        }}
      >
        {/* Row 1: KPI Cards */}
        <div className="row g-3 mb-3">
          <div className="col-12 col-sm-6 col-lg-3">
            <CardItem
              title="Total Products"
              value={totalProducts}
              change={getRandomChange()}
            />
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <CardItem
              title="Total Categories"
              value={totalCategories}
              change={getRandomChange()}
            />
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <CardItem
              title="Average Price"
              value={`$${averagePrice}`}
              change={getRandomChange()}
            />
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <CardItem
              title="Average Rating"
              value={averageRating}
              change={getRandomChange()}
            />
          </div>
        </div>

        {/* Row 2: Charts */}
        <div className="row g-3 mb-3">
          <div className="col-12 col-lg-8">
            <AveragePriceChart data={productsPerCategory} />
          </div>
          <div className="col-12 col-lg-4">
            <ProductsChart data={productsPerCategory} />
          </div>
        </div>

        {/* Row 3: Charts */}
        <div className="row g-3">
          <div className="col-12 col-lg-4">
            <AverageRatingChart data={productsPerCategory} />
          </div>
          <div className="col-12 col-lg-4">
            <CategoryChart data={productsPerCategory} />
          </div>
          <div className="col-12 col-lg-4">
            <OverallAverageChart averageRating={averageRating} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
