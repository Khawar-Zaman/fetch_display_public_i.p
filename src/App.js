/* src/App.js */

import { useState, useEffect } from 'react';
import './App.css';

function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setPosts(data);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) {
    return <div className='server-message'><h1>Loading...</h1></div>;
  }

  if (error) {
    return <div className='server-message'><h1>Error: {error}</h1></div>;
  }

  return (
    <div className='fetched-data'>
      <h1>Posts</h1>
      <ol>
        {posts.map(post => (
          <li key={post.id}>
            <strong>{post.title}</strong>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default PostList;

//export default App;
