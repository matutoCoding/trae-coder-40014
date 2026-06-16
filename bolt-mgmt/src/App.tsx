import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { navItems } from './utils/constants';
import { DataProvider } from './store/DataContext';
import Dashboard from './pages/Dashboard';
import Pickling from './pages/Pickling';
import ColdHeading from './pages/ColdHeading';
import ThreadRolling from './pages/ThreadRolling';
import HeatTreatment from './pages/HeatTreatment';
import Dacromet from './pages/Dacromet';
import TorqueTest from './pages/TorqueTest';
import Packaging from './pages/Packaging';
import './App.css';

function AppLayout() {
  const location = useLocation();
  const currentNav = navItems.find(item => item.path === location.pathname);

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h1>高强度螺栓</h1>
          <p>生产管理系统</p>
        </div>
        <nav className="sidebar-nav">
          {navItems.map(item => (
            <NavLink
              key={item.key}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-nav-item${isActive ? ' active' : ''}`
              }
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="main-area">
        <header className="header">
          <div className="header-title">{currentNav?.label ?? '生产总览'}</div>
          <div className="header-actions">
            <div className="header-user">
              <div className="header-avatar">管</div>
              <span>管理员</span>
            </div>
          </div>
        </header>
        <main className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/pickling" element={<Pickling />} />
            <Route path="/cold-heading" element={<ColdHeading />} />
            <Route path="/thread-rolling" element={<ThreadRolling />} />
            <Route path="/heat-treatment" element={<HeatTreatment />} />
            <Route path="/dacromet" element={<Dacromet />} />
            <Route path="/torque-test" element={<TorqueTest />} />
            <Route path="/packaging" element={<Packaging />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <DataProvider>
        <AppLayout />
      </DataProvider>
    </BrowserRouter>
  );
}

export default App;
