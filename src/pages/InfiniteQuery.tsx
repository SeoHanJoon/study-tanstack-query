import React, { useRef, useCallback } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Post } from '../types';
import './PageLayout.css';

// 페이지네이션 API 함수
const fetchPosts = async ({ pageParam = 1 }): Promise<{
  posts: Post[];
  nextPage: number | null;
  hasNextPage: boolean;
}> => {
  const limit = 10;
  const { data } = await axios.get<Post[]>(
    `https://jsonplaceholder.typicode.com/posts?_page=${pageParam}&_limit=${limit}`
  );
  
  // 총 100개의 포스트가 있다고 가정
  const hasNextPage = pageParam * limit < 100;
  const nextPage = hasNextPage ? pageParam + 1 : null;
  
  return {
    posts: data,
    nextPage,
    hasNextPage,
  };
};

const InfiniteQuery: React.FC = () => {
  const observerRef = useRef<IntersectionObserver | null>(null);
  
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
  } = useInfiniteQuery({
    queryKey: ['posts-infinite'],
    queryFn: fetchPosts,
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.nextPage,
  });

  // 무한 스크롤을 위한 Intersection Observer
  const lastPostElementRef = useCallback((node: HTMLDivElement | null) => {
    if (isLoading) return;
    if (observerRef.current) observerRef.current.disconnect();
    
    observerRef.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    });
    
    if (node) observerRef.current.observe(node);
  }, [isLoading, hasNextPage, isFetchingNextPage, fetchNextPage]);

  const allPosts = data?.pages.flatMap(page => page.posts) ?? [];

  return (
    <div className="page-layout">
      <div className="page-content">
        <h1>무한 스크롤 (useInfiniteQuery)</h1>
        
        <div className="explanation">
          <h2>📚 개념 설명</h2>
          <p>
            <code>useInfiniteQuery</code>는 대량의 데이터를 페이지 단위로 나누어 효율적으로 로드하는 훅입니다.
            무한 스크롤, 페이지네이션 등에 사용됩니다.
          </p>
          
          <h3>주요 특징:</h3>
          <ul>
            <li><strong>페이지 단위 로딩</strong>: 데이터를 작은 단위로 나누어 로드</li>
            <li><strong>자동 병합</strong>: 여러 페이지의 데이터를 자동으로 합침</li>
            <li><strong>무한 스크롤</strong>: 사용자가 스크롤할 때 자동으로 다음 페이지 로드</li>
            <li><strong>메모리 효율성</strong>: 필요한 만큼만 로드하여 메모리 절약</li>
          </ul>
        </div>

        <div className="code-example">
          <h2>💻 코드 예제</h2>
          <pre>
{`const {
  data,
  fetchNextPage,
  hasNextPage,
  isFetchingNextPage,
} = useInfiniteQuery({
  queryKey: ['posts-infinite'],
  queryFn: fetchPosts,
  initialPageParam: 1,
  getNextPageParam: (lastPage) => lastPage.nextPage,
});

// 모든 페이지의 데이터 합치기
const allPosts = data?.pages.flatMap(page => page.posts) ?? [];

// Intersection Observer로 무한 스크롤 구현
const lastPostElementRef = useCallback((node) => {
  if (node && hasNextPage && !isFetchingNextPage) {
    fetchNextPage();
  }
}, [hasNextPage, isFetchingNextPage, fetchNextPage]);`}
          </pre>
        </div>

        <div className="demo-section">
          <h2>🎮 실시간 데모</h2>
          <div className="status-info">
            <p><strong>로딩 상태:</strong> {isLoading ? '초기 로딩 중...' : '완료'}</p>
            <p><strong>다음 페이지 로딩:</strong> {isFetchingNextPage ? '로딩 중...' : '대기 중'}</p>
            <p><strong>다음 페이지 존재:</strong> {hasNextPage ? '예' : '아니오'}</p>
            <p><strong>총 로드된 포스트:</strong> {allPosts.length}개</p>
          </div>
          
          <div className="infinite-posts-container">
            <h3>포스트 목록 (스크롤하여 더 보기)</h3>
            {allPosts.map((post: Post, index: number) => {
              const isLastPost = index === allPosts.length - 1;
              return (
                <div
                  key={post.id}
                  ref={isLastPost ? lastPostElementRef : null}
                  className="post-card"
                >
                  <h4>{post.title}</h4>
                  <p>{post.body}</p>
                  <div className="post-meta">
                    <small>ID: {post.id} | User: {post.userId}</small>
                    {isLastPost && <span className="loading-indicator">⬇️ 스크롤하여 더 보기</span>}
                  </div>
                </div>
              );
            })}
            
            {isFetchingNextPage && (
              <div className="loading-more">
                <p>더 많은 포스트를 로딩 중...</p>
              </div>
            )}
            
            {!hasNextPage && allPosts.length > 0 && (
              <div className="end-message">
                <p>🎉 모든 포스트를 로드했습니다!</p>
              </div>
            )}
          </div>
          
          <div className="manual-controls">
            <h4>수동 제어</h4>
            <button
              onClick={() => fetchNextPage()}
              disabled={!hasNextPage || isFetchingNextPage}
              className="action-button"
            >
              {isFetchingNextPage ? '로딩 중...' : '다음 페이지 로드'}
            </button>
          </div>
        </div>

        <div className="tips">
          <h2>💡 팁</h2>
          <ul>
            <li><strong>Intersection Observer</strong>: 마지막 요소가 화면에 보이면 자동으로 다음 페이지를 로드합니다</li>
            <li><strong>메모리 관리</strong>: 너무 많은 데이터가 로드되면 브라우저가 느려질 수 있습니다</li>
            <li><strong>에러 처리</strong>: 네트워크 에러 시 사용자에게 적절한 피드백을 제공하세요</li>
            <li><strong>성능 최적화</strong>: React.memo나 useMemo를 사용하여 불필요한 리렌더링을 방지할 수 있습니다</li>
            <li>실제 서비스에서는 가상화(virtualization) 라이브러리를 함께 사용하기도 합니다</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default InfiniteQuery;
