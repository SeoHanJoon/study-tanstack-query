import React, { useState } from 'react';
import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Post } from '../types';
import './PageLayout.css';

// 포스트 좋아요 토글 API (실제로는 존재하지 않지만 시뮬레이션)
const toggleLike = async (postId: number): Promise<{ liked: boolean }> => {
  // 실제 API 호출 시뮬레이션 (랜덤하게 성공/실패)
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
  
  if (Math.random() > 0.3) { // 70% 성공률
    return { liked: Math.random() > 0.5 };
  } else {
    throw new Error('네트워크 에러가 발생했습니다');
  }
};

const OptimisticUpdate: React.FC = () => {
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());
  const queryClient = useQueryClient();

  // 포스트 데이터 가져오기
  const { data: posts } = useQuery({
    queryKey: ['posts'],
    queryFn: async (): Promise<Post[]> => {
      const { data } = await axios.get<Post[]>('https://jsonplaceholder.typicode.com/posts');
      return data.slice(0, 5); // 처음 5개만
    },
  });

  // 옵티미스틱 업데이트 뮤테이션
  const likeMutation = useMutation({
    mutationFn: toggleLike,
    onMutate: async (postId: number) => {
      // 진행 중인 쿼리 취소
      await queryClient.cancelQueries({ queryKey: ['posts'] });

      // 이전 데이터 백업
      const previousPosts = queryClient.getQueryData(['posts']);

      // 옵티미스틱 업데이트 (즉시 UI 업데이트)
      setLikedPosts(prev => {
        const newSet = new Set(prev);
        if (newSet.has(postId)) {
          newSet.delete(postId);
        } else {
          newSet.add(postId);
        }
        return newSet;
      });

      return { previousPosts };
    },
    onError: (err, postId, context) => {
      // 에러 시 이전 상태로 롤백
      if (context?.previousPosts) {
        queryClient.setQueryData(['posts'], context.previousPosts);
      }
      
      // 좋아요 상태도 롤백
      setLikedPosts(prev => {
        const newSet = new Set(prev);
        if (newSet.has(postId)) {
          newSet.delete(postId);
        } else {
          newSet.add(postId);
        }
        return newSet;
      });
      
      alert(`에러가 발생했습니다: ${err.message}`);
    },
    onSettled: () => {
      // 성공/실패 관계없이 쿼리 무효화
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });

  const handleLike = (postId: number) => {
    likeMutation.mutate(postId);
  };

  return (
    <div className="page-layout">
      <div className="page-content">
        <h1>옵티미스틱 업데이트</h1>
        
        <div className="explanation">
          <h2>📚 개념 설명</h2>
          <p>
            <strong>옵티미스틱 업데이트</strong>는 서버 응답을 기다리지 않고 UI를 즉시 업데이트하는 기법입니다.
            사용자 경험을 크게 향상시키지만, 실패 시 롤백 처리가 필요합니다.
          </p>
          
          <h3>주요 특징:</h3>
          <ul>
            <li><strong>즉시 반응</strong>: 서버 응답을 기다리지 않고 UI 업데이트</li>
            <li><strong>롤백 처리</strong>: 실패 시 이전 상태로 되돌림</li>
            <li><strong>진행 중 취소</strong>: 새로운 요청 시 이전 요청 취소</li>
            <li><strong>최종 동기화</strong>: 성공/실패 후 서버 상태와 동기화</li>
          </ul>
        </div>

        <div className="code-example">
          <h2>💻 코드 예제</h2>
          <pre>
{`const mutation = useMutation({
  mutationFn: toggleLike,
  onMutate: async (postId) => {
    // 진행 중인 쿼리 취소
    await queryClient.cancelQueries({ queryKey: ['posts'] });
    
    // 이전 데이터 백업
    const previousPosts = queryClient.getQueryData(['posts']);
    
    // 옵티미스틱 업데이트
    setLikedPosts(prev => {
      const newSet = new Set(prev);
      newSet.has(postId) ? newSet.delete(postId) : newSet.add(postId);
      return newSet;
    });
    
    return { previousPosts };
  },
  onError: (err, postId, context) => {
    // 에러 시 롤백
    queryClient.setQueryData(['posts'], context.previousPosts);
    // UI 상태도 롤백
  },
  onSettled: () => {
    // 최종 동기화
    queryClient.invalidateQueries({ queryKey: ['posts'] });
  },
});`}
          </pre>
        </div>

        <div className="demo-section">
          <h2>🎮 실시간 데모</h2>
          <div className="status-info">
            <p><strong>뮤테이션 상태:</strong> 
              {likeMutation.isPending && '처리 중... (옵티미스틱 업데이트 적용됨)'}
              {likeMutation.isSuccess && '성공!'}
              {likeMutation.isError && `에러: ${likeMutation.error?.message}`}
              {!likeMutation.isPending && !likeMutation.isSuccess && !likeMutation.isError && '대기 중'}
            </p>
            <p><strong>좋아요한 포스트:</strong> {Array.from(likedPosts).join(', ') || '없음'}</p>
          </div>
          
          <div className="posts-container">
            <h3>포스트 목록 (좋아요 버튼 클릭해보세요!)</h3>
            {posts?.map((post: Post) => (
              <div key={post.id} className="post-card">
                <h4>{post.title}</h4>
                <p>{post.body}</p>
                <div className="post-actions">
                  <button
                    onClick={() => handleLike(post.id)}
                    disabled={likeMutation.isPending}
                    className={`like-button ${likedPosts.has(post.id) ? 'liked' : ''}`}
                  >
                    {likedPosts.has(post.id) ? '❤️ 좋아요 취소' : '🤍 좋아요'}
                  </button>
                  <small>ID: {post.id}</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="tips">
          <h2>💡 팁</h2>
          <ul>
            <li><strong>즉시 반응</strong>: 버튼을 클릭하면 즉시 좋아요 상태가 변경됩니다</li>
            <li><strong>에러 처리</strong>: 네트워크 에러 시 자동으로 이전 상태로 롤백됩니다</li>
            <li><strong>중복 방지</strong>: 처리 중일 때는 버튼이 비활성화됩니다</li>
            <li>실제 서비스에서는 성공률이 높을 때 옵티미스틱 업데이트를 사용하는 것이 좋습니다</li>
            <li>복잡한 상태 변경에서는 상태 관리 라이브러리(Zustand, Redux)와 함께 사용하기도 합니다</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default OptimisticUpdate;
