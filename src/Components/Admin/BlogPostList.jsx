const BlogPostList = ({ posts, onEdit, onDelete }) => {
  if (posts.length === 0) {
    return (
      <div className="empty-state">
        <p>No posts found. Create one to get started!</p>
      </div>
    );
  }

  return (
    <div className="posts-table-wrapper">
      <table className="posts-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Category</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {posts.map(post => (
            <tr key={post.id}>
              <td className="title-cell">{post.title}</td>
              <td>{post.author}</td>
              <td>{post.category}</td>
              <td>
                <span className={`status-badge status-${post.status}`}>
                  {post.status}
                </span>
              </td>
              <td className="date-cell">
                {new Date(post.createdAt).toLocaleDateString()}
              </td>
              <td className="actions-cell">
                <button 
                  className="btn-action edit"
                  onClick={() => onEdit(post)}
                  title="Edit"
                >
                  ✏️ Edit
                </button>
                <button 
                  className="btn-action delete"
                  onClick={() => onDelete(post.id)}
                  title="Delete"
                >
                  🗑️ Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <style jsx>{`
        .empty-state {
          text-align: center;
          padding: 60px 20px;
          color: #999;
        }

        .posts-table-wrapper {
          overflow-x: auto;
        }

        .posts-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 20px;
        }

        .posts-table th {
          background: #f9f9f9;
          padding: 12px 16px;
          text-align: left;
          font-size: 13px;
          font-weight: 600;
          color: #333;
          border-bottom: 2px solid #eee;
        }

        .posts-table td {
          padding: 12px 16px;
          border-bottom: 1px solid #eee;
          font-size: 14px;
          color: #666;
        }

        .posts-table tbody tr:hover {
          background: #fafafa;
        }

        .title-cell {
          color: #333;
          font-weight: 500;
          max-width: 200px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .date-cell {
          font-size: 13px;
          color: #999;
        }

        .status-badge {
          display: inline-block;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          text-transform: capitalize;
        }

        .status-published {
          background: #d4edda;
          color: #155724;
        }

        .status-draft {
          background: #fff3cd;
          color: #856404;
        }

        .actions-cell {
          display: flex;
          gap: 8px;
        }

        .btn-action {
          padding: 6px 12px;
          border: none;
          border-radius: 4px;
          font-size: 12px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s;
          white-space: nowrap;
        }

        .btn-action.edit {
          background: #e3f2fd;
          color: #1976d2;
        }

        .btn-action.edit:hover {
          background: #bbdefb;
        }

        .btn-action.delete {
          background: #ffebee;
          color: #d32f2f;
        }

        .btn-action.delete:hover {
          background: #ffcdd2;
        }

        @media (max-width: 768px) {
          .posts-table {
            font-size: 12px;
          }

          .posts-table th,
          .posts-table td {
            padding: 8px;
          }

          .title-cell {
            max-width: 100px;
          }

          .btn-action {
            padding: 4px 8px;
            font-size: 11px;
          }

          .actions-cell {
            flex-direction: column;
            gap: 4px;
          }
        }
      `}</style>
    </div>
  );
};

export default BlogPostList;
