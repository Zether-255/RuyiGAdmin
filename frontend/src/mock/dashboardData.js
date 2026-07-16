/**
 * 凌霄管理系统 — 仪表盘 Mock 数据
 */

export const statCards = [
  { key: 'projects', title: '项目总数', value: '156', change: '+18.2%', trend: 'up', icon: '📁', color: 'purple' },
  { key: 'api_calls', title: '本月 API 调用', value: '2,840,156', change: '+24.7%', trend: 'up', icon: '⚡', color: 'cyan' },
  { key: 'storage', title: '存储用量', value: '856 GB', change: '+5.3%', trend: 'up', icon: '💾', color: 'blue' },
  { key: 'active_agents', title: '活跃 AI Agent', value: '28', change: '-4.2%', trend: 'down', icon: '🤖', color: 'orange' },
];

export const monthlyRevenue = [
  { month: '1月', revenue: 102 }, { month: '2月', revenue: 87 },
  { month: '3月', revenue: 120 }, { month: '4月', revenue: 108 },
  { month: '5月', revenue: 135 }, { month: '6月', revenue: 158 },
  { month: '7月', revenue: 172 }, { month: '8月', revenue: 149 },
  { month: '9月', revenue: 183 }, { month: '10月', revenue: 166 },
  { month: '11月', revenue: 195 }, { month: '12月', revenue: 228 },
];

export const recentLogs = [
  { id: 'LOG-001', user: '陈星宇', action: '部署云函数上线', module: '函数计算', status: 'completed', time: '5分钟前' },
  { id: 'LOG-002', user: '林晓涵', action: '更新 API 网关配置', module: 'API 网关', status: 'completed', time: '18分钟前' },
  { id: 'LOG-003', user: '何明哲', action: '创建向量数据库索引', module: '向量数据库', status: 'processing', time: '32分钟前' },
  { id: 'LOG-004', user: '孙雨琪', action: '修改知识库权限策略', module: '知识库', status: 'completed', time: '1小时前' },
  { id: 'LOG-005', user: '周子豪', action: '部署大模型微调任务', module: '模型训练', status: 'pending', time: '2小时前' },
  { id: 'LOG-006', user: '吴思源', action: '配置 CDN 缓存规则', module: 'CDN', status: 'completed', time: '3小时前' },
  { id: 'LOG-007', user: '赵若彤', action: '回滚数据库迁移', module: '数据库', status: 'refunded', time: '6小时前' },
];

export const systemStatus = [
  { name: 'GPU 使用率', value: 72, unit: '%', color: 'purple' },
  { name: 'CPU 使用率', value: 45, unit: '%', color: 'cyan' },
  { name: '内存使用率', value: 68, unit: '%', color: 'blue' },
  { name: 'API 并发数', value: 156, unit: 'req/s', color: 'orange' },
];

export const currentUser = {
  name: '陈星宇',
  role: '系统管理员',
  avatar: null,
};

export const quickActions = [
  { key: 'deploy', icon: '🚀', label: '一键部署', color: 'purple' },
  { key: 'knowledge', icon: '📚', label: '知识库', color: 'cyan' },
  { key: 'model', icon: '🧠', label: '模型管理', color: 'blue' },
  { key: 'monitor', icon: '📡', label: '实时监控', color: 'orange' },
];
