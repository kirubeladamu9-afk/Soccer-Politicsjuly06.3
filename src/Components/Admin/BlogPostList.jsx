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
          padding: 80px 20px;
          color: #9ca3af;
        }

        .empty-state p {
          font-size: 15px;
          margin: 0;
        }

        .posts-table-wrapper {
          overflow-x: auto;
        }

        .posts-table {
          width: 100%;
          border-collapse: collapse;
        }

        .posts-table th {
          background: linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%);
          padding: 14px 16px;
          text-align: left;
          font-size: 12px;
          font-weight: 700;
          color: #374151;
          border-bottom: 2px solid #e5e7eb;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        .posts-table td {
          padding: 14px 16px;
          border-bottom: 1px solid #f3f4f6;
          font-size: 14px;
          color: #4b5563;
        }

        .posts-table tbody tr {
          transition: all 0.3s ease;
        }

        .posts-table tbody tr:hover {
          background: #f9fafb;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
        }

        .title-cell {
          color: #1f2937;
          font-weight: 600;
          max-width: 200px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .date-cell {
          font-size: 13px;
          color: #9ca3af;
        }

        .status-badge {
          display: inline-block;
          padding: 6px 14px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 700;
          text-transform: capitalize;
          letter-spacing: 0.3px;
        }

        .status-published {
          background: #dcfce7;
          color: #166534;
        }

        .status-draft {
          background: #fef3c7;
          color: #b45309;
        }

        .actions-cell {
          display: flex;
          gap: 8px;
        }

        .btn-action {
          padding: 6px 12px;
          border: 1px solid;
          border-radius: 6px;
          font-size: 12px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
          white-space: nowrap;
        }

        .btn-action.edit {
          background: #eff6ff;
          color: #0369a1;
          border-color: #bae6fd;
        }

        .btn-action.edit:hover {
          background: #e0f2fe;
          border-color: #7dd3fc;
        }

        .btn-action.delete {
          background: #fee2e2;
          color: #dc2626;
          border-color: #fecaca;
        }

        .btn-action.delete:hover {
          background: #fecaca;
          border-color: #f87171;
        }

        @media (max-width: 768px) {
          .posts-table {
            font-size: 12px;
          }

          .posts-table th,
          .posts-table td {
            padding: 10px;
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
