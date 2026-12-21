
function BlogCard({ post, onReadMore }) {
  return (
    <article className="blog-card">
      <img
        src={post.image}
        alt={post.title}
        className="blog-image"
      />

      <div className="blog-content">
        <span className="category">{post.category}</span>

        <h2>{post.title}</h2>

        <p className="description">
          {post.description}
        </p>

        <div className="blog-meta">
          <span>By {post.author}</span>
          <span>{post.date}</span>
        </div>

        <button
          className="read-button"
          onClick={() => onReadMore(post)}
        >
          Read More →
        </button>
      </div>
    </article>
  );
}

export default BlogCard;
