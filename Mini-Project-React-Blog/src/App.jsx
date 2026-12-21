
import { useState } from "react";
import BlogCard from "./components/BlogCard";
import posts from "./data/posts.json";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedPost, setSelectedPost] = useState(null);

  const categories = [
    "All",
    ...new Set(posts.map((post) => post.category))
  ];

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || post.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">
      <header className="navbar">
        <h1>BlogSpace<span>.</span></h1>

        <nav>
          <a href="#home">Home</a>
          <a href="#blogs">Blogs</a>
          <a href="#about">About</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <p className="hero-label">WELCOME TO BLOGSPACE</p>
          <h2>Ideas, Stories & Knowledge</h2>
          <p>
            Explore articles about technology, programming
            and web development.
          </p>
        </section>

        <section className="blogs-section" id="blogs">
          <div className="section-heading">
            <div>
              <p className="small-heading">OUR LATEST ARTICLES</p>
              <h2>Explore Our Blogs</h2>
            </div>
            <span>{filteredPosts.length} Articles</span>
          </div>

          <div className="filters">
            <input
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="blog-grid">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post) => (
                <BlogCard
                  key={post.id}
                  post={post}
                  onReadMore={setSelectedPost}
                />
              ))
            ) : (
              <p className="no-results">
                No articles found. Try another search!
              </p>
            )}
          </div>
        </section>

        <section className="about-section" id="about">
          <h2>About BlogSpace</h2>
          <p>
            BlogSpace is a simple React blog application
            created to demonstrate reusable components,
            JSON data, search and category filtering.
          </p>
        </section>
      </main>

      {selectedPost && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setSelectedPost(null)}
            >
              ×
            </button>

            <img
              src={selectedPost.image}
              alt={selectedPost.title}
              className="modal-image"
            />

            <span className="category">
              {selectedPost.category}
            </span>

            <h2>{selectedPost.title}</h2>

            <p className="modal-meta">
              By {selectedPost.author} | {selectedPost.date}
            </p>

            <p className="modal-description">
              {selectedPost.description}
            </p>

            <button
              className="read-button"
              onClick={() => setSelectedPost(null)}
            >
              Close Article
            </button>
          </div>
        </div>
      )}

      <footer className="footer">
        <p>© {new Date().getFullYear()} BlogSpace. All Rights Reserved.</p>
        <p>Developed as part of Skill Nexis MERN Internship.</p>
      </footer>
    </div>
  );
}

export default App;
