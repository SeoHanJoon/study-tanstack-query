import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Post } from '../types';
import './PageLayout.css';

// API 함수 정의
const fetchPosts = async (): Promise<Post[]> => {
  const { data } = await axios.get<Post[]>('https://jsonplaceholder.typicode.com/posts');
  return data;
};

const BasicQuery: React.FC = () => {
  // TanStack Query 사용
  const { data: posts, isLoading, error, isFetching } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
  });

  return (
    <div className="page-layout">
      <div className="page-content">
        <h1>기본 쿼리 (useQuery)</h1>
        
        <div className="explanation">
          <h2>📚 개념 설명</h2>
          <p>
            <code>useQuery</code>는 TanStack Query의 핵심 훅입니다. 서버에서 데이터를 가져오고,
            자동으로 캐싱, 동기화, 백그라운드 업데이트를 처리합니다.
          </p>
          
          <h3>주요 특징:</h3>
          <ul>
            <li><strong>자동 캐싱</strong>: 동일한 쿼리는 캐시에서 재사용</li>
            <li><strong>백그라운드 동기화</strong>: 윈도우 포커스 시 자동 새로고침</li>
            <li><strong>로딩 상태 관리</strong>: isLoading, isFetching 등 다양한 상태 제공</li>
            <li><strong>에러 처리</strong>: 네트워크 에러 자동 처리</li>
          </ul>
        </div>

        <div className="code-example">
          <h2>💻 코드 예제</h2>
          <pre>
{`// API 함수 정의
const fetchPosts = async (): Promise<Post[]> => {
  const { data } = await axios.get<Post[]>('https://jsonplaceholder.typicode.com/posts');
  return data;
};

// 컴포넌트에서 사용
const { data: posts, isLoading, error, isFetching } = useQuery({
  queryKey: ['posts'],        // 캐시 키
  queryFn: fetchPosts,        // 데이터 가져오는 함수
});`}
          </pre>
        </div>

        <div className="demo-section">
          <h2>🎮 실시간 데모</h2>
          <div className="status-info">
            <p><strong>상태:</strong> 
              {isLoading && '로딩 중...'}
              {error && `에러: ${error.message}`}
              {posts && '데이터 로드 완료!'}
            </p>
            <p><strong>백그라운드 동기화:</strong> {isFetching ? '동기화 중...' : '대기 중'}</p>
          </div>
          
          {posts && (
            <div className="posts-container">
              <h3>포스트 목록 (처음 5개)</h3>
              {posts.slice(0, 5).map((post: Post) => (
                <div key={post.id} className="post-card">
                  <h4>{post.title}</h4>
                  <p>{post.body}</p>
                  <small>User ID: {post.userId}</small>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="tips">
          <h2>💡 팁</h2>
          <ul>
            <li>브라우저 탭을 다른 곳으로 이동했다가 다시 돌아오면 자동으로 데이터가 새로고침됩니다</li>
            <li>개발자 도구(F12)를 열어서 Network 탭에서 실제 API 호출을 확인해보세요</li>
            <li>TanStack Query DevTools를 사용하여 쿼리 상태를 실시간으로 모니터링할 수 있습니다</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BasicQuery;
