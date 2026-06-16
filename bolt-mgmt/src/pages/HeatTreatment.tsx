import { useState } from 'react';
import { useData } from '../store/DataContext';

const statusBadge = (status: string) => {
  if (status === '已完成') return 'badge-success';
  if (status === '处理中') return 'badge-info';
  if (status === '待检') return 'badge-warning';
  return 'badge-gray';
};

const resultBadge = (result: string) => result === '合格' ? 'badge-success' : 'badge-danger';

const specOptions = ['M8', 'M10', 'M12', 'M14', 'M16', 'M20', 'M24'];
const quenchMediumOptions = ['油', '水', '聚合物'];
const coolingOptions = ['空冷', '风冷', '水冷'];

const heatLabelMap: Record<string, string> = {
  batchNo: '批次号', spec: '规格', quenchTemp: '淬火温度(°C)', quenchTime: '淬火时间(min)',
  quenchMedium: '淬火介质', temperTemp: '回火温度(°C)', temperTime: '回火时间(min)',
  cooling: '冷却方式', hrcBefore: '硬度(处理前HRC)', hrcAfter: '硬度(处理后HRC)',
  coreHrc: '芯部硬度(HRC)', surfaceHrc: '表面硬度(HRC)', operator: '操作员', status: '状态',
};

const metalLabelMap: Record<string, string> = {
  batchNo: '批次号', spec: '规格', structure: '金相组织', decarburization: '脱碳层深度(mm)',
  coreHrc: '芯部硬度(HRC)', surfaceHrc: '表面硬度(HRC)', inspector: '检测员',
  inspectTime: '检测时间', result: '判定',
};

const tabs = ['调质热处理', '金相检测'];

const initHeatForm = {
  batchNo: '', spec: 'M12', quenchTemp: '', quenchTime: '', quenchMedium: '油',
  temperTemp: '', temperTime: '', cooling: '空冷', hrcBefore: '', hrcAfter: '',
  coreHrc: '', surfaceHrc: '', operator: '',
};

const initMetalForm = {
  batchNo: '', spec: 'M12', structure: '', decarburization: '', coreHrc: '', surfaceHrc: '', inspector: '',
};

const HeatTreatment: React.FC = () => {
  const { getData, addRecord, deleteRecord } = useData();
  const [activeTab, setActiveTab] = useState(0);
  const [showHeatModal, setShowHeatModal] = useState(false);
  const [showMetalModal, setShowMetalModal] = useState(false);
  const [detailModal, setDetailModal] = useState(false);
  const [detailRecord, setDetailRecord] = useState<any | null>(null);
  const [heatForm, setHeatForm] = useState(initHeatForm);
  const [metalForm, setMetalForm] = useState(initMetalForm);

  const heatData = getData('heatTreatment');
  const metalData = getData('metallographic');

  const todayCount = heatData.length;
  const qualifiedCount = heatData.filter((r: any) => r.status === '已完成').length;
  const hardnessRate = heatData.length > 0 ? ((qualifiedCount / heatData.length) * 100).toFixed(1) + '%' : '0%';
  const currentFurnace = 'H-' + heatData.length;
  const reworkCount = heatData.filter((r: any) =>
    String(r.status).includes('返工')
  ).length + metalData.filter((r: any) => r.result === '不合格').length;

  const statCards = [
    { icon: '🔥', color: 'blue' as const, value: `${todayCount}件`, label: '今日处理' },
    { icon: '✅', color: 'green' as const, value: hardnessRate, label: '硬度合格率' },
    { icon: '🏭', color: 'orange' as const, value: currentFurnace, label: '当前炉次' },
    { icon: '⚠️', color: 'red' as const, value: `${reworkCount}件`, label: '返工件数' },
  ];

  const handleHeatSave = () => {
    addRecord('heatTreatment', { ...heatForm, status: '已完成' });
    setHeatForm(initHeatForm);
    setShowHeatModal(false);
  };

  const handleMetalSave = () => {
    addRecord('metallographic', {
      ...metalForm,
      inspectTime: new Date().toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(/\//g, '-'),
      result: '合格',
    });
    setMetalForm(initMetalForm);
    setShowMetalModal(false);
  };

  const openDetail = (record: any) => {
    setDetailRecord(record);
    setDetailModal(true);
  };

  const detailLabels = activeTab === 0 ? heatLabelMap : metalLabelMap;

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
              <button className="btn btn-primary" onClick={() => setShowHeatModal(true)}>新增记录</button>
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
              {heatData.map((row: any) => (
                <tr key={String(row.batchNo)}>
                  <td>{String(row.batchNo)}</td>
                  <td>{String(row.spec)}</td>
                  <td>{String(row.quenchTemp)}</td>
                  <td>{String(row.quenchTime)}</td>
                  <td>{String(row.quenchMedium)}</td>
                  <td>{String(row.temperTemp)}</td>
                  <td>{String(row.temperTime)}</td>
                  <td>{String(row.cooling)}</td>
                  <td>{String(row.hrcBefore)}</td>
                  <td>{String(row.hrcAfter)}</td>
                  <td>{String(row.coreHrc)}</td>
                  <td>{String(row.surfaceHrc)}</td>
                  <td><span className={`badge ${statusBadge(String(row.status))}`}>{String(row.status)}</span></td>
                  <td>
                    <button className="btn btn-sm btn-outline" onClick={() => openDetail(row)}>详情</button>
                    <button className="btn btn-sm btn-danger" style={{ marginLeft: 6 }} onClick={() => deleteRecord('heatTreatment', String(row.batchNo))}>删除</button>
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
              <button className="btn btn-primary" onClick={() => setShowMetalModal(true)}>新增检测</button>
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
              {metalData.map((row: any) => (
                <tr key={String(row.batchNo)}>
                  <td>{String(row.batchNo)}</td>
                  <td>{String(row.spec)}</td>
                  <td>{String(row.structure)}</td>
                  <td>{String(row.decarburization)}</td>
                  <td>{String(row.coreHrc)}</td>
                  <td>{String(row.surfaceHrc)}</td>
                  <td>{String(row.inspector)}</td>
                  <td>{String(row.inspectTime)}</td>
                  <td><span className={`badge ${resultBadge(String(row.result))}`}>{String(row.result)}</span></td>
                  <td>
                    <button className="btn btn-sm btn-outline" onClick={() => openDetail(row)}>详情</button>
                    <button className="btn btn-sm btn-danger" style={{ marginLeft: 6 }} onClick={() => deleteRecord('metallographic', String(row.batchNo))}>删除</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showHeatModal && (
        <div className="modal-overlay" onClick={() => setShowHeatModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">新增调质热处理记录</div>
            <div className="form-grid">
              <div className="form-group">
                <label>批次号</label>
                <input type="text" placeholder="请输入批次号" value={heatForm.batchNo} onChange={(e) => setHeatForm({ ...heatForm, batchNo: e.target.value })} />
              </div>
              <div className="form-group">
                <label>规格</label>
                <select value={heatForm.spec} onChange={(e) => setHeatForm({ ...heatForm, spec: e.target.value })}>
                  {specOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>淬火温度</label>
                <input type="number" placeholder="请输入淬火温度" value={heatForm.quenchTemp} onChange={(e) => setHeatForm({ ...heatForm, quenchTemp: e.target.value })} />
              </div>
              <div className="form-group">
                <label>淬火时间</label>
                <input type="number" placeholder="请输入淬火时间" value={heatForm.quenchTime} onChange={(e) => setHeatForm({ ...heatForm, quenchTime: e.target.value })} />
              </div>
              <div className="form-group">
                <label>淬火介质</label>
                <select value={heatForm.quenchMedium} onChange={(e) => setHeatForm({ ...heatForm, quenchMedium: e.target.value })}>
                  {quenchMediumOptions.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>回火温度</label>
                <input type="number" placeholder="请输入回火温度" value={heatForm.temperTemp} onChange={(e) => setHeatForm({ ...heatForm, temperTemp: e.target.value })} />
              </div>
              <div className="form-group">
                <label>回火时间</label>
                <input type="number" placeholder="请输入回火时间" value={heatForm.temperTime} onChange={(e) => setHeatForm({ ...heatForm, temperTime: e.target.value })} />
              </div>
              <div className="form-group">
                <label>冷却方式</label>
                <select value={heatForm.cooling} onChange={(e) => setHeatForm({ ...heatForm, cooling: e.target.value })}>
                  {coolingOptions.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>硬度(处理前HRC)</label>
                <input type="number" placeholder="请输入处理前硬度" value={heatForm.hrcBefore} onChange={(e) => setHeatForm({ ...heatForm, hrcBefore: e.target.value })} />
              </div>
              <div className="form-group">
                <label>硬度(处理后HRC)</label>
                <input type="number" placeholder="请输入处理后硬度" value={heatForm.hrcAfter} onChange={(e) => setHeatForm({ ...heatForm, hrcAfter: e.target.value })} />
              </div>
              <div className="form-group">
                <label>芯部硬度(HRC)</label>
                <input type="number" placeholder="请输入芯部硬度" value={heatForm.coreHrc} onChange={(e) => setHeatForm({ ...heatForm, coreHrc: e.target.value })} />
              </div>
              <div className="form-group">
                <label>表面硬度(HRC)</label>
                <input type="number" placeholder="请输入表面硬度" value={heatForm.surfaceHrc} onChange={(e) => setHeatForm({ ...heatForm, surfaceHrc: e.target.value })} />
              </div>
              <div className="form-group">
                <label>操作员</label>
                <input type="text" placeholder="请输入操作员" value={heatForm.operator} onChange={(e) => setHeatForm({ ...heatForm, operator: e.target.value })} />
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setShowHeatModal(false)}>取消</button>
              <button className="btn btn-primary" onClick={handleHeatSave}>保存</button>
            </div>
          </div>
        </div>
      )}

      {showMetalModal && (
        <div className="modal-overlay" onClick={() => setShowMetalModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">新增金相检测记录</div>
            <div className="form-grid">
              <div className="form-group">
                <label>批次号</label>
                <input type="text" placeholder="请输入批次号" value={metalForm.batchNo} onChange={(e) => setMetalForm({ ...metalForm, batchNo: e.target.value })} />
              </div>
              <div className="form-group">
                <label>规格</label>
                <select value={metalForm.spec} onChange={(e) => setMetalForm({ ...metalForm, spec: e.target.value })}>
                  {specOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>金相组织</label>
                <input type="text" placeholder="请输入金相组织" value={metalForm.structure} onChange={(e) => setMetalForm({ ...metalForm, structure: e.target.value })} />
              </div>
              <div className="form-group">
                <label>脱碳层深度(mm)</label>
                <input type="number" placeholder="请输入脱碳层深度" value={metalForm.decarburization} onChange={(e) => setMetalForm({ ...metalForm, decarburization: e.target.value })} />
              </div>
              <div className="form-group">
                <label>芯部硬度(HRC)</label>
                <input type="number" placeholder="请输入芯部硬度" value={metalForm.coreHrc} onChange={(e) => setMetalForm({ ...metalForm, coreHrc: e.target.value })} />
              </div>
              <div className="form-group">
                <label>表面硬度(HRC)</label>
                <input type="number" placeholder="请输入表面硬度" value={metalForm.surfaceHrc} onChange={(e) => setMetalForm({ ...metalForm, surfaceHrc: e.target.value })} />
              </div>
              <div className="form-group">
                <label>检测员</label>
                <input type="text" placeholder="请输入检测员" value={metalForm.inspector} onChange={(e) => setMetalForm({ ...metalForm, inspector: e.target.value })} />
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setShowMetalModal(false)}>取消</button>
              <button className="btn btn-primary" onClick={handleMetalSave}>保存</button>
            </div>
          </div>
        </div>
      )}

      {detailModal && detailRecord && (
        <div className="modal-overlay" onClick={() => setDetailModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">记录详情</div>
            <div className="form-grid">
              {Object.entries(detailRecord).map(([key, value]) => (
                <div className="form-group" key={key}>
                  <label>{detailLabels[key] || key}</label>
                  <input type="text" value={String(value)} readOnly />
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

export default HeatTreatment;
