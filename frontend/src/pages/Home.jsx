import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiClock,
  FiStar,
  FiTruck,
  FiShoppingCart,
} from "react-icons/fi";

import "../styles/Home.css";

function Home() {

  const categories = [
    {
      name: "Chicken",
      image:
        "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=500&q=80",
    },
    {
      name: "Seafood",
      image:
        "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?auto=format&fit=crop&w=500&q=80",
    },
    {
      name: "Egg",
      image:
        "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=500&q=80",
    },
    {
      name: "Vegetable",
      image:
        "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=500&q=80",
    },
  ];

  const popularFoods = [
    {
      name: "Classic Chicken Fried Rice",
      description:
        "Tender chicken, vegetables, egg and perfectly seasoned rice.",
      price: 1250,
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Seafood Special Fried Rice",
      description: "Fresh prawns, seafood, vegetables and delicious spices.",
      price: 1650,
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Spicy Chicken Fried Rice",
      description:
        "A hot and spicy fried rice packed with bold Sri Lankan flavor.",
      price: 1350,
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <>
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <span>🔥</span>
              <span>Sri Lanka's Favorite Fried Rice</span>
            </div>

            <h1>
              Delicious Fried Rice,
              <span> Delivered Fast.</span>
            </h1>

            <p>
              Freshly prepared, packed with flavor, and delivered straight to
              your doorstep. Your next delicious meal is just a few clicks away.
            </p>

            <div className="hero-buttons">
              <Link to="/menu" className="primary-btn">
                Order Now
                <FiArrowRight />
              </Link>

              <a href="#popular" className="secondary-btn">
                Explore Menu
              </a>
            </div>

            <div className="hero-info">
              <div className="hero-info-item">
                <div className="hero-info-icon">
                  <FiClock />
                </div>

                <div>
                  <strong>Fast Delivery</strong>
                  <span>30 - 45 minutes</span>
                </div>
              </div>

              <div className="hero-info-item">
                <div className="hero-info-icon">
                  <FiStar />
                </div>

                <div>
                  <strong>4.8 Rating</strong>
                  <span>From happy customers</span>
                </div>
              </div>

              <div className="hero-info-item">
                <div className="hero-info-icon">
                  <FiTruck />
                </div>

                <div>
                  <strong>Easy Ordering</strong>
                  <span>Quick and simple</span>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-image-section">
            <div className="hero-image-bg"></div>

            <img
              src="https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=1000&q=80"
              alt="Delicious fried rice"
              className="hero-image"
            />

            <div className="floating-rating">
              <div className="rating-icon">
                <FiStar />
              </div>

              <div>
                <strong>4.8</strong>
                <span>Customer Rating</span>
              </div>
            </div>

            <div className="floating-offer">
              <span>🔥</span>

              <div>
                <strong>20% OFF</strong>
                <small>On your first order</small>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section">
        <div className="home-section-container">
          <div className="section-heading">
            <span>EXPLORE OUR MENU</span>
            <h2>Choose Your Favorite</h2>

            <p>
              From classic chicken fried rice to delicious seafood specials.
            </p>
          </div>

          <div className="categories-grid">
            {categories.map((category) => (
              <Link to="/menu" className="category-card" key={category.name}>

                <img src={category.image} alt={category.name} />

                <div className="category-overlay">
                  <h3>{category.name}</h3>
                  <span>
                    Explore Menu <FiArrowRight />
                  </span>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* Popular Foods */}
      <section className="popular-foods-section" id="popular-foods">
        <div className="home-section-container">
          <div className="popular-header">
            <div className="section-heading left-heading">
              <span>CUSTOMER FAVORITES</span>
              <h2>Popular Fried Rice</h2>
              <p>Our most loved dishes, freshly prepared for you.</p>
            </div>

            <Link to="/menu" className="view-menu-btn">
              View Full Menu
              <FiArrowRight />
            </Link>
          </div>

          <div className="food-grid">
            {popularFoods.map((food) => (
              <div className="food-card" key={food.name}>
                <div className="food-image-wrapper">
                  <img src={food.image} alt={food.name} />

                  <div className="food-rating">
                    <FiStar />
                    <span>{food.rating}</span>
                  </div>
                </div>

                <div className="food-card-content">
                  <h3>{food.name}</h3>

                  <p>{food.description}</p>

                  <div className="food-card-bottom">
                    <strong>Rs. {food.price.toLocaleString()}</strong>

                    <button className="add-cart-btn">
                      <FiShoppingCart />
                      Add
                    </button>
                  </div>
                </div>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Special Offer Section */}
      <section className="special-offer-section">
        <div className="special-offer-container">
          <div className="offer-content">
            <span className="offer-tag">LIMITED TIME OFFER 🔥</span>

            <h2>
              Get <span>20% OFF</span> Your First Order
            </h2>

            <p>
              Enjoy your favorite Rice Rush fried rice for less. Order today and
              get an exclusive discount on your first meal.
            </p>

            <Link to="/menu" className="offer-btn">
              Order Now
              <FiArrowRight />
            </Link>
          </div>

          <div className="offer-visual">
            <div className="offer-circle offer-circle-one"></div>
            <div className="offer-circle offer-circle-two"></div>

            <div className="discount-card">
              <span>UP TO</span>
              <strong>20%</strong>
              <small>OFF</small>
            </div>

            <div className="offer-food-emoji">🍛</div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-section">
        <div className="home-section-container">
          <div className="section-heading">
            <span>WHY RICE RUSH?</span>
            <h2>Good Food, Made Simple</h2>
            <p>
              We focus on delicious food, quality ingredients and a smooth
              ordering experience.
            </p>
          </div>

          <div className="why-grid">
            <div className="why-card">
              <div className="why-icon">🍚</div>

              <h3>Fresh Ingredients</h3>

              <p>
                Every meal is prepared using fresh ingredients and quality
                products.
              </p>
            </div>

            <div className="why-card">
              <div className="why-icon">⚡</div>

              <h3>Fast Preparation</h3>

              <p>
                Your order is prepared quickly so you can enjoy your food
                sooner.
              </p>
            </div>

            <div className="why-card">
              <div className="why-icon">🛵</div>

              <h3>Quick Delivery</h3>

              <p>Hot and delicious food delivered straight to your doorstep.</p>
            </div>

            <div className="why-card">
              <div className="why-icon">❤️</div>

              <h3>Made With Care</h3>

              <p>
                Every Rice Rush meal is prepared with care and full of flavor.
              </p>
              
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
