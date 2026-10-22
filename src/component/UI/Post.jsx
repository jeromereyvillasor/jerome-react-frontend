import React, { useState, useEffect } from 'react';
import { getposts, storePost } from '../../api/posts';
import './syles/Post.css';
import PostCard from './PostCard';


export default function Post() {
  const [posts, setPosts] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await getposts();
                setPosts(response.data.data || response.data);
            } catch (error) {
                console.error('Error fetching posts:', error);
            }

        };
        fetchPosts();
    }, []);

    useEffect(() => {
        if (message.trim() && error === 'Post cannot be empty') {
            setError('');
        }
    }, [message, error]);

    const submit = async (e) => {
        e.preventDefault();

        if (!message.trim()) {
            setError('Post cannot be empty');
            return;
        }

        setProcessing(true);
        setError('');

        try {
            const response = await storePost({ message });

            const newPost = response.data.data || response.data;

            setPosts((prevPosts) => [newPost, ...prevPosts]);

            setMessage('');
        } catch (error) {
            const errMeg = error.response?.data?.message || 'Failed to share post. Please try again.';
            setError(errMeg);
        } finally {
            setProcessing(false);
        }
    };

    return (
        <div className="post-container">
            <div className="post-card"> 
                <form onSubmit={submit} className="post-form">
                    <textarea
                        value={message}
                        placeholder="What's is happening?!"
                        className="post-textarea"
                        onChange={(e) => setMessage(e.target.value)}
                        disabled={processing}
                        ></textarea>

                        {error && (
                            <div className="post-error">
                                {error}
                            </div>
                        )}
                        <div>
                            <button type="submit" className="post-button" disabled={processing}>
                                {processing ? 'Posting...' : 'Post'}
                            </button>
                        </div>
                </form>
            </div>
        
        <div className="post-list">
            {posts.length > 0 ? (
                posts.map((post) => (
                    <PostCard key={post.id || Math.random()} post={post} />
                ))
            ) : (
               <div className="post-empty-state">No posts shared yet.</div>
            )}
        </div>
    </div>
    );
}