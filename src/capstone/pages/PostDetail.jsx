import { useParams, Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { Loader2, AlertCircle, ArrowLeft, Calendar, User } from 'lucide-react';

export default function PostDetail() {
    const { postId } = useParams();
    const { data: post, loading, error } = useFetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);

    if (loading) {
        return (
            <div className="loading-container">
                <Loader2 className="spinner" />
                <p>Loading post details...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error-container">
                <AlertCircle />
                <p>Error: {error.message}</p>
                <Link to="/capstone/dashboard" className="back-link">
                    Back to Dashboard
                </Link>
            </div>
        );
    }

    if (!post) {
        return (
            <div className="error-container">
                <p>Post not found</p>
                <Link to="/capstone/dashboard" className="back-link">
                    Back to Dashboard
                </Link>
            </div>
        );
    }

    return (
        <div className="post-detail-container">
            <Link to="/capstone/dashboard" className="back-link">
                <ArrowLeft size={16} />
                Back to Dashboard
            </Link>

            <article className="post-article">
                <div className="post-header">
                    <div className="post-meta">
                        <div className="meta-item">
                            <User size={14} />
                            <span>User {post.userId}</span>
                        </div>
                        <div className="meta-item">
                            <Calendar size={14} />
                            <span>Nov 25, 2025</span>
                        </div>
                    </div>
                    <h1>{post.title}</h1>
                </div>

                <div className="post-body">
                    <p>{post.body}</p>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>
                </div>
            </article>
        </div>
    );
}
