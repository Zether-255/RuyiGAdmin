import { useEffect } from 'react';
import StatCard from './StatCard';
import BarChart from './BarChart';
import DataTable from './DataTable';
import QuickActions from './QuickActions';
import StatusPanel from './StatusPanel';
import { statCards, monthlyRevenue, recentLogs, systemStatus } from '../../mock/dashboardData';
import './Dashboard.css';

const logColumns = [
  { key: 'id', title: '编号' },
  { key: 'user', title: '操作人' },
  { key: 'action', title: '操作内容' },
  { key: 'module', title: '模块' },
  { key: 'status', title: '状态' },
  { key: 'time', title: '时间' },
];

export default function Dashboard() {
  useEffect(() => {
    function tick() {
      const now = new Date();
      const str = now.toLocaleString('zh-CN', {
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
      });
      const el = document.getElementById('header-time');
      if (el) el.textContent = str;
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="dashboard">
      {/* 欢迎横幅 */}
      <div className="dashboard-banner">
        <div className="banner-content">
          <h1 className="banner-greeting">
            <span className="banner-brand">凌霄</span> 欢迎回来
          </h1>
          <p className="banner-subtitle">
            跃迁 · 系统运行正常 · 今日 API 调用量 <span className="mono">156,832</span>
          </p>
        </div>
        <div className="banner-deco">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none" opacity="0.15">
            <circle cx="40" cy="40" r="38" stroke="var(--aurora-cyan)" strokeWidth="1" />
            <circle cx="40" cy="40" r="28" stroke="var(--aurora-cyan)" strokeWidth="0.5" strokeDasharray="4 4" />
            <circle cx="40" cy="40" r="18" stroke="var(--nebula-purple)" strokeWidth="0.5" />
            <path d="M40 22v36M22 40h36" stroke="var(--aurora-cyan)" strokeWidth="0.5" opacity="0.5" />
          </svg>
        </div>
      </div>

      {/* 统计卡片区 */}
      <div className="dashboard-stats">
        {statCards.map(({ key, ...card }) => (
          <StatCard key={key} {...card} />
        ))}
      </div>

      {/* 快捷操作 */}
      <div className="dashboard-quick">
        <QuickActions />
      </div>

      {/* 图表 + 状态区 */}
      <div className="dashboard-charts">
        <div className="charts-main">
          <BarChart data={monthlyRevenue} title="📊 月度营收趋势" />
        </div>
        <div className="charts-side">
          <StatusPanel data={systemStatus} />
        </div>
      </div>

      {/* 最近操作日志 */}
      <div className="dashboard-table">
        <DataTable title="📋 最近操作日志" columns={logColumns} data={recentLogs} />
      </div>
    </div>
  );
}
