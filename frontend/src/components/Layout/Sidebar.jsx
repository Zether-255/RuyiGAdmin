import './Sidebar.css';

const menuItems = [
  { key: 'dashboard', icon: '⊞', label: '仪表盘', active: true },
  { key: 'projects', icon: '📁', label: '项目管理' },
  { key: 'agents', icon: '🤖', label: 'AI Agent' },
  { key: 'knowledge', icon: '📚', label: '知识库管理' },
  { key: 'api', icon: '⚡', label: 'API 网关' },
  { key: 'analytics', icon: '📊', label: '数据分析' },
  { key: 'settings', icon: '⚙️', label: '系统设置' },
];

export default function Sidebar({ collapsed }) {
  return (
    <div className={`sidebar${collapsed ? ' collapsed' : ''}`}>
      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <div
            key={item.key}
            className={`sidebar-item${item.active ? ' active' : ''}`}
            title={collapsed ? item.label : undefined}
          >
            <span className="sidebar-item-icon">{item.icon}</span>
            {!collapsed && <span className="sidebar-item-label">{item.label}</span>}
            {item.active && !collapsed && <span className="sidebar-item-dot" />}
          </div>
        ))}
      </nav>

      {!collapsed && (
        <div className="sidebar-footer">
          <div className="sidebar-footer-line" />
          <div className="sidebar-footer-text">
            <span>凌霄 · 志存高远</span>
          </div>
        </div>
      )}
    </div>
  );
}
