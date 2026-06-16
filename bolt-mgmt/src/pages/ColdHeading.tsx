import { useState } from 'react';

const statCards = [
  { icon: '🔧', color: 'blue' as const, value: '5,680件', label: '今日产量' },
  { icon: '✅', color: 'green' as const, value: '99.1%', label: '成型合格率' },
  { icon: '⚙️', color: 'orange' as const, value: '12#', label: '当前模具' },
  { icon: '⚠️', color: 'red' as const, value: '3件', label: '裂纹检出' },
];

const headingData = [
  { batchNo: 'CH-20260616-001', spec: 'M10', blankDia: 9.85, blankLen: 48.2, headDia: 17.85, headHt: 6.8, headType: '六角头', moldNo: 'M-101', force: 320, crack: '合格', deviation: 0.05, status: '已完成' },
  { batchNo: 'CH-20260616-002', spec: 'M12', blankDia: 11.82, blankLen: 58.5, headDia: 21.50, headHt: 8.1, headType: '六角头', moldNo: 'M-102', force: 450, crack: '合格', deviation: 0.08, status: '已完成' },
  { batchNo: 'CH-20260616-003', spec: 'M16', blankDia: 15.80, blankLen: 72.0, headDia: 28.50, headHt: 10.5, headType: '六角头', moldNo: 'M-103', force: 680, crack: '不合格', deviation: 0.22, status: '异常' },
  { batchNo: 'CH-20260616-004', spec: 'M20', blankDia: 19.78, blankLen: 88.6, headDia: 35.20, headHt: 13.0, headType: '六角头', moldNo: 'M-104', force: 920, crack: '合格', deviation: 0.06, status: '生产中' },
  { batchNo: 'CH-20260616-005', spec: 'M8', blankDia: 7.88, blankLen: 38.0, headDia: 14.20, headHt: 5.4, headType: '半圆头', moldNo: 'M-105', force: 210, crack: '合格', deviation: 0.03, status: '已完成' },
  { batchNo: 'CH-20260616-006', spec: 'M14', blankDia: 13.82, blankLen: 65.3, headDia: 24.80, headHt: 9.2, headType: '沉头', moldNo: 'M-106', force: 550, crack: '不合格', deviation: 0.18, status: '待检' },
];

const crackBadge = (crack: string) => crack === '合格' ? 'badge-success' : 'badge-danger';

const statusBadge = (status: string) => {
  if (status === '已完成') return 'badge-success';
  if (status === '异常') return 'badge-danger';
  if (status === '生产中') return 'badge-info';
  return 'badge-gray';
};

const ColdHeading: React.FC = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="page-header">
        <h2>冷镦成型</h2>
        <p>冷镦头部成型工艺管理</p>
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

      <div className="card">
        <div className="card-title">冷镦头部成型记录</div>
        <div className="toolbar">
          <div className="toolbar-left">
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>新增记录</button>
            <button className="btn btn-outline">模具查询</button>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>批次号</th>
              <th>规格</th>
              <th>坯料直径(mm)</th>
              <th>坯料长度(mm)</th>
              <th>头部直径(mm)</th>
              <th>头部高度(mm)</th>
              <th>头型</th>
              <th>模具编号</th>
              <th>成型力(kN)</th>
              <th>裂纹检测</th>
              <th>尺寸偏差(mm)</th>
              <th>状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {headingData.map((row) => (
              <tr key={row.batchNo}>
                <td>{row.batchNo}</td>
                <td>{row.spec}</td>
                <td>{row.blankDia}</td>
                <td>{row.blankLen}</td>
                <td>{row.headDia}</td>
                <td>{row.headHt}</td>
                <td>{row.headType}</td>
                <td>{row.moldNo}</td>
                <td>{row.force}</td>
                <td><span className={`badge ${crackBadge(row.crack)}`}>{row.crack}</span></td>
                <td>{row.deviation}</td>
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

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">新增冷镦成型记录</div>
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
                <label>坯料直径</label>
                <input type="number" placeholder="请输入坯料直径" />
              </div>
              <div className="form-group">
                <label>坯料长度</label>
                <input type="number" placeholder="请输入坯料长度" />
              </div>
              <div className="form-group">
                <label>头部直径</label>
                <input type="number" placeholder="请输入头部直径" />
              </div>
              <div className="form-group">
                <label>头部高度</label>
                <input type="number" placeholder="请输入头部高度" />
              </div>
              <div className="form-group">
                <label>头型</label>
                <select>
                  <option value="六角头">六角头</option>
                  <option value="半圆头">半圆头</option>
                  <option value="沉头">沉头</option>
                  <option value="盘头">盘头</option>
                </select>
              </div>
              <div className="form-group">
                <label>模具编号</label>
                <input type="text" placeholder="请输入模具编号" />
              </div>
              <div className="form-group">
                <label>工位数量</label>
                <input type="number" placeholder="请输入工位数量" />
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

export default ColdHeading;
