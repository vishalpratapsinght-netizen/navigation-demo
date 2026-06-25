import "./Home1.css";

function Home1() {
  return (
    <div className="home">
      <div className="hero">
        <h1>📚 Welcome to Book Store</h1>
        <p>
          Discover thousands of books from different categories.
          Learn, explore and grow with the best collection.
        </p>

        <button className="btn">Explore Books</button>
      </div>

      <div className="features">
        <div className="card">
          <h2>📖 Fiction</h2>
          <p>Explore amazing fictional stories.</p>
        </div>

        <div className="card">
          <h2>💼 Business</h2>
          <p>Learn business and finance skills.</p>
        </div>

        <div className="card">
          <h2>🚀 Self Growth</h2>
          <p>Improve your personality and habits.</p>
        </div>
      </div>
    </div>
  );
}

export default Home1;