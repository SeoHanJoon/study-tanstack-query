import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import BasicQuery from './pages/BasicQuery';
import QueryKey from './pages/QueryKey';
import Mutation from './pages/Mutation';
import Invalidation from './pages/Invalidation';
import OptimisticUpdate from './pages/OptimisticUpdate';
import InfiniteQuery from './pages/InfiniteQuery';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/basic-query" element={<BasicQuery />} />
          <Route path="/query-key" element={<QueryKey />} />
          <Route path="/mutation" element={<Mutation />} />
          <Route path="/invalidation" element={<Invalidation />} />
          <Route path="/optimistic" element={<OptimisticUpdate />} />
          <Route path="/infinite-query" element={<InfiniteQuery />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
