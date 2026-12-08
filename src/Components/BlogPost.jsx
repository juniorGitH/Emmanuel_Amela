/**
 * Full blog post page
 */
import React from "react";
import { Link, useParams } from "react-router-dom";
import { getPostById } from "../data/blogPosts";

const BlogPost = () => {
  const { id } = useParams();
  const post = getPostById(id);

  if (!post) {
    return (
      <section
        style={{
          minHeight: "70vh",
          paddingTop: "6rem",
          padding: "6rem 1rem 3rem",
          textAlign: "center",
        }}
      >
        <h1 style={{ color: "#2c3e50" }}>Article not found</h1>
        <Link to="/research-blog" style={{ color: "#0066cc" }}>
          ← Back to Research &amp; Blog
        </Link>
      </section>
    );
  }

  return (
    <article
      style={{
        minHeight: "100vh",
        paddingTop: "6rem",
        paddingBottom: "3rem",
        backgroundColor: "#ffffff",
      }}
    >
      <div
        style={{
          maxWidth: "760px",
          margin: "0 auto",
          padding: "2rem 1rem",
        }}
      >
        <Link
          to="/research-blog"
          style={{
            display: "inline-block",
            marginBottom: "1.5rem",
            color: "#0066cc",
            textDecoration: "none",
            fontWeight: 500,
          }}
        >
          ← Back to Research &amp; Blog
        </Link>

        <p
          style={{
            margin: "0 0 0.5rem",
            fontSize: "0.9rem",
            color: "#7f8c8d",
          }}
        >
          {new Date(post.date).toLocaleDateString("en-GB", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
          {" · "}
          {post.category}
        </p>

        <h1
          style={{
            fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)",
            color: "#2c3e50",
            margin: "0 0 1rem",
            lineHeight: 1.3,
          }}
        >
          {post.title}
        </h1>

        <p
          style={{
            fontSize: "1.05rem",
            color: "#5d6d7e",
            lineHeight: 1.7,
            marginBottom: "1.75rem",
          }}
        >
          {post.excerpt}
        </p>

        <div
          style={{
            color: "#333",
            fontSize: "1.02rem",
            lineHeight: 1.8,
            whiteSpace: "pre-line",
            borderTop: "1px solid #ececec",
            paddingTop: "1.5rem",
          }}
        >
          {post.body}
        </div>

        <div
          style={{
            marginTop: "2.5rem",
            paddingTop: "1.25rem",
            borderTop: "1px solid #ececec",
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            justifyContent: "space-between",
          }}
        >
          <Link to="/research-blog" style={{ color: "#0066cc" }}>
            ← All posts
          </Link>
          <Link to="/contact" style={{ color: "#0066cc" }}>
            Contact →
          </Link>
        </div>
      </div>
    </article>
  );
};

export default BlogPost;
