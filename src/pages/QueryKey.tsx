import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Post, User } from '../types';
import './PageLayout.css';

// 다양한 API 함수들
const fetchPosts = async (): Promise<Post[]> => {
  const { data } = await axios.get<Post[]>('https://jsonplaceholder.typicode.com/posts');
  return data;
};

const fetchPost = async (id: number): Promise<Post> => {
  const { data } = await axios.get<Post>(`https://jsonplaceholder.typicode.com/posts/${id}`);
  return data;
};

const fetchUser = async (id: number): Promise<User> => {
  const { data } = await axios.get<User>(`https://jsonplaceholder.typicode.com/users/${id}`);
  return data;
};

const fetchUserPosts = async (userId: number): Promise<Post[]> => {
  const { data } = await axios.get<Post[]>(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
  return data;
};

const QueryKey: React.FC = () => {
  const [selectedUserId, setSelectedUserId] = useState<number>(1);
  const [selectedPostId, setSelectedPostId] = useState<number>(1);
  const queryClient = useQueryClient();

  // 1. 기본 쿼리 키 패턴
  const postsQuery = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
  });

  // 2. 동적 쿼리 키 패턴
  const postQuery = useQuery({
    queryKey: ['posts', selectedPostId],
    queryFn: () => fetchPost(selectedPostId),
    enabled: !!selectedPostId,
  });

  // 3. 중첩 쿼리 키 패턴
  const userQuery = useQuery({
    queryKey: ['users', selectedUserId],
    queryFn: () => fetchUser(selectedUserId),
    enabled: !!selectedUserId,
  });

  // 4. 복합 쿼리 키 패턴
  const userPostsQuery = useQuery({
    queryKey: ['users', selectedUserId, 'posts'],
    queryFn: () => fetchUserPosts(selectedUserId),
    enabled: !!selectedUserId,
  });

  // 5. 필터링 쿼리 키 패턴
  const [searchTerm, setSearchTerm] = useState('');
  const filteredPostsQuery = useQuery({
    queryKey: ['posts', 'search', searchTerm],
    queryFn: async () => {
      const posts = await fetchPosts();
      return posts.filter(post => 
        post.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    },
    enabled: searchTerm.length > 0,
  });

  // 캐시 무효화 데모
  const handleInvalidatePosts = () => {
    queryClient.invalidateQueries({ queryKey: ['posts'] });
  };

  const handleInvalidateUser = () => {
    queryClient.invalidateQueries({ queryKey: ['users', selectedUserId] });
  };

  const handleInvalidateAllUserData = () => {
    queryClient.invalidateQueries({ queryKey: ['users', selectedUserId] });
  };

  return (
    <div className="page-layout">
      <div className="page-content">
        <h1>QueryKey 마스터하기</h1>
        
        <div className="explanation">
          <h2>📚 QueryKey의 핵심 개념</h2>
          <p>
            <code>queryKey</code>는 TanStack Query의 가장 중요한 개념입니다. 
            캐싱, 동기화, 무효화의 기준이 되며, 얼마나 잘 설계하느냐에 따라 
            애플리케이션의 성능과 사용자 경험이 크게 달라집니다.
          </p>
          
          <h3>QueryKey 설계 원칙:</h3>
          <ul>
            <li><strong>계층적 구조</strong>: 관련된 데이터를 그룹화</li>
            <li><strong>일관성</strong>: 동일한 데이터는 동일한 키 사용</li>
            <li><strong>명확성</strong>: 키만 봐도 어떤 데이터인지 알 수 있도록</li>
            <li><strong>확장성</strong>: 새로운 기능 추가 시 쉽게 확장 가능</li>
          </ul>
        </div>

        <div className="code-example">
          <h2>💻 QueryKey 패턴 예제</h2>
          <pre>
{`// 1. 기본 패턴
['posts']                    // 모든 포스트
['users']                    // 모든 사용자

// 2. 동적 패턴
['posts', postId]            // 특정 포스트
['users', userId]            // 특정 사용자

// 3. 중첩 패턴
['users', userId, 'posts']   // 특정 사용자의 포스트
['posts', postId, 'comments'] // 특정 포스트의 댓글

// 4. 필터링 패턴
['posts', 'search', term]    // 검색된 포스트
['posts', 'category', catId] // 카테고리별 포스트

// 5. 페이지네이션 패턴
['posts', 'page', pageNum]   // 페이지별 포스트
['posts', 'infinite']        // 무한 스크롤 포스트`}
          </pre>
        </div>

        <div className="demo-section">
          <h2>🎮 실시간 QueryKey 데모</h2>
          
          {/* 기본 쿼리 키 패턴 */}
          <div className="query-pattern-section">
            <h3>1. 기본 쿼리 키 패턴</h3>
            <div className="pattern-info">
              <p><strong>키:</strong> <code>['posts']</code></p>
              <p><strong>용도:</strong> 모든 포스트 데이터</p>
              <p><strong>상태:</strong> {postsQuery.isLoading ? '로딩 중' : '완료'}</p>
              <p><strong>데이터 개수:</strong> {postsQuery.data?.length || 0}개</p>
            </div>
          </div>

          {/* 동적 쿼리 키 패턴 */}
          <div className="query-pattern-section">
            <h3>2. 동적 쿼리 키 패턴</h3>
            <div className="pattern-controls">
              <label>
                포스트 ID: 
                <input
                  type="number"
                  value={selectedPostId}
                  onChange={(e) => setSelectedPostId(Number(e.target.value))}
                  min="1"
                  max="100"
                />
              </label>
            </div>
            <div className="pattern-info">
              <p><strong>키:</strong> <code>{`['posts', ${selectedPostId}]`}</code></p>
              <p><strong>용도:</strong> 특정 포스트 데이터</p>
              <p><strong>상태:</strong> {postQuery.isLoading ? '로딩 중' : '완료'}</p>
              {postQuery.data && (
                <div className="post-preview">
                  <strong>제목:</strong> {postQuery.data.title}
                </div>
              )}
            </div>
          </div>

          {/* 중첩 쿼리 키 패턴 */}
          <div className="query-pattern-section">
            <h3>3. 중첩 쿼리 키 패턴</h3>
            <div className="pattern-controls">
              <label>
                사용자 ID: 
                <input
                  type="number"
                  value={selectedUserId}
                  onChange={(e) => setSelectedUserId(Number(e.target.value))}
                  min="1"
                  max="10"
                />
              </label>
            </div>
            <div className="pattern-info">
              <p><strong>사용자 키:</strong> <code>{`['users', ${selectedUserId}]`}</code></p>
              <p><strong>사용자 포스트 키:</strong> <code>{`['users', ${selectedUserId}, 'posts']`}</code></p>
              <p><strong>사용자 상태:</strong> {userQuery.isLoading ? '로딩 중' : '완료'}</p>
              <p><strong>사용자 포스트 상태:</strong> {userPostsQuery.isLoading ? '로딩 중' : '완료'}</p>
              {userQuery.data && (
                <div className="user-preview">
                  <strong>사용자:</strong> {userQuery.data.name} ({userQuery.data.email})
                </div>
              )}
              {userPostsQuery.data && (
                <div className="posts-count">
                  <strong>포스트 개수:</strong> {userPostsQuery.data.length}개
                </div>
              )}
            </div>
          </div>

          {/* 필터링 쿼리 키 패턴 */}
          <div className="query-pattern-section">
            <h3>4. 필터링 쿼리 키 패턴</h3>
            <div className="pattern-controls">
              <label>
                검색어: 
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="포스트 제목 검색..."
                />
              </label>
            </div>
            <div className="pattern-info">
              <p><strong>키:</strong> <code>{`['posts', 'search', '${searchTerm}']`}</code></p>
              <p><strong>용도:</strong> 검색된 포스트 데이터</p>
              <p><strong>상태:</strong> {filteredPostsQuery.isLoading ? '로딩 중' : '완료'}</p>
              {filteredPostsQuery.data && (
                <div className="search-results">
                  <strong>검색 결과:</strong> {filteredPostsQuery.data.length}개
                  {filteredPostsQuery.data.slice(0, 3).map(post => (
                    <div key={post.id} className="search-result-item">
                      • {post.title}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 캐시 무효화 데모 */}
          <div className="query-pattern-section">
            <h3>5. 캐시 무효화 데모</h3>
            <div className="pattern-info">
              <p>QueryKey를 활용한 정밀한 캐시 무효화</p>
              <div className="button-group">
                <button onClick={handleInvalidatePosts} className="action-button">
                  모든 포스트 무효화
                </button>
                <button onClick={handleInvalidateUser} className="action-button">
                  현재 사용자 무효화
                </button>
                <button onClick={handleInvalidateAllUserData} className="action-button">
                  사용자 관련 모든 데이터 무효화
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="tips">
          <h2>💡 QueryKey 베스트 프랙티스</h2>
          <ul>
            <li><strong>계층적 구조 사용:</strong> <code>['users', userId, 'posts']</code>처럼 관련 데이터를 그룹화</li>
            <li><strong>일관된 네이밍:</strong> 복수형 사용 (<code>posts</code>, <code>users</code>)</li>
            <li><strong>의미있는 구조:</strong> 키만 봐도 어떤 데이터인지 알 수 있도록</li>
            <li><strong>필터링 분리:</strong> <code>['posts', 'search', term]</code>처럼 필터를 별도 요소로</li>
            <li><strong>무효화 고려:</strong> 무효화할 때 어떤 키를 사용할지 미리 설계</li>
            <li><strong>TypeScript 활용:</strong> 쿼리 키 타입을 정의하여 안전성 확보</li>
          </ul>
        </div>

        <div className="advanced-tips">
          <h2>🚀 고급 QueryKey 패턴</h2>
          <div className="advanced-patterns">
            <div className="pattern-card">
              <h4>조건부 쿼리</h4>
              <pre><code>{`// 조건에 따라 다른 키 사용
const queryKey = isAdmin 
  ? ['admin', 'users'] 
  : ['users'];

useQuery({
  queryKey,
  queryFn: fetchUsers,
  enabled: !!userId
});`}</code></pre>
            </div>
            
            <div className="pattern-card">
              <h4>쿼리 키 팩토리</h4>
              <pre><code>{`// 쿼리 키 생성 함수
const queryKeys = {
  posts: {
    all: ['posts'] as const,
    byId: (id: number) => ['posts', id] as const,
    byUser: (userId: number) => ['posts', 'user', userId] as const,
  }
};`}</code></pre>
            </div>
            
            <div className="pattern-card">
              <h4>무효화 패턴</h4>
              <pre><code>{`// 정밀한 무효화
queryClient.invalidateQueries({
  queryKey: ['posts'],
  exact: false  // 'posts'로 시작하는 모든 쿼리
});

queryClient.invalidateQueries({
  queryKey: ['users', userId],
  exact: true   // 정확히 일치하는 쿼리만
});`}</code></pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QueryKey;
