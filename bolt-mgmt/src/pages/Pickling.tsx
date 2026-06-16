import { useState } from 'react';
import { useData } from '../store/DataContext';

const statusBadge = (status: string) => {
  if (status === '合格' || status === '已完成') return 'badge-success';
  if (status === '不合格' || status === '异常') return 'badge-danger';
  if (status === '退火中' || status === '处理中') return 'badge-info';
  return 'badge-gray';
};

const annealingLabels: Record<string, string> = {
  batchNo: '批次号',
  steel: '钢种',
  diameter: '线径(mm)',
  temp: '退火温度(°C)',
  time: '退火时间(h)',
  coolingMethod: '冷却方式',
  hardnessBefore: '硬度(退火前)',
  hardnessAfter: '硬度(退火后)',
  grade: '球化等级',
  acidType: '酸液类型',
  acidConcentration: '酸液浓度(%)',
  operator: '操作员',
  status: '状态',
};

const acidLabels: Record<string, string> = {
  batchNo: '批次号',
  steel: '钢种',
  diameter: '线径(mm)',
  acidType: '酸液类型',
  concentration: '酸液浓度(%)',
  time: '酸洗时间(min)',
  operator: '操作员',
  status: '状态',
};

const Pickling: React.FC = () => {
  const { getData, addRecord, deleteRecord } = useData();

  const [activeTab, setActiveTab] = useState(0);
  const [showAnnealingModal, setShowAnnealingModal] = useState(false);
  const [showAcidModal, setShowAcidModal] = useState(false);
  const [detailRecord, setDetailRecord] = useState<any | null>(null);

  const [aBatchNo, setABatchNo] = useState('');
  const [aSteel, setASteel] = useState('10.9级');
  const [aDiameter, setADiameter] = useState('');
  const [aTemp, setATemp] = useState('');
  const [aTime, setATime] = useState('');
  const [aCoolingMethod, setACoolingMethod] = useState('炉冷');
  const [aHardnessBefore, setAHardnessBefore] = useState('');
  const [aHardnessAfter, setAHardnessAfter] = useState('');
  const [aGrade, setAGrade] = useState('');
  const [aAcidType, setAAcidType] = useState('');
  const [aAcidConcentration, setAAcidConcentration] = useState('');
  const [aOperator, setAOperator] = useState('');

  const [pBatchNo, setPBatchNo] = useState('');
  const [pSteel, setPSteel] = useState('10.9级');
  const [pDiameter, setPDiameter] = useState('');
  const [pAcidType, setPAcidType] = useState('');
  const [pConcentration, setPConcentration] = useState('');
  const [pTime, setPTime] = useState('');
  const [pOperator, setPOperator] = useState('');

  const annealingData = getData('picklingAnnealing');
  const acidData = getData('picklingAcid');

  const totalCount = annealingData.length + acidData.length;
  const qualifiedCount = annealingData.filter((r) => r.status === '合格').length;
  const qualifiedRate = annealingData.length > 0 ? ((qualifiedCount / annealingData.length) * 100).toFixed(1) : '0.0';
  const processingCount = [...annealingData, ...acidData].filter((r) => r.status === '退火中' || r.status === '处理中').length;
  const abnormalCount = [...annealingData, ...acidData].filter((r) => r.status === '不合格' || r.status === '异常').length;

  const statCards = [
    { icon: '🧪', color: 'blue' as const, value: `${totalCount}`, label: '今日处理' },
    { icon: '✅', color: 'green' as const, value: `${qualifiedRate}%`, label: '退火合格率' },
    { icon: '⚙️', color: 'orange' as const, value: `${processingCount}`, label: '在处理批次' },
    { icon: '⚠️', color: 'red' as const, value: `${abnormalCount}`, label: '异常批次' },
  ];

  const resetAnnealingForm = () => {
    setABatchNo('');
    setASteel('10.9级');
    setADiameter('');
    setATemp('');
    setATime('');
    setACoolingMethod('炉冷');
    setAHardnessBefore('');
    setAHardnessAfter('');
    setAGrade('');
    setAAcidType('');
    setAAcidConcentration('');
    setAOperator('');
  };

  const resetAcidForm = () => {
    setPBatchNo('');
    setPSteel('10.9级');
    setPDiameter('');
    setPAcidType('');
    setPConcentration('');
    setPTime('');
    setPOperator('');
  };

  const openAnnealingModal = () => {
    resetAnnealingForm();
    setShowAnnealingModal(true);
  };

  const openAcidModal = () => {
    resetAcidForm();
    setShowAcidModal(true);
  };

  const saveAnnealing = () => {
    addRecord('picklingAnnealing', {
      batchNo: aBatchNo,
      steel: aSteel,
      diameter: Number(aDiameter) || 0,
      temp: Number(aTemp) || 0,
      time: Number(aTime) || 0,
      coolingMethod: aCoolingMethod,
      hardnessBefore: Number(aHardnessBefore) || 0,
      hardnessAfter: Number(aHardnessAfter) || 0,
      grade: aGrade,
      acidType: aAcidType,
      acidConcentration: Number(aAcidConcentration) || 0,
      operator: aOperator,
      status: '合格',
    });
    setShowAnnealingModal(false);
  };

  const saveAcid = () => {
    addRecord('picklingAcid', {
      batchNo: pBatchNo,
      steel: pSteel,
      diameter: Number(pDiameter) || 0,
      acidType: pAcidType,
      concentration: Number(pConcentration) || 0,
      time: Number(pTime) || 0,
      operator: pOperator,
      status: '合格',
    });
    setShowAcidModal(false);
  };

  const detailLabels = activeTab === 0 ? annealingLabels : acidLabels;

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
              <button className="btn btn-primary" onClick={openAnnealingModal}>新增记录</button>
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
                <th>冷却方式</th>
                <th>硬度(退火前)</th>
                <th>硬度(退火后)</th>
                <th>球化等级</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {annealingData.map((row) => (
                <tr key={String(row.batchNo)}>
                  <td>{row.batchNo}</td>
                  <td>{row.steel}</td>
                  <td>{row.diameter}</td>
                  <td>{row.temp}</td>
                  <td>{row.time}</td>
                  <td>{row.coolingMethod}</td>
                  <td>{row.hardnessBefore}</td>
                  <td>{row.hardnessAfter}</td>
                  <td>{row.grade}</td>
                  <td><span className={`badge ${statusBadge(String(row.status))}`}>{row.status}</span></td>
                  <td>
                    <button className="btn btn-sm btn-outline" onClick={() => setDetailRecord(row)}>详情</button>
                    <button className="btn btn-sm btn-danger" style={{ marginLeft: 6 }} onClick={() => deleteRecord('picklingAnnealing', String(row.batchNo))}>删除</button>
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
              <button className="btn btn-primary" onClick={openAcidModal}>新增记录</button>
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
              {acidData.map((row) => (
                <tr key={String(row.batchNo)}>
                  <td>{row.batchNo}</td>
                  <td>{row.steel}</td>
                  <td>{row.diameter}</td>
                  <td>{row.acidType}</td>
                  <td>{row.concentration}</td>
                  <td>{row.time}</td>
                  <td>{row.operator}</td>
                  <td><span className={`badge ${statusBadge(String(row.status))}`}>{row.status}</span></td>
                  <td>
                    <button className="btn btn-sm btn-outline" onClick={() => setDetailRecord(row)}>详情</button>
                    <button className="btn btn-sm btn-danger" style={{ marginLeft: 6 }} onClick={() => deleteRecord('picklingAcid', String(row.batchNo))}>删除</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showAnnealingModal && (
        <div className="modal-overlay" onClick={() => setShowAnnealingModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">新增球化退火记录</div>
            <div className="form-grid">
              <div className="form-group">
                <label>批次号</label>
                <input type="text" value={aBatchNo} onChange={(e) => setABatchNo(e.target.value)} placeholder="请输入批次号" />
              </div>
              <div className="form-group">
                <label>钢种</label>
                <select value={aSteel} onChange={(e) => setASteel(e.target.value)}>
                  <option value="10.9级">10.9级</option>
                  <option value="8.8级">8.8级</option>
                  <option value="12.9级">12.9级</option>
                </select>
              </div>
              <div className="form-group">
                <label>线径</label>
                <input type="number" value={aDiameter} onChange={(e) => setADiameter(e.target.value)} placeholder="请输入线径" />
              </div>
              <div className="form-group">
                <label>退火温度</label>
                <input type="number" value={aTemp} onChange={(e) => setATemp(e.target.value)} placeholder="请输入退火温度" />
              </div>
              <div className="form-group">
                <label>退火时间</label>
                <input type="number" value={aTime} onChange={(e) => setATime(e.target.value)} placeholder="请输入退火时间" />
              </div>
              <div className="form-group">
                <label>冷却方式</label>
                <select value={aCoolingMethod} onChange={(e) => setACoolingMethod(e.target.value)}>
                  <option value="炉冷">炉冷</option>
                  <option value="空冷">空冷</option>
                  <option value="风冷">风冷</option>
                </select>
              </div>
              <div className="form-group">
                <label>硬度(退火前)</label>
                <input type="number" value={aHardnessBefore} onChange={(e) => setAHardnessBefore(e.target.value)} placeholder="请输入硬度" />
              </div>
              <div className="form-group">
                <label>硬度(退火后)</label>
                <input type="number" value={aHardnessAfter} onChange={(e) => setAHardnessAfter(e.target.value)} placeholder="请输入硬度" />
              </div>
              <div className="form-group">
                <label>球化等级</label>
                <input type="text" value={aGrade} onChange={(e) => setAGrade(e.target.value)} placeholder="请输入球化等级" />
              </div>
              <div className="form-group">
                <label>酸液类型</label>
                <input type="text" value={aAcidType} onChange={(e) => setAAcidType(e.target.value)} placeholder="请输入酸液类型" />
              </div>
              <div className="form-group">
                <label>酸液浓度</label>
                <input type="number" value={aAcidConcentration} onChange={(e) => setAAcidConcentration(e.target.value)} placeholder="请输入酸液浓度" />
              </div>
              <div className="form-group">
                <label>操作员</label>
                <input type="text" value={aOperator} onChange={(e) => setAOperator(e.target.value)} placeholder="请输入操作员" />
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setShowAnnealingModal(false)}>取消</button>
              <button className="btn btn-primary" onClick={saveAnnealing}>保存</button>
            </div>
          </div>
        </div>
      )}

      {showAcidModal && (
        <div className="modal-overlay" onClick={() => setShowAcidModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">新增酸洗处理记录</div>
            <div className="form-grid">
              <div className="form-group">
                <label>批次号</label>
                <input type="text" value={pBatchNo} onChange={(e) => setPBatchNo(e.target.value)} placeholder="请输入批次号" />
              </div>
              <div className="form-group">
                <label>钢种</label>
                <select value={pSteel} onChange={(e) => setPSteel(e.target.value)}>
                  <option value="10.9级">10.9级</option>
                  <option value="8.8级">8.8级</option>
                  <option value="12.9级">12.9级</option>
                </select>
              </div>
              <div className="form-group">
                <label>线径</label>
                <input type="number" value={pDiameter} onChange={(e) => setPDiameter(e.target.value)} placeholder="请输入线径" />
              </div>
              <div className="form-group">
                <label>酸液类型</label>
                <input type="text" value={pAcidType} onChange={(e) => setPAcidType(e.target.value)} placeholder="请输入酸液类型" />
              </div>
              <div className="form-group">
                <label>酸液浓度</label>
                <input type="number" value={pConcentration} onChange={(e) => setPConcentration(e.target.value)} placeholder="请输入酸液浓度" />
              </div>
              <div className="form-group">
                <label>酸洗时间</label>
                <input type="number" value={pTime} onChange={(e) => setPTime(e.target.value)} placeholder="请输入酸洗时间" />
              </div>
              <div className="form-group">
                <label>操作员</label>
                <input type="text" value={pOperator} onChange={(e) => setPOperator(e.target.value)} placeholder="请输入操作员" />
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setShowAcidModal(false)}>取消</button>
              <button className="btn btn-primary" onClick={saveAcid}>保存</button>
            </div>
          </div>
        </div>
      )}

      {detailRecord && (
        <div className="modal-overlay" onClick={() => setDetailRecord(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">记录详情</div>
            <div className="form-grid">
              {Object.entries(detailRecord).map(([key, value]) => (
                <div className="form-group" key={key}>
                  <label>{detailLabels[key] || key}</label>
                  <div style={{ padding: '6px 0' }}>{String(value)}</div>
                </div>
              ))}
            </div>
            <div className="modal-actions">
              <button className="btn btn-primary" onClick={() => setDetailRecord(null)}>关闭</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Pickling;
