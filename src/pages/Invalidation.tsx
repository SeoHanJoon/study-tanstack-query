import React from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Post } from '../types';
import './PageLayout.css';

// API 함수들
const fetchPosts = async (): Promise<Post[]> => {
  const { data } = await axios.get<Post[]>('https://jsonplaceholder.typicode.com/posts');
  return data;
};

const fetchUsers = async () => {
  const { data } = await axios.get('https://jsonplaceholder.typicode.com/users');
  return data;
};

const Invalidation: React.FC = () => {
  const queryClient = useQueryClient();

  // 여러 쿼리 정의
  const postsQuery = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
  });

  const usersQuery = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });

  const handleInvalidatePosts = () => {
    queryClient.invalidateQueries({ queryKey: ['posts'] });
  };

  const handleInvalidateUsers = () => {
    queryClient.invalidateQueries({ queryKey: ['users'] });
  };

  const handleInvalidateAll = () => {
    queryClient.invalidateQueries();
  };

  const handleRefetchPosts = () => {
    queryClient.refetchQueries({ queryKey: ['posts'] });
  };

  const handleRemovePosts = () => {
    queryClient.removeQueries({ queryKey: ['posts'] });
  };

  return (
    <div className="page-layout">
      <div className="page-content">
        <h1>쿼리 무효화 (invalidateQueries)</h1>
        
        <div className="explanation">
          <h2>📚 개념 설명</h2>
          <p>
            <code>invalidateQueries</code>는 캐시된 쿼리를 무효화하여 다시 가져오도록 하는 기능입니다.
            데이터가 변경되었을 때 관련된 캐시를 갱신하는 데 사용됩니다.
          </p>
          
          <h3>주요 메서드들:</h3>
          <ul>
            <li><strong>invalidateQueries</strong>: 쿼리를 무효화하고 백그라운드에서 재요청</li>
            <li><strong>refetchQueries</strong>: 즉시 쿼리를 다시 실행</li>
            <li><strong>removeQueries</strong>: 캐시에서 쿼리를 완전히 제거</li>
            <li><strong>setQueryData</strong>: 캐시 데이터를 직접 수정</li>
          </ul>
        </div>

        <div className="code-example">
          <h2>💻 코드 예제</h2>
          <pre>
{`// 특정 쿼리 무효화
queryClient.invalidateQueries({ queryKey: ['posts'] });

// 패턴으로 무효화 (posts로 시작하는 모든 쿼리)
queryClient.invalidateQueries({ queryKey: ['posts'] });

// 모든 쿼리 무효화
queryClient.invalidateQueries();

// 즉시 재요청
queryClient.refetchQueries({ queryKey: ['posts'] });

// 캐시에서 제거
queryClient.removeQueries({ queryKey: ['posts'] });`}
          </pre>
        </div>

        <div className="demo-section">
          <h2>🎮 실시간 데모</h2>
          
          <div className="control-panel">
            <h3>캐시 제어 패널</h3>
            <div className="button-group">
              <button onClick={handleInvalidatePosts} className="action-button">
                Posts 무효화
              </button>
              <button onClick={handleInvalidateUsers} className="action-button">
                Users 무효화
              </button>
              <button onClick={handleInvalidateAll} className="action-button">
                모든 쿼리 무효화
              </button>
            </div>
            
            <div className="button-group">
              <button onClick={handleRefetchPosts} className="action-button">
                Posts 즉시 재요청
              </button>
              <button onClick={handleRemovePosts} className="action-button">
                Posts 캐시 제거
              </button>
            </div>
          </div>

          <div className="query-status">
            <div className="status-card">
              <h4>Posts 쿼리 상태</h4>
              <p><strong>상태:</strong> {postsQuery.isLoading ? '로딩 중' : '완료'}</p>
              <p><strong>데이터 개수:</strong> {postsQuery.data?.length || 0}</p>
              <p><strong>마지막 업데이트:</strong> {postsQuery.dataUpdatedAt ? new Date(postsQuery.dataUpdatedAt).toLocaleTimeString() : '없음'}</p>
              <p><strong>백그라운드 동기화:</strong> {postsQuery.isFetching ? '동기화 중' : '대기 중'}</p>
            </div>

            <div className="status-card">
              <h4>Users 쿼리 상태</h4>
              <p><strong>상태:</strong> {usersQuery.isLoading ? '로딩 중' : '완료'}</p>
              <p><strong>데이터 개수:</strong> {usersQuery.data?.length || 0}</p>
              <p><strong>마지막 업데이트:</strong> {usersQuery.dataUpdatedAt ? new Date(usersQuery.dataUpdatedAt).toLocaleTimeString() : '없음'}</p>
              <p><strong>백그라운드 동기화:</strong> {usersQuery.isFetching ? '동기화 중' : '대기 중'}</p>
            </div>
          </div>
        </div>

        <div className="tips">
          <h2>💡 팁</h2>
          <ul>
            <li><strong>무효화</strong>: 캐시를 오래된 것으로 표시하고 백그라운드에서 새로 가져옵니다</li>
            <li><strong>즉시 재요청</strong>: 무효화와 달리 즉시 새로운 요청을 보냅니다</li>
            <li><strong>캐시 제거</strong>: 캐시에서 완전히 제거하므로 다음 접근 시 새로 요청합니다</li>
            <li>뮤테이션 성공 후 관련 쿼리를 무효화하는 것이 일반적인 패턴입니다</li>
            <li>개발자 도구의 Network 탭에서 실제 API 호출을 확인해보세요</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Invalidation;
