import React from 'react';
import './PageLayout.css';

const Home: React.FC = () => {
  return (
    <div className="page-layout home-special">
      <div className="page-content">
        <h1>TanStack Query 학습 프로젝트</h1>
        <p className="subtitle">
          React에서 서버 상태 관리를 위한 강력한 라이브러리
        </p>
        
        <div className="features">
          <div className="feature-card">
            <h3>🎯 기본 쿼리</h3>
            <p>useQuery 훅을 사용하여 데이터를 가져오고 캐싱하는 방법을 학습합니다.</p>
          </div>
          
          <div className="feature-card">
            <h3>🔑 QueryKey 마스터</h3>
            <p>TanStack Query의 핵심인 queryKey의 다양한 패턴과 조합 방식을 마스터합니다.</p>
          </div>
          
          <div className="feature-card">
            <h3>🔄 뮤테이션</h3>
            <p>useMutation 훅으로 서버에 데이터를 생성, 수정, 삭제하는 방법을 학습합니다.</p>
          </div>
          
          <div className="feature-card">
            <h3>♻️ 쿼리 무효화</h3>
            <p>invalidateQueries를 사용하여 캐시를 갱신하고 데이터를 최신 상태로 유지합니다.</p>
          </div>
          
          <div className="feature-card">
            <h3>⚡ 옵티미스틱 업데이트</h3>
            <p>사용자 경험을 향상시키기 위해 서버 응답을 기다리지 않고 UI를 즉시 업데이트합니다.</p>
          </div>
          
          <div className="feature-card">
            <h3>📜 무한 스크롤</h3>
            <p>useInfiniteQuery를 활용하여 대량의 데이터를 효율적으로 로드합니다.</p>
          </div>
        </div>
        
        <div className="getting-started">
          <h2>시작하기</h2>
          <p>왼쪽 네비게이션에서 원하는 주제를 선택하여 학습을 시작하세요!</p>
          <p>각 페이지에는 실제 코드 예제와 상세한 설명이 포함되어 있습니다.</p>
          
          <div className="extension-section">
            <h3>🛠️ Chrome 확장프로그램</h3>
            <p>TanStack Query DevTools를 브라우저에서 더 편리하게 사용하세요!</p>
            <a 
              href="https://chromewebstore.google.com/detail/tanstack-query-devtools/annajfchloimdhceglpgglpeepfghfai"
              target="_blank"
              rel="noopener noreferrer"
              className="extension-button"
            >
              <span className="extension-icon">🔧</span>
              Chrome Web Store에서 설치하기
            </a>
            <div className="extension-info">
              <small>
                💡 설치 후 개발자 도구(F12)에서 TanStack Query 탭을 확인하세요!
              </small>
            </div>
            
            <div className="setup-instructions">
              <h4>🔧 설정 방법</h4>
              <p>이 프로젝트는 이미 DevTools 설정이 완료되어 있습니다!</p>
              <div className="code-block">
                <pre>
{`// 이미 src/index.tsx에 설정됨
declare global {
  interface Window {
    __TANSTACK_QUERY_CLIENT__: QueryClient;
  }
}

window.__TANSTACK_QUERY_CLIENT__ = queryClient;`}
                </pre>
              </div>
              <p><strong>사용법:</strong> 확장프로그램 설치 → F12 개발자 도구 → TanStack Query 탭</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
