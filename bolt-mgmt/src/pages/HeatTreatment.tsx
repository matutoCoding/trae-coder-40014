import { useState } from 'react';

const statCards = [
  { icon: '🔥', color: 'blue' as const, value: '3,860件', label: '今日处理' },
  { icon: '✅', color: 'green' as const, value: '97.3%', label: '硬度合格率' },
  { icon: '🏭', color: 'orange' as const, value: 'H-15', label: '当前炉次' },
  { icon: '⚠️', color: 'red' as const, value: '8件', label: '返工件数' },
];

const heatTreatmentData = [
  { batchNo: 'HT-20260616-001', spec: 'M12', quenchTemp: 870, quenchTime: 45, quenchMedium: '油', temperTemp: 420, temperTime: 90, cooling: '空冷', hrcBefore: 22, hrcAfter: 36, coreHrc: 33, surfaceHrc: 37, status: '已完成' },
  { batchNo: 'HT-20260616-002', spec: 'M16', quenchTemp: 880, quenchTime: 50, quenchMedium: '油', temperTemp: 450, temperTime: 100, cooling: '空冷', hrcBefore: 21, hrcAfter: 34, coreHrc: 31, surfaceHrc: 35, status: '已完成' },
  { batchNo: 'HT-20260616-003', spec: 'M20', quenchTemp: 900, quenchTime: 55, quenchMedium: '油', temperTemp: 480, temperTime: 110, cooling: '风冷', hrcBefore: 23, hrcAfter: 33, coreHrc: 30, surfaceHrc: 34, status: '处理中' },
  { batchNo: 'HT-20260616-004', spec: 'M10', quenchTemp: 860, quenchTime: 40, quenchMedium: '聚合物', temperTemp: 410, temperTime: 80, cooling: '空冷', hrcBefore: 20, hrcAfter: 38, coreHrc: 35, surfaceHrc: 39, status: '已完成' },
  { batchNo: 'HT-20260616-005', spec: 'M24', quenchTemp: 890, quenchTime: 60, quenchMedium: '油', temperTemp: 520, temperTime: 120, cooling: '空冷', hrcBefore: 24, hrcAfter: 32, coreHrc: 28, surfaceHrc: 33, status: '待检' },
];

const metallographicData = [
  { batchNo: 'HT-20260616-001', spec: 'M12', structure: '回火索氏体', decarburization: 0.05, coreHrc: 33, surfaceHrc: 37, inspector: '王建国', inspectTime: '2026-06-16 10:30', result: '合格' },
  { batchNo: 'HT-20260616-002', spec: 'M16', structure: '回火索氏体+少量铁素体', decarburization: 0.08, coreHrc: 31, surfaceHrc: 35, inspector: '李明', inspectTime: '2026-06-16 11:15', result: '合格' },
  { batchNo: 'HT-20260616-004', spec: 'M10', structure: '回火索氏体', decarburization: 0.03, coreHrc: 35, surfaceHrc: 39, inspector: '王建国', inspectTime: '2026-06-16 14:00', result: '合格' },
  { batchNo: 'HT-20260616-005', spec: 'M24', structure: '回火索氏体+贝氏体', decarburization: 0.07, coreHrc: 28, surfaceHrc: 33, inspector: '张伟', inspectTime: '2026-06-16 15:45', result: '不合格' },
];

const statusBadge = (status: string) => {
  if (status === '已完成') return 'badge-success';
  if (status === '处理中') return 'badge-info';
  if (status === '待检') return 'badge-warning';
  return 'badge-gray';
};

const resultBadge = (result: string) => result === '合格' ? 'badge-success' : 'badge-danger';

const tabs = ['调质热处理', '金相检测'];

const HeatTreatment: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="page-header">
        <h2>热处理</h2>
        <p>调质热处理工艺管理</p>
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
        {tabs.map((tab, idx) => (
          <button
            key={tab}
            className={`section-tab ${activeTab === idx ? 'active' : ''}`}
            onClick={() => setActiveTab(idx)}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 0 && (
        <div className="card">
          <div className="card-title">调质热处理记录</div>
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
                <th>淬火温度(°C)</th>
                <th>淬火时间(min)</th>
                <th>淬火介质</th>
                <th>回火温度(°C)</th>
                <th>回火时间(min)</th>
                <th>冷却方式</th>
                <th>硬度(处理前HRC)</th>
                <th>硬度(处理后HRC)</th>
                <th>芯部硬度(HRC)</th>
                <th>表面硬度(HRC)</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {heatTreatmentData.map((row) => (
                <tr key={row.batchNo}>
                  <td>{row.batchNo}</td>
                  <td>{row.spec}</td>
                  <td>{row.quenchTemp}</td>
                  <td>{row.quenchTime}</td>
                  <td>{row.quenchMedium}</td>
                  <td>{row.temperTemp}</td>
                  <td>{row.temperTime}</td>
                  <td>{row.cooling}</td>
                  <td>{row.hrcBefore}</td>
                  <td>{row.hrcAfter}</td>
                  <td>{row.coreHrc}</td>
                  <td>{row.surfaceHrc}</td>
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
          <div className="card-title">金相检测记录</div>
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
                <th>金相组织</th>
                <th>脱碳层深度(mm)</th>
                <th>芯部硬度(HRC)</th>
                <th>表面硬度(HRC)</th>
                <th>检测员</th>
                <th>检测时间</th>
                <th>判定</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {metallographicData.map((row) => (
                <tr key={row.batchNo}>
                  <td>{row.batchNo}</td>
                  <td>{row.spec}</td>
                  <td>{row.structure}</td>
                  <td>{row.decarburization}</td>
                  <td>{row.coreHrc}</td>
                  <td>{row.surfaceHrc}</td>
                  <td>{row.inspector}</td>
                  <td>{row.inspectTime}</td>
                  <td><span className={`badge ${resultBadge(row.result)}`}>{row.result}</span></td>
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
            <div className="modal-title">新增调质热处理记录</div>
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
                <label>淬火温度</label>
                <input type="number" placeholder="请输入淬火温度" />
              </div>
              <div className="form-group">
                <label>淬火时间</label>
                <input type="number" placeholder="请输入淬火时间" />
              </div>
              <div className="form-group">
                <label>淬火介质</label>
                <select>
                  <option value="油">油</option>
                  <option value="水">水</option>
                  <option value="聚合物">聚合物</option>
                </select>
              </div>
              <div className="form-group">
                <label>回火温度</label>
                <input type="number" placeholder="请输入回火温度" />
              </div>
              <div className="form-group">
                <label>回火时间</label>
                <input type="number" placeholder="请输入回火时间" />
              </div>
              <div className="form-group">
                <label>冷却方式</label>
                <select>
                  <option value="空冷">空冷</option>
                  <option value="风冷">风冷</option>
                  <option value="水冷">水冷</option>
                </select>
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

export default HeatTreatment;
