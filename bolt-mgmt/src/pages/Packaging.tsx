import { useState } from 'react';

const statCards = [
  { icon: '📦', color: 'blue' as const, value: '8,640件', label: '今日包装' },
  { icon: '✅', color: 'green' as const, value: '99.8%', label: '装袋合格率' },
  { icon: '🔢', color: 'orange' as const, value: '1,245', label: '当前计数' },
  { icon: '⚠️', color: 'red' as const, value: '1件', label: '封口异常' },
];

const countingData = [
  { batchNo: 'JS-20260616-001', spec: 'M10', method: '光电计数', expected: 500, actual: 500, diff: 0, device: '光电计数器A1', operator: '王建国', time: '2026-06-16 08:30', status: '已完成' },
  { batchNo: 'JS-20260616-002', spec: 'M12', method: '称重计数', expected: 1000, actual: 1001, diff: 1, device: '称重台B2', operator: '李明', time: '2026-06-16 09:15', status: '已完成' },
  { batchNo: 'JS-20260616-003', spec: 'M16', method: '视觉计数', expected: 2000, actual: 1999, diff: -1, device: '视觉检测C3', operator: '张伟', time: '2026-06-16 10:00', status: '已完成' },
  { batchNo: 'JS-20260616-004', spec: 'M20', method: '光电计数', expected: 500, actual: 500, diff: 0, device: '光电计数器A2', operator: '赵磊', time: '2026-06-16 11:20', status: '计数中' },
  { batchNo: 'JS-20260616-005', spec: 'M8', method: '称重计数', expected: 1000, actual: 1000, diff: 0, device: '称重台B1', operator: '刘洋', time: '2026-06-16 13:45', status: '已完成' },
];

const baggingData = [
  { batchNo: 'ZD-20260616-001', spec: 'M10', bagSpec: '中袋500件', qtyPerBag: 500, bagCount: 10, netWeight: 12.50, grossWeight: 12.80, label: 'M10×1.5 等级8.8', sealCheck: '合格', operator: '王建国', time: '2026-06-16 08:30', status: '已完成' },
  { batchNo: 'ZD-20260616-002', spec: 'M12', bagSpec: '大袋1000件', qtyPerBag: 1000, bagCount: 5, netWeight: 24.80, grossWeight: 25.20, label: 'M12×1.75 等级8.8', sealCheck: '合格', operator: '李明', time: '2026-06-16 09:15', status: '已完成' },
  { batchNo: 'ZD-20260616-003', spec: 'M8', bagSpec: '小袋100件', qtyPerBag: 100, bagCount: 20, netWeight: 2.40, grossWeight: 2.55, label: 'M8×1.25 等级8.8', sealCheck: '不合格', operator: '张伟', time: '2026-06-16 10:00', status: '异常' },
  { batchNo: 'ZD-20260616-004', spec: 'M16', bagSpec: '中袋500件', qtyPerBag: 500, bagCount: 8, netWeight: 30.60, grossWeight: 31.10, label: 'M16×2.0 等级10.9', sealCheck: '合格', operator: '赵磊', time: '2026-06-16 11:20', status: '已完成' },
  { batchNo: 'ZD-20260616-005', spec: 'M20', bagSpec: '大袋1000件', qtyPerBag: 1000, bagCount: 3, netWeight: 48.00, grossWeight: 48.60, label: 'M20×2.5 等级10.9', sealCheck: '合格', operator: '刘洋', time: '2026-06-16 13:45', status: '包装中' },
];

const statusBadge = (status: string) => {
  if (status === '已完成') return 'badge-success';
  if (status === '计数中' || status === '包装中') return 'badge-info';
  if (status === '异常') return 'badge-danger';
  return 'badge-gray';
};

const diffBadge = (diff: number) => {
  if (diff === 0) return 'badge-success';
  return 'badge-warning';
};

const tabs = ['自动计数', '螺栓装袋'];

const Packaging: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="page-header">
        <h2>包装计数</h2>
        <p>自动计数与螺栓装袋管理</p>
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
          <div className="card-title">自动计数记录</div>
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
                <th>计数方式</th>
                <th>应计数</th>
                <th>实计数</th>
                <th>差异</th>
                <th>计数设备</th>
                <th>操作员</th>
                <th>计数时间</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {countingData.map((row) => (
                <tr key={row.batchNo}>
                  <td>{row.batchNo}</td>
                  <td>{row.spec}</td>
                  <td>{row.method}</td>
                  <td>{row.expected}</td>
                  <td>{row.actual}</td>
                  <td><span className={`badge ${diffBadge(row.diff)}`}>{row.diff === 0 ? '0' : (row.diff > 0 ? `+${row.diff}` : `${row.diff}`)}</span></td>
                  <td>{row.device}</td>
                  <td>{row.operator}</td>
                  <td>{row.time}</td>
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
          <div className="card-title">螺栓装袋记录</div>
          <div className="toolbar">
            <div className="toolbar-left">
              <button className="btn btn-primary">新增记录</button>
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>批次号</th>
                <th>规格</th>
                <th>袋规格</th>
                <th>每袋数量</th>
                <th>袋数/箱</th>
                <th>净重(kg)</th>
                <th>毛重(kg)</th>
                <th>标签信息</th>
                <th>封口检查</th>
                <th>操作员</th>
                <th>包装时间</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {baggingData.map((row) => (
                <tr key={row.batchNo}>
                  <td>{row.batchNo}</td>
                  <td>{row.spec}</td>
                  <td>{row.bagSpec}</td>
                  <td>{row.qtyPerBag}</td>
                  <td>{row.bagCount}</td>
                  <td>{row.netWeight}</td>
                  <td>{row.grossWeight}</td>
                  <td>{row.label}</td>
                  <td><span className={`badge ${row.sealCheck === '合格' ? 'badge-success' : 'badge-danger'}`}>{row.sealCheck}</span></td>
                  <td>{row.operator}</td>
                  <td>{row.time}</td>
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
            <div className="modal-title">新增自动计数记录</div>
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
                <label>计数方式</label>
                <select>
                  <option value="光电计数">光电计数</option>
                  <option value="称重计数">称重计数</option>
                  <option value="视觉计数">视觉计数</option>
                </select>
              </div>
              <div className="form-group">
                <label>应计数</label>
                <input type="number" placeholder="请输入应计数" />
              </div>
              <div className="form-group">
                <label>计数设备</label>
                <input type="text" placeholder="请输入计数设备" />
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

export default Packaging;
