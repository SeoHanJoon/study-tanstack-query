import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navigation.css';

const Navigation: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: '홈', description: '프로젝트 소개' },
    { path: '/basic-query', label: '기본 쿼리', description: 'useQuery 훅 사용법' },
    { path: '/query-key', label: 'QueryKey 마스터', description: '쿼리 키 패턴과 조합 방식' },
    { path: '/mutation', label: '뮤테이션', description: 'useMutation 훅으로 데이터 변경' },
    { path: '/invalidation', label: '쿼리 무효화', description: 'invalidateQueries로 캐시 갱신' },
    { path: '/optimistic', label: '옵티미스틱 업데이트', description: '사용자 경험 향상' },
    { path: '/infinite-query', label: '무한 스크롤', description: 'useInfiniteQuery 활용' },
  ];

  return (
    <nav className="navigation">
      <div className="nav-header">
        <h2>TanStack Query 학습</h2>
      </div>
      <ul className="nav-list">
        {navItems.map((item) => (
          <li key={item.path} className="nav-item">
            <Link
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
            >
              <span className="nav-label">{item.label}</span>
              <span className="nav-description">{item.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
