import './StatusPanel.css';

export default function StatusPanel({ data }) {
  return (
    <div className="status-panel glass-panel">
      <h3 className="status-panel-title">⚡ 系统资源</h3>
      <div className="status-panel-list">
        {data.map(item => (
          <div key={item.name} className="status-item">
            <div className="status-item-header">
              <span className="status-item-name">{item.name}</span>
              <span className={`status-item-value ${item.color}`}>
                {item.value}{item.unit}
              </span>
            </div>
            <div className="status-bar-track">
              <div
                className={`status-bar-fill ${item.color}`}
                style={{ width: `${Math.min(item.value, 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
