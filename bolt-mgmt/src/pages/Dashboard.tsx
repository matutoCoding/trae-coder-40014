import { useNavigate } from 'react-router-dom';

const statCards = [
  { icon: '📈', color: 'blue' as const, value: '12,580', label: '今日产量' },
  { icon: '✅', color: 'green' as const, value: '98.6%', label: '合格率' },
  { icon: '⚙️', color: 'orange' as const, value: '3,240', label: '在制品' },
  { icon: '⚠️', color: 'red' as const, value: '2', label: '异常批次' },
];

const processNodes = [
  { icon: '🧪', color: '#3b82f6', label: '盘条酸洗', sub: '球化退火', route: '/pickling' },
  { icon: '⚙️', color: '#8b5cf6', label: '冷镦成型', sub: '头部成型', route: '/cold-heading' },
  { icon: '🔩', color: '#f59e0b', label: '搓丝滚丝', sub: '螺纹加工', route: '/thread-rolling' },
  { icon: '🔥', color: '#ef4444', label: '热处理', sub: '调质处理', route: '/heat-treatment' },
  { icon: '🛡️', color: '#06b6d4', label: '电镀达克罗', sub: '表面处理', route: '/dacromet' },
  { icon: '📐', color: '#10b981', label: '扭矩检测', sub: '质量检测', route: '/torque-test' },
  { icon: '📦', color: '#6366f1', label: '包装计数', sub: '成品包装', route: '/packaging' },
];

const barChartData = [
  { height: 65, color: '#3b82f6' },
  { height: 80, color: '#8b5cf6' },
  { height: 55, color: '#f59e0b' },
  { height: 90, color: '#ef4444' },
  { height: 70, color: '#06b6d4' },
  { height: 50, color: '#10b981' },
  { height: 75, color: '#6366f1' },
];

const recentRecords = [
  { batchNo: 'PC-20260616-001', spec: 'M12×80', process: '热处理', operator: '张伟', time: '10:30', status: '合格' },
  { batchNo: 'PC-20260616-002', spec: 'M16×100', process: '冷镦成型', operator: '李强', time: '09:15', status: '合格' },
  { batchNo: 'PC-20260615-018', spec: 'M20×120', process: '扭矩检测', operator: '王磊', time: '16:45', status: '不合格' },
  { batchNo: 'PC-20260615-017', spec: 'M10×60', process: '电镀达克罗', operator: '赵敏', time: '14:20', status: '合格' },
  { batchNo: 'PC-20260615-016', spec: 'M14×90', process: '搓丝滚丝', operator: '陈刚', time: '11:00', status: '合格' },
];

const qualificationRates = [
  { label: '盘条酸洗', rate: 99.2, color: '#3b82f6' },
  { label: '冷镦成型', rate: 98.8, color: '#8b5cf6' },
  { label: '搓丝滚丝', rate: 97.5, color: '#f59e0b' },
  { label: '热处理', rate: 99.0, color: '#ef4444' },
  { label: '电镀达克罗', rate: 98.3, color: '#06b6d4' },
  { label: '扭矩检测', rate: 99.5, color: '#10b981' },
  { label: '包装计数', rate: 99.9, color: '#6366f1' },
];

const statusBadge = (status: string) => {
  if (status === '合格') return 'badge-success';
  if (status === '不合格') return 'badge-danger';
  return 'badge-gray';
};

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <>
      <div className="stat-grid">
        {statCards.map((card) => (
          <div className="stat-card" key={card.label}>
            <div className={`stat-icon ${card.color}`}>{card.icon}</div>
            <div className="stat-info">
              <h3>{card.value}</h3>
              <p>{card.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-title">生产工艺流程</div>
        <div className="process-flow">
          {processNodes.map((node, idx) => (
            <span key={node.label} style={{ display: 'contents' }}>
              <div className="process-node" onClick={() => navigate(node.route)}>
                <div
                  className="process-node-icon"
                  style={{ borderColor: node.color, background: `${node.color}15` }}
                >
                  {node.icon}
                </div>
                <div className="process-node-label">{node.label}</div>
                <div className="process-node-sub">{node.sub}</div>
              </div>
              {idx < processNodes.length - 1 && (
                <div className="process-arrow">→</div>
              )}
            </span>
          ))}
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-title">各工序产量统计</div>
          <div className="mini-bar-chart">
            {barChartData.map((bar, idx) => (
              <div
                key={idx}
                className="mini-bar"
                style={{ height: `${bar.height}%`, background: bar.color }}
              />
            ))}
          </div>
          <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
            {processNodes.map((node) => (
              <div key={node.label} style={{ flex: 1, textAlign: 'center', fontSize: 11, color: '#64748b' }}>
                {node.label.slice(0, 2)}
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-title">近期生产记录</div>
          <table className="data-table">
            <thead>
              <tr>
                <th>批次号</th>
                <th>规格</th>
                <th>工序</th>
                <th>操作员</th>
                <th>时间</th>
                <th>状态</th>
              </tr>
            </thead>
            <tbody>
              {recentRecords.map((rec) => (
                <tr key={rec.batchNo}>
                  <td>{rec.batchNo}</td>
                  <td>{rec.spec}</td>
                  <td>{rec.process}</td>
                  <td>{rec.operator}</td>
                  <td>{rec.time}</td>
                  <td><span className={`badge ${statusBadge(rec.status)}`}>{rec.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="card-title">各工序合格率</div>
        {qualificationRates.map((item) => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', marginBottom: 12 }}>
            <div style={{ width: 90, fontSize: 13, color: '#334155', fontWeight: 500 }}>{item.label}</div>
            <div style={{ flex: 1, height: 20, background: '#f1f5f9', borderRadius: 10, overflow: 'hidden' }}>
              <div
                style={{
                  width: `${item.rate}%`,
                  height: '100%',
                  background: item.color,
                  borderRadius: 10,
                  transition: 'width 0.3s',
                }}
              />
            </div>
            <div style={{ width: 60, textAlign: 'right', fontSize: 13, fontWeight: 600, color: item.color }}>
              {item.rate}%
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Dashboard;
