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
};