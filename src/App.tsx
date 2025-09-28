import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Post } from './types';
import './App.css';

// API 함수 정의
const fetchPosts = async (): Promise<Post[]> => {
  const { data } = await axios.get<Post[]>('https://jsonplaceholder.typicode.com/posts');
  return data;
};

function App() {
  // TanStack Query 사용
  const { data: posts, isLoading, error } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
  });

  if (isLoading) return <div className="App">로딩 중...</div>;
  if (error) return <div className="App">에러가 발생했습니다: {error.message}</div>;

  return (
    <div className="App">
      <header className="App-header">
        <h1>TanStack Query 학습 프로젝트</h1>
        <p>JSONPlaceholder API에서 포스트를 가져왔습니다!</p>
        <div style={{ maxHeight: '400px', overflowY: 'auto', textAlign: 'left' }}>
          {posts?.slice(0, 5).map((post: Post) => (
            <div key={post.id} style={{ margin: '10px', padding: '10px', border: '1px solid #ccc' }}>
              <h3>{post.title}</h3>
              <p>{post.body}</p>
            </div>
          ))}
        </div>
      </header>
    </div>
  );
}

export default App;
