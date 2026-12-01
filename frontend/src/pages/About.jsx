import { FiHeart, FiAward, FiUsers } from "react-icons/fi";
import "../styles/About.css";

function About() {
  return (
    <div className="about-page">

      {/* Hero */}
      <section className="about-hero">
        <div className="about-container">
          <span className="about-tag">ABOUT RICE RUSH</span>

          <h1>
            Fresh Food,
            <span> Happy Moments</span>
          </h1>

          <p>
            Rice Rush is a food ordering platform made for people who love
            delicious, freshly prepared meals.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="about-story">
        <div className="about-container about-story-grid">

          <div className="about-story-content">
            <span className="about-small-title">OUR STORY</span>

            <h2>
              Good Food Should
              <span> Bring People Together</span>
            </h2>

            <p>
              At Rice Rush, we believe good food can make an ordinary day
              special. Our goal is to provide tasty and freshly prepared
              fried rice with a simple and convenient ordering experience.
            </p>

            <p>
              From classic chicken fried rice to seafood specials, we offer
              a variety of meals made for different tastes.
            </p>
          </div>

          <div className="about-story-image">
            <img
              src="https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80"
              alt="Delicious fried rice"
            />
          </div>

        </div>
      </section>

      {/* Values */}
      <section className="about-values">
        <div className="about-container">

          <div className="about-section-heading">
            <span>WHY RICE RUSH</span>
            <h2>What We Care About</h2>
          </div>

          <div className="about-values-grid">

            <div className="about-value-card">
              <div className="about-value-icon">
                <FiHeart />
              </div>

              <h3>Made With Care</h3>

              <p>
                We focus on providing delicious meals prepared with care
                and attention.
              </p>
            </div>

            <div className="about-value-card">
              <div className="about-value-icon">
                <FiAward />
              </div>

              <h3>Quality Food</h3>

              <p>
                We aim to maintain good quality and great taste in every
                meal we serve.
              </p>
            </div>

            <div className="about-value-card">
              <div className="about-value-icon">
                <FiUsers />
              </div>

              <h3>Our Customers</h3>

              <p>
                Customer satisfaction is important to us and guides what
                we do every day.
              </p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

export default About;