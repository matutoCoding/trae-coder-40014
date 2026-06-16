import { useState } from 'react';

const statCards = [
  { icon: '🔩', color: 'blue' as const, value: '4,320件', label: '今日加工' },
  { icon: '✅', color: 'green' as const, value: '98.5%', label: '螺纹合格率' },
  { icon: '⚙️', color: 'orange' as const, value: 'R-08', label: '当前搓丝模' },
  { icon: '⚠️', color: 'red' as const, value: '4件', label: '通止规异常' },
];

const threadData = [
  { batchNo: 'TR-20260616-001', spec: 'M10', threadSpec: 'M10×1.5', pitch: 1.5, threadLen: 26, method: '搓丝', moldNo: 'R-08', speed: 45, force: 28, goGauge: '合格', noGoGauge: '合格', pitchDev: 3, status: '已完成' },
  { batchNo: 'TR-20260616-002', spec: 'M12', threadSpec: 'M12×1.75', pitch: 1.75, threadLen: 30, method: '滚丝', moldNo: 'R-12', speed: 38, force: 35, goGauge: '合格', noGoGauge: '合格', pitchDev: 5, status: '已完成' },
  { batchNo: 'TR-20260616-003', spec: 'M16', threadSpec: 'M16×2.0', pitch: 2.0, threadLen: 38, method: '搓丝', moldNo: 'R-16', speed: 32, force: 52, goGauge: '合格', noGoGauge: '不合格', pitchDev: 12, status: '异常' },
  { batchNo: 'TR-20260616-004', spec: 'M8', threadSpec: 'M8×1.25', pitch: 1.25, threadLen: 22, method: '搓丝', moldNo: 'R-08', speed: 50, force: 22, goGauge: '合格', noGoGauge: '合格', pitchDev: 2, status: '生产中' },
  { batchNo: 'TR-20260616-005', spec: 'M20', threadSpec: 'M20×2.5', pitch: 2.5, threadLen: 46, method: '滚丝', moldNo: 'R-20', speed: 28, force: 68, goGauge: '合格', noGoGauge: '合格', pitchDev: 6, status: '已完成' },
];

const gaugeData = [
  { batchNo: 'TR-20260616-001', spec: 'M10', threadSpec: 'M10×1.5', goResult: '通过', noGoResult: '不通过', inspector: '张伟', time: '2026-06-16 09:30', judgment: '合格' },
  { batchNo: 'TR-20260616-002', spec: 'M12', threadSpec: 'M12×1.75', goResult: '通过', noGoResult: '不通过', inspector: '李强', time: '2026-06-16 10:15', judgment: '合格' },
  { batchNo: 'TR-20260616-003', spec: 'M16', threadSpec: 'M16×2.0', goResult: '通过', noGoResult: '通过', inspector: '王磊', time: '2026-06-16 11:00', judgment: '不合格' },
  { batchNo: 'TR-20260616-005', spec: 'M20', threadSpec: 'M20×2.5', goResult: '通过', noGoResult: '不通过', inspector: '赵敏', time: '2026-06-16 14:20', judgment: '合格' },
];

const gaugeBadge = (val: string) => val === '合格' || val === '通过' ? 'badge-success' : 'badge-danger';

const statusBadge = (status: string) => {
  if (status === '已完成' || status === '合格') return 'badge-success';
  if (status === '异常' || status === '不合格') return 'badge-danger';
  if (status === '生产中') return 'badge-info';
  return 'badge-gray';
};

const ThreadRolling: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="page-header">
        <h2>搓丝滚丝</h2>
        <p>搓丝螺纹加工工艺管理</p>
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
          搓丝螺纹加工
        </button>
        <button
          className={`section-tab${activeTab === 1 ? ' active' : ''}`}
          onClick={() => setActiveTab(1)}
        >
          通止规检测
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
                <th>规格</th>
                <th>螺纹规格</th>
                <th>螺距(mm)</th>
                <th>螺纹长度(mm)</th>
                <th>搓丝方式</th>
                <th>模具编号</th>
                <th>搓丝速度(r/min)</th>
                <th>搓丝力(kN)</th>
                <th>通规</th>
                <th>止规</th>
                <th>螺距偏差(μm)</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {threadData.map((row) => (
                <tr key={row.batchNo}>
                  <td>{row.batchNo}</td>
                  <td>{row.spec}</td>
                  <td>{row.threadSpec}</td>
                  <td>{row.pitch}</td>
                  <td>{row.threadLen}</td>
                  <td>{row.method}</td>
                  <td>{row.moldNo}</td>
                  <td>{row.speed}</td>
                  <td>{row.force}</td>
                  <td><span className={`badge ${gaugeBadge(row.goGauge)}`}>{row.goGauge}</span></td>
                  <td><span className={`badge ${gaugeBadge(row.noGoGauge)}`}>{row.noGoGauge}</span></td>
                  <td>{row.pitchDev}</td>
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
              <button className="btn btn-primary">新增检测</button>
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>批次号</th>
                <th>规格</th>
                <th>螺纹规格</th>
                <th>通规结果</th>
                <th>止规结果</th>
                <th>检测员</th>
                <th>检测时间</th>
                <th>判定</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {gaugeData.map((row) => (
                <tr key={row.batchNo}>
                  <td>{row.batchNo}</td>
                  <td>{row.spec}</td>
                  <td>{row.threadSpec}</td>
                  <td><span className={`badge ${gaugeBadge(row.goResult)}`}>{row.goResult}</span></td>
                  <td><span className={`badge ${gaugeBadge(row.noGoResult)}`}>{row.noGoResult}</span></td>
                  <td>{row.inspector}</td>
                  <td>{row.time}</td>
                  <td><span className={`badge ${statusBadge(row.judgment)}`}>{row.judgment}</span></td>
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
            <div className="modal-title">新增搓丝螺纹加工记录</div>
            <div className="form-grid">
              <div className="form-group">
                <label>批次号</label>
                <input type="text" placeholder="请输入批次号" />
              </div>
              <div className="form-group">
                <label>规格</label>
                <select>
                  <option value="M8">M8</option>
                  <option value="M10">M10</option>
                  <option value="M12">M12</option>
                  <option value="M14">M14</option>
                  <option value="M16">M16</option>
                  <option value="M20">M20</option>
                  <option value="M24">M24</option>
                </select>
              </div>
              <div className="form-group">
                <label>螺纹规格</label>
                <input type="text" placeholder="请输入螺纹规格" />
              </div>
              <div className="form-group">
                <label>螺距</label>
                <input type="number" placeholder="请输入螺距" />
              </div>
              <div className="form-group">
                <label>螺纹长度</label>
                <input type="number" placeholder="请输入螺纹长度" />
              </div>
              <div className="form-group">
                <label>搓丝方式</label>
                <select>
                  <option value="搓丝">搓丝</option>
                  <option value="滚丝">滚丝</option>
                </select>
              </div>
              <div className="form-group">
                <label>模具编号</label>
                <input type="text" placeholder="请输入模具编号" />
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

export default ThreadRolling;
