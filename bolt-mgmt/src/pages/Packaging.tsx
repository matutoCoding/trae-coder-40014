import { useState } from 'react';
import { useData } from '../store/DataContext';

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

const specOptions = ['M8', 'M10', 'M12', 'M14', 'M16', 'M20', 'M24'];
const methodOptions = ['光电计数', '称重计数', '视觉计数'];
const bagSpecOptions = ['小袋100件', '中袋500件', '大袋1000件'];
const sealOptions = ['合格', '不合格'];

const countingLabels: Record<string, string> = {
  batchNo: '批次号',
  spec: '规格',
  method: '计数方式',
  expected: '应计数',
  actual: '实计数',
  diff: '差异',
  device: '计数设备',
  operator: '操作员',
  time: '计数时间',
  status: '状态',
};

const baggingLabels: Record<string, string> = {
  batchNo: '批次号',
  spec: '规格',
  bagSpec: '袋规格',
  qtyPerBag: '每袋数量',
  bagCount: '袋数/箱',
  netWeight: '净重(kg)',
  grossWeight: '毛重(kg)',
  label: '标签信息',
  sealCheck: '封口检查',
  operator: '操作员',
  time: '包装时间',
  status: '状态',
};

const tabs = ['自动计数', '螺栓装袋'];

const emptyCountingForm = {
  batchNo: '', spec: 'M10', method: '光电计数', expected: '', actual: '', device: '', operator: '',
};

const emptyBaggingForm = {
  batchNo: '', spec: 'M10', bagSpec: '中袋500件', qtyPerBag: '', bagCount: '', netWeight: '', grossWeight: '', label: '', sealCheck: '合格', operator: '',
};

const nowStr = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
};

const Packaging: React.FC = () => {
  const { getData, addRecord, deleteRecord } = useData();

  const [activeTab, setActiveTab] = useState(0);
  const [showCountingModal, setShowCountingModal] = useState(false);
  const [showBaggingModal, setShowBaggingModal] = useState(false);
  const [detailModal, setDetailModal] = useState(false);
  const [detailRecord, setDetailRecord] = useState<any | null>(null);
  const [detailLabels, setDetailLabels] = useState<Record<string, string>>({});

  const [countingForm, setCountingForm] = useState(emptyCountingForm);
  const [baggingForm, setBaggingForm] = useState(emptyBaggingForm);

  const countingData = getData('packagingCounting');
  const baggingData = getData('packagingBagging');

  const todayPack = baggingData.length;
  const sealQualified = baggingData.filter((r: any) => r.sealCheck === '合格').length;
  const sealPassRate = baggingData.length > 0 ? ((sealQualified / baggingData.length) * 100).toFixed(1) + '%' : '0%';
  const currentCount = countingData.reduce((sum: number, r: any) => sum + Number(r.actual || 0), 0);
  const sealFailCount = baggingData.filter((r: any) => r.sealCheck === '不合格').length;

  const statCards = [
    { icon: '📦', color: 'blue' as const, value: `${todayPack}件`, label: '今日包装' },
    { icon: '✅', color: 'green' as const, value: sealPassRate, label: '装袋合格率' },
    { icon: '🔢', color: 'orange' as const, value: currentCount.toLocaleString(), label: '当前计数' },
    { icon: '⚠️', color: 'red' as const, value: `${sealFailCount}件`, label: '封口异常' },
  ];

  const openDetail = (record: any, labels: Record<string, string>) => {
    setDetailRecord(record);
    setDetailLabels(labels);
    setDetailModal(true);
  };

  const handleSaveCounting = () => {
    if (!countingForm.batchNo) return;
    const actual = Number(countingForm.actual) || 0;
    const expected = Number(countingForm.expected) || 0;
    addRecord('packagingCounting', { ...countingForm, actual, expected, diff: actual - expected, time: nowStr(), status: '已完成' });
    setCountingForm(emptyCountingForm);
    setShowCountingModal(false);
  };

  const handleSaveBagging = () => {
    if (!baggingForm.batchNo) return;
    addRecord('packagingBagging', { ...baggingForm, time: nowStr(), status: '已完成' });
    setBaggingForm(emptyBaggingForm);
    setShowBaggingModal(false);
  };

  const renderSelect = (value: string, options: string[], onChange: (v: string) => void) => (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      {options.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
    </select>
  );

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
          <div className="toolbar">
            <div className="toolbar-left">
              <button className="btn btn-primary" onClick={() => setShowCountingModal(true)}>新增记录</button>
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
              {countingData.map((row: any) => {
                const diff = Number(row.diff ?? 0);
                return (
                  <tr key={String(row.batchNo)}>
                    <td>{row.batchNo}</td>
                    <td>{row.spec}</td>
                    <td>{row.method}</td>
                    <td>{row.expected}</td>
                    <td>{row.actual}</td>
                    <td><span className={`badge ${diffBadge(diff)}`}>{diff === 0 ? '0' : (diff > 0 ? `+${diff}` : `${diff}`)}</span></td>
                    <td>{row.device}</td>
                    <td>{row.operator}</td>
                    <td>{row.time}</td>
                    <td><span className={`badge ${statusBadge(String(row.status))}`}>{row.status}</span></td>
                    <td>
                      <button className="btn btn-sm btn-outline" onClick={() => openDetail(row, countingLabels)}>详情</button>
                      <button className="btn btn-sm btn-danger" style={{ marginLeft: 6 }} onClick={() => deleteRecord('packagingCounting', String(row.batchNo))}>删除</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 1 && (
        <div className="card">
          <div className="toolbar">
            <div className="toolbar-left">
              <button className="btn btn-primary" onClick={() => setShowBaggingModal(true)}>新增记录</button>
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
              {baggingData.map((row: any) => (
                <tr key={String(row.batchNo)}>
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
                  <td><span className={`badge ${statusBadge(String(row.status))}`}>{row.status}</span></td>
                  <td>
                    <button className="btn btn-sm btn-outline" onClick={() => openDetail(row, baggingLabels)}>详情</button>
                    <button className="btn btn-sm btn-danger" style={{ marginLeft: 6 }} onClick={() => deleteRecord('packagingBagging', String(row.batchNo))}>删除</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showCountingModal && (
        <div className="modal-overlay" onClick={() => setShowCountingModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">新增自动计数记录</div>
            <div className="form-grid">
              <div className="form-group">
                <label>批次号</label>
                <input type="text" value={countingForm.batchNo} onChange={(e) => setCountingForm({ ...countingForm, batchNo: e.target.value })} placeholder="请输入批次号" />
              </div>
              <div className="form-group">
                <label>规格</label>
                {renderSelect(countingForm.spec, specOptions, (v) => setCountingForm({ ...countingForm, spec: v }))}
              </div>
              <div className="form-group">
                <label>计数方式</label>
                {renderSelect(countingForm.method, methodOptions, (v) => setCountingForm({ ...countingForm, method: v }))}
              </div>
              <div className="form-group">
                <label>应计数</label>
                <input type="number" value={countingForm.expected} onChange={(e) => setCountingForm({ ...countingForm, expected: e.target.value })} placeholder="请输入应计数" />
              </div>
              <div className="form-group">
                <label>实计数</label>
                <input type="number" value={countingForm.actual} onChange={(e) => setCountingForm({ ...countingForm, actual: e.target.value })} placeholder="请输入实计数" />
              </div>
              <div className="form-group">
                <label>计数设备</label>
                <input type="text" value={countingForm.device} onChange={(e) => setCountingForm({ ...countingForm, device: e.target.value })} placeholder="请输入计数设备" />
              </div>
              <div className="form-group">
                <label>操作员</label>
                <input type="text" value={countingForm.operator} onChange={(e) => setCountingForm({ ...countingForm, operator: e.target.value })} placeholder="请输入操作员" />
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setShowCountingModal(false)}>取消</button>
              <button className="btn btn-primary" onClick={handleSaveCounting}>保存</button>
            </div>
          </div>
        </div>
      )}

      {showBaggingModal && (
        <div className="modal-overlay" onClick={() => setShowBaggingModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">新增螺栓装袋记录</div>
            <div className="form-grid">
              <div className="form-group">
                <label>批次号</label>
                <input type="text" value={baggingForm.batchNo} onChange={(e) => setBaggingForm({ ...baggingForm, batchNo: e.target.value })} placeholder="请输入批次号" />
              </div>
              <div className="form-group">
                <label>规格</label>
                {renderSelect(baggingForm.spec, specOptions, (v) => setBaggingForm({ ...baggingForm, spec: v }))}
              </div>
              <div className="form-group">
                <label>袋规格</label>
                {renderSelect(baggingForm.bagSpec, bagSpecOptions, (v) => setBaggingForm({ ...baggingForm, bagSpec: v }))}
              </div>
              <div className="form-group">
                <label>每袋数量</label>
                <input type="number" value={baggingForm.qtyPerBag} onChange={(e) => setBaggingForm({ ...baggingForm, qtyPerBag: e.target.value })} placeholder="请输入每袋数量" />
              </div>
              <div className="form-group">
                <label>袋数/箱</label>
                <input type="number" value={baggingForm.bagCount} onChange={(e) => setBaggingForm({ ...baggingForm, bagCount: e.target.value })} placeholder="请输入袋数" />
              </div>
              <div className="form-group">
                <label>净重(kg)</label>
                <input type="number" value={baggingForm.netWeight} onChange={(e) => setBaggingForm({ ...baggingForm, netWeight: e.target.value })} placeholder="请输入净重" />
              </div>
              <div className="form-group">
                <label>毛重(kg)</label>
                <input type="number" value={baggingForm.grossWeight} onChange={(e) => setBaggingForm({ ...baggingForm, grossWeight: e.target.value })} placeholder="请输入毛重" />
              </div>
              <div className="form-group">
                <label>标签信息</label>
                <input type="text" value={baggingForm.label} onChange={(e) => setBaggingForm({ ...baggingForm, label: e.target.value })} placeholder="请输入标签信息" />
              </div>
              <div className="form-group">
                <label>封口检查</label>
                {renderSelect(baggingForm.sealCheck, sealOptions, (v) => setBaggingForm({ ...baggingForm, sealCheck: v }))}
              </div>
              <div className="form-group">
                <label>操作员</label>
                <input type="text" value={baggingForm.operator} onChange={(e) => setBaggingForm({ ...baggingForm, operator: e.target.value })} placeholder="请输入操作员" />
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setShowBaggingModal(false)}>取消</button>
              <button className="btn btn-primary" onClick={handleSaveBagging}>保存</button>
            </div>
          </div>
        </div>
      )}

      {detailModal && detailRecord && (
        <div className="modal-overlay" onClick={() => setDetailModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">记录详情</div>
            <div className="form-grid">
              {Object.entries(detailLabels).map(([key, label]) => (
                <div className="form-group" key={key}>
                  <label>{label}</label>
                  <input type="text" value={String(detailRecord[key] ?? '')} readOnly />
                </div>
              ))}
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setDetailModal(false)}>关闭</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Packaging;
