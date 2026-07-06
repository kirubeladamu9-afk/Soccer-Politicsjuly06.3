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
          background: #f5f5f5;
        }

        .admin-header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 20px 0;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .admin-header-content {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .admin-header h1 {
          margin: 0;
          font-size: 28px;
        }

        .logout-btn {
          padding: 8px 16px;
          background: rgba(255, 255, 255, 0.2);
          color: white;
          border: 1px solid rgba(255, 255, 255, 0.5);
          border-radius: 4px;
          cursor: pointer;
          font-size: 14px;
          transition: background 0.3s;
        }

        .logout-btn:hover {
          background: rgba(255, 255, 255, 0.3);
        }

        .admin-container {
          display: flex;
          max-width: 1400px;
          margin: 0 auto;
          padding: 20px;
          gap: 20px;
        }

        .admin-sidebar {
          width: 200px;
          background: white;
          border-radius: 8px;
          padding: 20px;
          height: fit-content;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }

        .admin-nav {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .nav-btn {
          padding: 12px 16px;
          background: transparent;
          border: 1px solid #ddd;
          border-radius: 4px;
          cursor: pointer;
          font-size: 14px;
          text-align: left;
          transition: all 0.3s;
        }

        .nav-btn:hover {
          background: #f5f5f5;
        }

        .nav-btn.active {
          background: #667eea;
          color: white;
          border-color: #667eea;
        }

        .admin-main {
          flex: 1;
          background: white;
          border-radius: 8px;
          padding: 30px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }

        .filter-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 1px solid #eee;
        }

        .filter-bar h2 {
          margin: 0;
          font-size: 20px;
          color: #333;
        }

        .filter-buttons {
          display: flex;
          gap: 10px;
        }

        .filter-btn {
          padding: 8px 16px;
          background: #f5f5f5;
          border: 1px solid #ddd;
          border-radius: 4px;
          cursor: pointer;
          font-size: 14px;
          transition: all 0.3s;
        }

        .filter-btn:hover {
          background: #e8e8e8;
        }

        .filter-btn.active {
          background: #667eea;
          color: white;
          border-color: #667eea;
        }

        @media (max-width: 768px) {
          .admin-container {
            flex-direction: column;
          }

          .admin-sidebar {
            width: 100%;
          }

          .admin-nav {
            flex-direction: row;
          }

          .filter-bar {
            flex-direction: column;
            gap: 15px;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminBlogDashboard;
