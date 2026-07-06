import { useState, useEffect } from 'react';
import BlogPostForm from './BlogPostForm';
import BlogPostList from './BlogPostList';

const AdminBlogDashboard = ({ onLogout }) => {
  const [posts, setPosts] = useState([]);
  const [editingPost, setEditingPost] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = () => {
    const saved = localStorage.getItem('blogPosts');
    if (saved) {
      setPosts(JSON.parse(saved));
    }
  };

  const savePosts = (updatedPosts) => {
    localStorage.setItem('blogPosts', JSON.stringify(updatedPosts));
    setPosts(updatedPosts);
  };

  const handleAddPost = (newPost) => {
    const post = {
      ...newPost,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    };
    savePosts([...posts, post]);
    setShowForm(false);
  };

  const handleUpdatePost = (updatedPost) => {
    const updated = posts.map(p => p.id === updatedPost.id ? updatedPost : p);
    savePosts(updated);
    setEditingPost(null);
    setShowForm(false);
  };

  const handleDeletePost = (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      savePosts(posts.filter(p => p.id !== id));
    }
  };

  const handleEditPost = (post) => {
    setEditingPost(post);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingPost(null);
  };

  const filteredPosts = filter === 'all' 
    ? posts 
    : posts.filter(p => p.status === filter);

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <div className="admin-header-content">
          <h1>Blog Management</h1>
          <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>
      </header>

      <div className="admin-container">
        <aside className="admin-sidebar">
          <nav className="admin-nav">
            <button 
              className={`nav-btn ${!showForm ? 'active' : ''}`}
              onClick={() => {
                setShowForm(false);
                setEditingPost(null);
              }}
            >
              📋 All Posts
            </button>
            <button 
              className={`nav-btn ${showForm ? 'active' : ''}`}
              onClick={() => {
                setShowForm(true);
                setEditingPost(null);
              }}
            >
              ➕ New Post
            </button>
          </nav>
        </aside>

        <main className="admin-main">
          {showForm ? (
            <BlogPostForm 
              post={editingPost}
              onSubmit={editingPost ? handleUpdatePost : handleAddPost}
              onCancel={handleCancel}
            />
          ) : (
            <>
              <div className="filter-bar">
                <h2>Posts ({filteredPosts.length})</h2>
                <div className="filter-buttons">
                  <button 
                    className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                    onClick={() => setFilter('all')}
                  >
                    All
                  </button>
                  <button 
                    className={`filter-btn ${filter === 'published' ? 'active' : ''}`}
                    onClick={() => setFilter('published')}
                  >
                    Published
                  </button>
                  <button 
                    className={`filter-btn ${filter === 'draft' ? 'active' : ''}`}
                    onClick={() => setFilter('draft')}
                  >
                    Draft
                  </button>
                </div>
              </div>
              <BlogPostList 
                posts={filteredPosts}
                onEdit={handleEditPost}
                onDelete={handleDeletePost}
              />
            </>
          )}
        </main>
      </div>

      <style jsx>{`
        .admin-dashboard {
          min-height: 100vh;
          background: #f8fafc;
        }

        .admin-header {
          background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
          color: white;
          padding: 24px 0;
          box-shadow: 0 4px 20px rgba(30, 60, 114, 0.15);
        }

        .admin-header-content {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .admin-header h1 {
          margin: 0;
          font-size: 28px;
          font-weight: 700;
          letter-spacing: -0.5px;
        }

        .logout-btn {
          padding: 10px 20px;
          background: rgba(255, 255, 255, 0.15);
          color: white;
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 6px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .logout-btn:hover {
          background: rgba(255, 255, 255, 0.25);
          border-color: rgba(255, 255, 255, 0.4);
        }

        .admin-container {
          display: flex;
          max-width: 1400px;
          margin: 0 auto;
          padding: 32px 24px;
          gap: 28px;
        }

        .admin-sidebar {
          width: 220px;
          background: white;
          border-radius: 10px;
          padding: 24px;
          height: fit-content;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
          border: 1px solid #e5e7eb;
        }

        .admin-nav {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .nav-btn {
          padding: 12px 16px;
          background: transparent;
          border: 1px solid transparent;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
          text-align: left;
          color: #374151;
          transition: all 0.3s ease;
        }

        .nav-btn:hover {
          background: #f3f4f6;
          color: #1e3c72;
        }

        .nav-btn.active {
          background: linear-gradient(135deg, #2a5298 0%, #1e3c72 100%);
          color: white;
          border-color: transparent;
        }

        .admin-main {
          flex: 1;
          background: white;
          border-radius: 10px;
          padding: 32px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
          border: 1px solid #e5e7eb;
        }

        .filter-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
          padding-bottom: 24px;
          border-bottom: 2px solid #f3f4f6;
        }

        .filter-bar h2 {
          margin: 0;
          font-size: 20px;
          font-weight: 600;
          color: #1f2937;
        }

        .filter-buttons {
          display: flex;
          gap: 12px;
        }

        .filter-btn {
          padding: 8px 18px;
          background: #f3f4f6;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          cursor: pointer;
          font-size: 13px;
          font-weight: 500;
          color: #374151;
          transition: all 0.3s ease;
        }

        .filter-btn:hover {
          background: #e5e7eb;
          border-color: #9ca3af;
        }

        .filter-btn.active {
          background: linear-gradient(135deg, #2a5298 0%, #1e3c72 100%);
          color: white;
          border-color: transparent;
        }

        @media (max-width: 768px) {
          .admin-container {
            flex-direction: column;
            gap: 20px;
          }

          .admin-sidebar {
            width: 100%;
          }

          .admin-nav {
            flex-direction: row;
          }

          .filter-bar {
            flex-direction: column;
            gap: 16px;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminBlogDashboard;
