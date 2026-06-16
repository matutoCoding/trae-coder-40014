import { useState } from 'react';

const statCards = [
  { icon: '🔍', color: 'blue' as const, value: '1,280件', label: '今日检测' },
  { icon: '✅', color: 'green' as const, value: '97.6%', label: '综合合格率' },
  { icon: '⚡', color: 'orange' as const, value: '3件', label: '楔负载异常' },
  { icon: '📐', color: 'red' as const, value: '±0.02', label: '扭矩系数偏差' },
];

const threadGaugeData = [
  { batchNo: 'TG-20260616-001', spec: 'M10', threadSpec: 'M10×1.5', goResult: '合格', nogoResult: '合格', inspector: '王建国', inspectTime: '2026-06-16 08:30', judgment: '合格' },
  { batchNo: 'TG-20260616-002', spec: 'M12', threadSpec: 'M12×1.75', goResult: '合格', nogoResult: '合格', inspector: '李明', inspectTime: '2026-06-16 09:15', judgment: '合格' },
  { batchNo: 'TG-20260616-003', spec: 'M16', threadSpec: 'M16×2.0', goResult: '合格', nogoResult: '不合格', inspector: '张伟', inspectTime: '2026-06-16 10:00', judgment: '不合格' },
  { batchNo: 'TG-20260616-004', spec: 'M20', threadSpec: 'M20×2.5', goResult: '合格', nogoResult: '合格', inspector: '王建国', inspectTime: '2026-06-16 11:20', judgment: '合格' },
  { batchNo: 'TG-20260616-005', spec: 'M8', threadSpec: 'M8×1.25', goResult: '不合格', nogoResult: '合格', inspector: '赵磊', inspectTime: '2026-06-16 13:45', judgment: '不合格' },
];

const proofLoadData = [
  { batchNo: 'PL-20260616-001', spec: 'M10', threadSpec: 'M10×1.5', proofLoad: 30.1, standardLoad: 28.4, holdTime: 15, permanentDeform: 0.02, inspector: '王建国', inspectTime: '2026-06-16 09:00', result: '合格' },
  { batchNo: 'PL-20260616-002', spec: 'M12', threadSpec: 'M12×1.75', proofLoad: 44.4, standardLoad: 42.0, holdTime: 15, permanentDeform: 0.03, inspector: '李明', inspectTime: '2026-06-16 10:30', result: '合格' },
  { batchNo: 'PL-20260616-003', spec: 'M16', threadSpec: 'M16×2.0', proofLoad: 83.4, standardLoad: 79.6, holdTime: 15, permanentDeform: 0.05, inspector: '张伟', inspectTime: '2026-06-16 11:45', result: '合格' },
  { batchNo: 'PL-20260616-004', spec: 'M20', threadSpec: 'M20×2.5', proofLoad: 133.0, standardLoad: 126.0, holdTime: 15, permanentDeform: 0.08, inspector: '赵磊', inspectTime: '2026-06-16 14:00', result: '不合格' },
];

const wedgeLoadData = [
  { batchNo: 'WL-20260616-001', spec: 'M10', wedgeLoad: 46.2, wedgeAngle: 6, standardLoad: 40.8, fracturePos: '杆部', inspector: '王建国', inspectTime: '2026-06-16 09:30', result: '合格' },
  { batchNo: 'WL-20260616-002', spec: 'M12', wedgeLoad: 67.8, wedgeAngle: 6, standardLoad: 60.4, fracturePos: '杆部', inspector: '李明', inspectTime: '2026-06-16 10:45', result: '合格' },
  { batchNo: 'WL-20260616-003', spec: 'M16', wedgeLoad: 120.5, wedgeAngle: 10, standardLoad: 114.0, fracturePos: '螺纹', inspector: '张伟', inspectTime: '2026-06-16 12:00', result: '不合格' },
  { batchNo: 'WL-20260616-004', spec: 'M20', wedgeLoad: 193.0, wedgeAngle: 10, standardLoad: 181.0, fracturePos: '杆部', inspector: '赵磊', inspectTime: '2026-06-16 14:30', result: '合格' },
];

const torqueCoeffData = [
  { batchNo: 'TC-20260616-001', spec: 'M10', torqueValue: 48.5, torqueCoeff: 0.128, frictionCoeff: 0.12, axialForce: 38.0, standardRange: '0.11~0.16', inspector: '王建国', inspectTime: '2026-06-16 09:00', result: '合格' },
  { batchNo: 'TC-20260616-002', spec: 'M12', torqueValue: 84.2, torqueCoeff: 0.135, frictionCoeff: 0.13, axialForce: 54.5, standardRange: '0.11~0.16', inspector: '李明', inspectTime: '2026-06-16 10:30', result: '合格' },
  { batchNo: 'TC-20260616-003', spec: 'M16', torqueValue: 210.0, torqueCoeff: 0.142, frictionCoeff: 0.14, axialForce: 102.0, standardRange: '0.11~0.16', inspector: '张伟', inspectTime: '2026-06-16 11:45', result: '合格' },
  { batchNo: 'TC-20260616-004', spec: 'M20', torqueValue: 410.5, torqueCoeff: 0.175, frictionCoeff: 0.17, axialForce: 156.0, standardRange: '0.11~0.16', inspector: '赵磊', inspectTime: '2026-06-16 14:00', result: '不合格' },
];

const resultBadge = (result: string) => result === '合格' ? 'badge-success' : 'badge-danger';

const tabs = ['螺纹通止规', '保证载荷试验', '楔负载试验', '扭矩系数检测'];

const TorqueTest: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="page-header">
        <h2>扭矩检测</h2>
        <p>螺纹检测与力学性能测试管理</p>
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
          <div className="card-title">螺纹通止规检测记录</div>
          <div className="toolbar">
            <div className="toolbar-left">
              <button className="btn btn-primary" onClick={() => setShowModal(true)}>新增检测</button>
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
              {threadGaugeData.map((row) => (
                <tr key={row.batchNo}>
                  <td>{row.batchNo}</td>
                  <td>{row.spec}</td>
                  <td>{row.threadSpec}</td>
                  <td><span className={`badge ${resultBadge(row.goResult)}`}>{row.goResult}</span></td>
                  <td><span className={`badge ${resultBadge(row.nogoResult)}`}>{row.nogoResult}</span></td>
                  <td>{row.inspector}</td>
                  <td>{row.inspectTime}</td>
                  <td><span className={`badge ${resultBadge(row.judgment)}`}>{row.judgment}</span></td>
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
          <div className="card-title">保证载荷试验记录</div>
          <div className="toolbar">
            <div className="toolbar-left">
              <button className="btn btn-primary">新增试验</button>
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>批次号</th>
                <th>规格</th>
                <th>螺纹规格</th>
                <th>保证载荷(kN)</th>
                <th>标准载荷(kN)</th>
                <th>载荷保持时间(s)</th>
                <th>永久变形(mm)</th>
                <th>检测员</th>
                <th>检测时间</th>
                <th>结果</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {proofLoadData.map((row) => (
                <tr key={row.batchNo}>
                  <td>{row.batchNo}</td>
                  <td>{row.spec}</td>
                  <td>{row.threadSpec}</td>
                  <td>{row.proofLoad}</td>
                  <td>{row.standardLoad}</td>
                  <td>{row.holdTime}</td>
                  <td>{row.permanentDeform}</td>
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

      {activeTab === 2 && (
        <div className="card">
          <div className="card-title">楔负载试验记录</div>
          <div className="toolbar">
            <div className="toolbar-left">
              <button className="btn btn-primary">新增试验</button>
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>批次号</th>
                <th>规格</th>
                <th>楔负载(kN)</th>
                <th>楔角(°)</th>
                <th>标准载荷(kN)</th>
                <th>断裂位置</th>
                <th>检测员</th>
                <th>检测时间</th>
                <th>结果</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {wedgeLoadData.map((row) => (
                <tr key={row.batchNo}>
                  <td>{row.batchNo}</td>
                  <td>{row.spec}</td>
                  <td>{row.wedgeLoad}</td>
                  <td>{row.wedgeAngle}</td>
                  <td>{row.standardLoad}</td>
                  <td>{row.fracturePos}</td>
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

      {activeTab === 3 && (
        <div className="card">
          <div className="card-title">扭矩系数检测记录</div>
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
                <th>扭矩值(N·m)</th>
                <th>扭矩系数</th>
                <th>摩擦系数</th>
                <th>轴力(kN)</th>
                <th>标准系数范围</th>
                <th>检测员</th>
                <th>检测时间</th>
                <th>结果</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {torqueCoeffData.map((row) => (
                <tr key={row.batchNo}>
                  <td>{row.batchNo}</td>
                  <td>{row.spec}</td>
                  <td>{row.torqueValue}</td>
                  <td>{row.torqueCoeff}</td>
                  <td>{row.frictionCoeff}</td>
                  <td>{row.axialForce}</td>
                  <td>{row.standardRange}</td>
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
            <div className="modal-title">新增螺纹通止规检测</div>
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
                <label>通规结果</label>
                <select>
                  <option value="合格">合格</option>
                  <option value="不合格">不合格</option>
                </select>
              </div>
              <div className="form-group">
                <label>止规结果</label>
                <select>
                  <option value="合格">合格</option>
                  <option value="不合格">不合格</option>
                </select>
              </div>
              <div className="form-group">
                <label>检测员</label>
                <input type="text" placeholder="请输入检测员" />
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

export default TorqueTest;
