import { useFetch } from '../hooks/useFetch';
import { Link } from 'react-router-dom';
import { Loader2, AlertCircle, ChevronRight } from 'lucide-react';

export default function Dashboard() {
    const { data: posts, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts');

    if (loading) {
        return (
            <div className="loading-container">
                <Loader2 className="spinner" />
                <p>Loading posts...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error-container">
                <AlertCircle />
                <p>Error: {error.message}</p>
            </div>
        );
    }

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h2>Latest Posts</h2>
                <span>Showing {posts?.length} posts</span>
            </div>

            <div className="posts-grid">
                {posts?.map((post) => (
                    <Link
                        key={post.id}
                        to={`/capstone/dashboard/post/${post.id}`}
                        className="post-card"
                    >
                        <div className="post-content">
                            <h3>{post.title}</h3>
                            <p>{post.body}</p>
                        </div>
                        <div className="post-footer">
                            Read more <ChevronRight size={16} />
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
