import { useState } from 'react';
import { useData } from '../store/DataContext';

const crackBadge = (crack: string) => crack === '合格' ? 'badge-success' : 'badge-danger';

const statusBadge = (status: string) => {
  if (status === '已完成') return 'badge-success';
  if (status === '异常') return 'badge-danger';
  if (status === '生产中') return 'badge-info';
  return 'badge-gray';
};

const detailLabelMap: Record<string, string> = {
  batchNo: '批次号',
  spec: '规格',
  blankDia: '坯料直径(mm)',
  blankLen: '坯料长度(mm)',
  headDia: '头部直径(mm)',
  headHt: '头部高度(mm)',
  headType: '头型',
  moldNo: '模具编号',
  stationCount: '工位数量',
  force: '成型力(kN)',
  crack: '裂纹检测',
  deviation: '尺寸偏差(mm)',
  operator: '操作员',
  status: '状态',
};

const initForm = {
  batchNo: '',
  spec: 'M8',
  blankDia: '',
  blankLen: '',
  headDia: '',
  headHt: '',
  headType: '六角头',
  moldNo: '',
  stationCount: '',
  operator: '',
};

const ColdHeading: React.FC = () => {
  const { getData, addRecord, deleteRecord } = useData();
  const data = getData('coldHeading');

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState(initForm);
  const [detailRecord, setDetailRecord] = useState<any | null>(null);

  const total = data.length;
  const qualified = data.filter(r => r.crack === '合格').length;
  const todayOutput = total;
  const qualRate = total > 0 ? ((qualified / total) * 100).toFixed(1) : '0.0';
  const currentMold = data.length > 0 ? (data[0].moldNo as string) : '-';
  const crackCount = data.filter(r => r.crack === '不合格').length;

  const statCards = [
    { icon: '🔧', color: 'blue' as const, value: `${todayOutput}件`, label: '今日产量' },
    { icon: '✅', color: 'green' as const, value: `${qualRate}%`, label: '成型合格率' },
    { icon: '⚙️', color: 'orange' as const, value: currentMold, label: '当前模具' },
    { icon: '⚠️', color: 'red' as const, value: `${crackCount}件`, label: '裂纹检出' },
  ];

  const openAddModal = () => {
    setFormData(initForm);
    setShowModal(true);
  };

  const handleSave = () => {
    addRecord('coldHeading', {
      ...formData,
      blankDia: Number(formData.blankDia),
      blankLen: Number(formData.blankLen),
      headDia: Number(formData.headDia),
      headHt: Number(formData.headHt),
      stationCount: Number(formData.stationCount),
      force: 0,
      crack: '合格',
      deviation: 0,
      status: '已完成',
    });
    setShowModal(false);
  };

  const setField = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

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
            <button className="btn btn-primary" onClick={openAddModal}>新增记录</button>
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
            {data.map((row) => (
              <tr key={row.batchNo as string}>
                <td>{row.batchNo}</td>
                <td>{row.spec}</td>
                <td>{row.blankDia}</td>
                <td>{row.blankLen}</td>
                <td>{row.headDia}</td>
                <td>{row.headHt}</td>
                <td>{row.headType}</td>
                <td>{row.moldNo}</td>
                <td>{row.force}</td>
                <td><span className={`badge ${crackBadge(row.crack as string)}`}>{row.crack}</span></td>
                <td>{row.deviation}</td>
                <td><span className={`badge ${statusBadge(row.status as string)}`}>{row.status}</span></td>
                <td>
                  <button className="btn btn-sm btn-outline" onClick={() => setDetailRecord(row)}>详情</button>
                  <button className="btn btn-sm btn-danger" style={{ marginLeft: 6 }} onClick={() => deleteRecord('coldHeading', row.batchNo as string)}>删除</button>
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
                <input type="text" placeholder="请输入批次号" value={formData.batchNo} onChange={e => setField('batchNo', e.target.value)} />
              </div>
              <div className="form-group">
                <label>规格</label>
                <select value={formData.spec} onChange={e => setField('spec', e.target.value)}>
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
                <input type="number" placeholder="请输入坯料直径" value={formData.blankDia} onChange={e => setField('blankDia', e.target.value)} />
              </div>
              <div className="form-group">
                <label>坯料长度</label>
                <input type="number" placeholder="请输入坯料长度" value={formData.blankLen} onChange={e => setField('blankLen', e.target.value)} />
              </div>
              <div className="form-group">
                <label>头部直径</label>
                <input type="number" placeholder="请输入头部直径" value={formData.headDia} onChange={e => setField('headDia', e.target.value)} />
              </div>
              <div className="form-group">
                <label>头部高度</label>
                <input type="number" placeholder="请输入头部高度" value={formData.headHt} onChange={e => setField('headHt', e.target.value)} />
              </div>
              <div className="form-group">
                <label>头型</label>
                <select value={formData.headType} onChange={e => setField('headType', e.target.value)}>
                  <option value="六角头">六角头</option>
                  <option value="半圆头">半圆头</option>
                  <option value="沉头">沉头</option>
                  <option value="盘头">盘头</option>
                </select>
              </div>
              <div className="form-group">
                <label>模具编号</label>
                <input type="text" placeholder="请输入模具编号" value={formData.moldNo} onChange={e => setField('moldNo', e.target.value)} />
              </div>
              <div className="form-group">
                <label>工位数量</label>
                <input type="number" placeholder="请输入工位数量" value={formData.stationCount} onChange={e => setField('stationCount', e.target.value)} />
              </div>
              <div className="form-group">
                <label>操作员</label>
                <input type="text" placeholder="请输入操作员" value={formData.operator} onChange={e => setField('operator', e.target.value)} />
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>取消</button>
              <button className="btn btn-primary" onClick={handleSave}>保存</button>
            </div>
          </div>
        </div>
      )}

      {detailRecord && (
        <div className="modal-overlay" onClick={() => setDetailRecord(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">冷镦成型记录详情</div>
            <div className="form-grid">
              {Object.entries(detailLabelMap).map(([key, label]) => (
                <div className="form-group" key={key}>
                  <label>{label}</label>
                  <span style={{ lineHeight: '32px' }}>{String(detailRecord[key] ?? '-')}</span>
                </div>
              ))}
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setDetailRecord(null)}>关闭</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ColdHeading;
