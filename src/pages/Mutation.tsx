import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Post } from '../types';
import './PageLayout.css';

// 새 포스트 생성 API 함수
const createPost = async (newPost: Omit<Post, 'id'>): Promise<Post> => {
  const { data } = await axios.post<Post>('https://jsonplaceholder.typicode.com/posts', newPost);
  return data;
};

const Mutation: React.FC = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [userId, setUserId] = useState(1);
  
  const queryClient = useQueryClient();

  // 뮤테이션 정의
  const mutation = useMutation({
    mutationFn: createPost,
    onSuccess: (newPost) => {
      // 성공 시 캐시 업데이트
      queryClient.setQueryData(['posts'], (oldPosts: Post[] | undefined) => {
        return oldPosts ? [newPost, ...oldPosts] : [newPost];
      });
      
      // 폼 초기화
      setTitle('');
      setBody('');
      alert('포스트가 성공적으로 생성되었습니다!');
    },
    onError: (error) => {
      alert(`에러가 발생했습니다: ${error.message}`);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      alert('제목과 내용을 모두 입력해주세요.');
      return;
    }
    
    mutation.mutate({
      title: title.trim(),
      body: body.trim(),
      userId,
    });
  };

  return (
    <div className="page-layout">
      <div className="page-content">
        <h1>뮤테이션 (useMutation)</h1>
        
        <div className="explanation">
          <h2>📚 개념 설명</h2>
          <p>
            <code>useMutation</code>은 서버에 데이터를 생성, 수정, 삭제할 때 사용하는 훅입니다.
            POST, PUT, DELETE 등의 HTTP 메서드와 함께 사용됩니다.
          </p>
          
          <h3>주요 특징:</h3>
          <ul>
            <li><strong>수동 실행</strong>: 사용자 액션에 의해 트리거됨</li>
            <li><strong>상태 관리</strong>: isPending, isSuccess, isError 등 다양한 상태 제공</li>
            <li><strong>콜백 함수</strong>: onSuccess, onError 등으로 후속 처리 가능</li>
            <li><strong>캐시 업데이트</strong>: 성공 시 관련 쿼리 캐시 자동 갱신</li>
          </ul>
        </div>

        <div className="code-example">
          <h2>💻 코드 예제</h2>
          <pre>
{`// 뮤테이션 정의
const mutation = useMutation({
  mutationFn: createPost,
  onSuccess: (newPost) => {
    // 성공 시 캐시 업데이트
    queryClient.setQueryData(['posts'], (oldPosts) => 
      oldPosts ? [newPost, ...oldPosts] : [newPost]
    );
  },
  onError: (error) => {
    alert(\`에러: \${error.message}\`);
  },
});

// 사용
mutation.mutate({ title: '새 포스트', body: '내용', userId: 1 });`}
          </pre>
        </div>

        <div className="demo-section">
          <h2>🎮 실시간 데모</h2>
          <div className="status-info">
            <p><strong>뮤테이션 상태:</strong> 
              {mutation.isPending && '처리 중...'}
              {mutation.isSuccess && '성공!'}
              {mutation.isError && `에러: ${mutation.error?.message}`}
              {!mutation.isPending && !mutation.isSuccess && !mutation.isError && '대기 중'}
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="mutation-form">
            <div className="form-group">
              <label htmlFor="userId">User ID:</label>
              <input
                type="number"
                id="userId"
                value={userId}
                onChange={(e) => setUserId(Number(e.target.value))}
                min="1"
                max="10"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="title">제목:</label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="포스트 제목을 입력하세요"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="body">내용:</label>
              <textarea
                id="body"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="포스트 내용을 입력하세요"
                rows={4}
                required
              />
            </div>
            
            <button 
              type="submit" 
              disabled={mutation.isPending}
              className="submit-button"
            >
              {mutation.isPending ? '생성 중...' : '포스트 생성'}
            </button>
          </form>
        </div>

        <div className="tips">
          <h2>💡 팁</h2>
          <ul>
            <li>뮤테이션은 자동으로 실행되지 않습니다. 사용자가 버튼을 클릭하거나 폼을 제출할 때 실행됩니다</li>
            <li>onSuccess 콜백에서 캐시를 업데이트하면 UI가 즉시 반영됩니다</li>
            <li>isPending 상태를 사용하여 중복 제출을 방지할 수 있습니다</li>
            <li>실제로는 JSONPlaceholder API이므로 서버에 저장되지 않지만, 캐시는 업데이트됩니다</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Mutation;
