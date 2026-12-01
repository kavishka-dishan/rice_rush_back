import { useEffect, useState } from "react";
import { FiSearch, FiShoppingCart, FiStar } from "react-icons/fi";

import "../styles/Menu.css";

// CartContext
import { useCart } from "../context/CartContext";

// Foods
import { getFoods } from "../services/foodService";

function Menu() {

  //Backend URL - change this to your deployed backend URL
  const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
  const { cartItems, setCartItems } = useCart();

  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Get Foods API Call
  useEffect(() => {
    const loadFoods = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getFoods();

        // Show only available foods
        const availableFoods = data.filter((food) => food.available);

        setFoods(availableFoods);
      } catch (error) {
        console.error("Load foods error:", error);

        setError("Failed to load menu.");
      } finally {
        setLoading(false);
      }
    };

    loadFoods();
  }, []);

  // Categories
  const categories = [
    "All",
    "Chicken",
    "Seafood",
    "Egg",
    "Vegetable",
    "Special",
  ];

  // Filtering foods
  const filteredFoods = foods.filter((food) => {
    const matchesSearch = food.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || food.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Handle Add To Cart
  const handleAddToCart = (food) => {
    const existingItem = cartItems.find((item) => item.id === food._id);

    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === food._id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item,
        ),
      );
    } else {
      setCartItems([
        ...cartItems,
        {
          ...food,
          id: food._id,
          name: food.name,
          description: food.description,
          price: food.price,
          category: food.category,
          image: food.image,
          quantity: 1,
        },
      ]);
    }

    console.log("Cart updated");
  };

  return (
    <div className="menu-page">
      {/* Menu Hero */}
      <section className="menu-hero">
        <div className="menu-container">
          <span className="menu-tag">OUR DELICIOUS MENU</span>

          <h1>
            Find Your Favorite
            <span> Fried Rice</span>
          </h1>

          <p>
            Explore our delicious selection of freshly prepared fried rice.
            Choose your favorite and order in just a few clicks.
          </p>
        </div>
      </section>

      {/* Menu Content */}
      <section className="menu-content">
        <div className="menu-container">
          <div className="menu-toolbar">
            <div className="menu-search">
              <FiSearch />

              <input
                type="text"
                placeholder="Search your favorite food..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="menu-result-count">
              {filteredFoods.length} Items Found
            </div>
          </div>

          <div className="category-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  selectedCategory === category
                    ? "category-filter active"
                    : "category-filter"
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Loading / Error / Foods */}
          {loading ? (
            <div className="no-foods">
              <h3>Loading menu...</h3>
            </div>
          ) : error ? (
            <div className="no-foods">
              <div className="no-food-icon">⚠️</div>

              <h3>Unable to load menu</h3>

              <p>{error}</p>
            </div>
          ) : filteredFoods.length > 0 ? (
            <div className="menu-food-grid">
              {filteredFoods.map((food) => (
                <div className="menu-food-card" key={food._id}>
                  <div className="menu-food-image">
                    <img
                      src={`${BACKEND_URL}${food.image}`}
                      alt={food.name}
                    />

                    <span className="food-category-tag">{food.category}</span>

                    <div className="menu-food-rating">
                      <FiStar />
                      {food.rating || 5}
                    </div>
                  </div>

                  <div className="menu-food-content">
                    <h3>{food.name}</h3>

                    <p>{food.description}</p>

                    <div className="menu-food-footer">
                      <strong>Rs. {food.price.toLocaleString()}</strong>

                      <button
                        className="menu-add-btn"
                        onClick={() => handleAddToCart(food)}
                      >
                        <FiShoppingCart />
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-foods">
              <div className="no-food-icon">🍛</div>

              <h3>No food found</h3>

              <p>
                Try searching for something else or choose another category.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Menu;
