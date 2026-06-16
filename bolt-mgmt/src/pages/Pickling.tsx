import { useState } from 'react';

const statCards = [
  { icon: '🧪', color: 'blue' as const, value: '2,450kg', label: '今日处理' },
  { icon: '✅', color: 'green' as const, value: '97.8%', label: '退火合格率' },
  { icon: '⚙️', color: 'orange' as const, value: '5', label: '在处理批次' },
  { icon: '⚠️', color: 'red' as const, value: '1', label: '异常批次' },
];

const annealingData = [
  { batchNo: 'SA-20260616-001', steel: '10.9级', diameter: 8.0, temp: 720, time: 6, hardnessBefore: 92, hardnessAfter: 62, grade: '4级', status: '合格' },
  { batchNo: 'SA-20260616-002', steel: '8.8级', diameter: 10.0, temp: 710, time: 5.5, hardnessBefore: 88, hardnessAfter: 58, grade: '3级', status: '合格' },
  { batchNo: 'SA-20260616-003', steel: '12.9级', diameter: 6.0, temp: 730, time: 7, hardnessBefore: 95, hardnessAfter: 65, grade: '5级', status: '退火中' },
  { batchNo: 'SA-20260615-012', steel: '10.9级', diameter: 12.0, temp: 720, time: 6, hardnessBefore: 90, hardnessAfter: 60, grade: '4级', status: '合格' },
  { batchNo: 'SA-20260615-011', steel: '8.8级', diameter: 14.0, temp: 715, time: 5, hardnessBefore: 85, hardnessAfter: 70, grade: '2级', status: '不合格' },
];

const picklingData = [
  { batchNo: 'PK-20260616-001', steel: '10.9级', diameter: 8.0, acidType: '盐酸', concentration: 15.0, time: 25, operator: '张伟', status: '已完成' },
  { batchNo: 'PK-20260616-002', steel: '8.8级', diameter: 10.0, acidType: '硫酸', concentration: 12.0, time: 30, operator: '李强', status: '处理中' },
  { batchNo: 'PK-20260616-003', steel: '12.9级', diameter: 6.0, acidType: '盐酸', concentration: 15.5, time: 20, operator: '王磊', status: '已完成' },
  { batchNo: 'PK-20260615-008', steel: '10.9级', diameter: 12.0, acidType: '硫酸', concentration: 11.5, time: 35, operator: '赵敏', status: '异常' },
];

const statusBadge = (status: string) => {
  if (status === '合格' || status === '已完成') return 'badge-success';
  if (status === '不合格' || status === '异常') return 'badge-danger';
  if (status === '退火中' || status === '处理中') return 'badge-info';
  return 'badge-gray';
};

const Pickling: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="page-header">
        <h2>盘条酸洗</h2>
        <p>盘条酸洗与球化退火工艺管理</p>
      </div>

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

      <div className="section-tabs">
        <button
          className={`section-tab${activeTab === 0 ? ' active' : ''}`}
          onClick={() => setActiveTab(0)}
        >
          盘条球化退火
        </button>
        <button
          className={`section-tab${activeTab === 1 ? ' active' : ''}`}
          onClick={() => setActiveTab(1)}
        >
          酸洗处理
        </button>
      </div>

      {activeTab === 0 && (
        <div className="card">
          <div className="toolbar">
            <div className="toolbar-left">
              <button className="btn btn-primary" onClick={() => setShowModal(true)}>新增记录</button>
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>批次号</th>
                <th>钢种</th>
                <th>线径(mm)</th>
                <th>退火温度(°C)</th>
                <th>退火时间(h)</th>
                <th>硬度(退火前)</th>
                <th>硬度(退火后)</th>
                <th>球化等级</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {annealingData.map((row) => (
                <tr key={row.batchNo}>
                  <td>{row.batchNo}</td>
                  <td>{row.steel}</td>
                  <td>{row.diameter}</td>
                  <td>{row.temp}</td>
                  <td>{row.time}</td>
                  <td>{row.hardnessBefore}</td>
                  <td>{row.hardnessAfter}</td>
                  <td>{row.grade}</td>
                  <td><span className={`badge ${statusBadge(row.status)}`}>{row.status}</span></td>
                  <td>
                    <button className="btn btn-sm btn-outline">详情</button>
                    <button className="btn btn-sm btn-danger" style={{ marginLeft: 6 }}>删除</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 1 && (
        <div className="card">
          <div className="toolbar">
            <div className="toolbar-left">
              <button className="btn btn-primary">新增记录</button>
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>批次号</th>
                <th>钢种</th>
                <th>线径(mm)</th>
                <th>酸液类型</th>
                <th>酸液浓度(%)</th>
                <th>酸洗时间(min)</th>
                <th>操作员</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {picklingData.map((row) => (
                <tr key={row.batchNo}>
                  <td>{row.batchNo}</td>
                  <td>{row.steel}</td>
                  <td>{row.diameter}</td>
                  <td>{row.acidType}</td>
                  <td>{row.concentration}</td>
                  <td>{row.time}</td>
                  <td>{row.operator}</td>
                  <td><span className={`badge ${statusBadge(row.status)}`}>{row.status}</span></td>
                  <td>
                    <button className="btn btn-sm btn-outline">详情</button>
                    <button className="btn btn-sm btn-danger" style={{ marginLeft: 6 }}>删除</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">新增球化退火记录</div>
            <div className="form-grid">
              <div className="form-group">
                <label>批次号</label>
                <input type="text" placeholder="请输入批次号" />
              </div>
              <div className="form-group">
                <label>钢种</label>
                <select>
                  <option value="10.9级">10.9级</option>
                  <option value="8.8级">8.8级</option>
                  <option value="12.9级">12.9级</option>
                </select>
              </div>
              <div className="form-group">
                <label>线径</label>
                <input type="number" placeholder="请输入线径" />
              </div>
              <div className="form-group">
                <label>退火温度</label>
                <input type="number" placeholder="请输入退火温度" />
              </div>
              <div className="form-group">
                <label>退火时间</label>
                <input type="number" placeholder="请输入退火时间" />
              </div>
              <div className="form-group">
                <label>冷却方式</label>
                <select>
                  <option value="炉冷">炉冷</option>
                  <option value="空冷">空冷</option>
                  <option value="风冷">风冷</option>
                </select>
              </div>
              <div className="form-group">
                <label>酸液类型</label>
                <input type="text" placeholder="请输入酸液类型" />
              </div>
              <div className="form-group">
                <label>酸液浓度</label>
                <input type="number" placeholder="请输入酸液浓度" />
              </div>
              <div className="form-group">
                <label>操作员</label>
                <input type="text" placeholder="请输入操作员" />
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>取消</button>
              <button className="btn btn-primary" onClick={() => setShowModal(false)}>保存</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Pickling;
