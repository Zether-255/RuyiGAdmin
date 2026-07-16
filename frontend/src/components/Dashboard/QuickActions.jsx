import { quickActions } from '../../mock/dashboardData';
import './QuickActions.css';

export default function QuickActions() {
  return (
    <div className="quick-actions glass-panel">
      <h3 className="quick-actions-title">⚡ 快捷操作</h3>
      <div className="quick-actions-grid">
        {quickActions.map(item => (
          <button key={item.key} className={`quick-action-btn ${item.color}`}>
            <span className="quick-action-icon">{item.icon}</span>
            <span className="quick-action-label">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
