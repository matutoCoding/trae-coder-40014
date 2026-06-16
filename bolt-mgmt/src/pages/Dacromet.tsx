import { useState } from 'react';
import { useData } from '../store/DataContext';

const statusBadge = (status: string) => {
  if (status === '已完成') return 'badge-success';
  if (status === '涂覆中') return 'badge-info';
  if (status === '待检') return 'badge-warning';
  return 'badge-gray';
};

const resultBadge = (result: string) => result === '合格' ? 'badge-success' : 'badge-danger';

const specOptions = ['M8', 'M10', 'M12', 'M14', 'M16', 'M20', 'M24'];
const coatingOptions = ['达克罗二代', '达克罗三代', '锌铝涂层'];
const passOptions = ['合格', '不合格'];

const dacrometLabels: Record<string, string> = {
  batchNo: '批次号',
  spec: '规格',
  coatingType: '涂层类型',
  thickness: '涂层厚度(μm)',
  saltSpray: '盐雾试验(h)',
  weight: '涂层重量(g/m²)',
  liquidNo: '浸液编号',
  dipTime: '浸渍时间(min)',
  bakeTemp: '烘烤温度(°C)',
  bakeTime: '烘烤时间(min)',
  adhesion: '附着力测试',
  appearance: '外观检查',
  operator: '操作员',
  status: '状态',
};

const thicknessLabels: Record<string, string> = {
  batchNo: '批次号',
  spec: '规格',
  coatingType: '涂层类型',
  thickness: '涂层厚度(μm)',
  standardThickness: '标准厚度(μm)',
  deviation: '厚度偏差(%)',
  points: '测量点数',
  equipment: '检测设备',
  inspector: '检测员',
  inspectTime: '检测时间',
  result: '判定',
};

const tabs = ['表面达克罗', '镀层厚度检测'];

const emptyDacrometForm = {
  batchNo: '', spec: 'M12', coatingType: '达克罗二代', thickness: '', saltSpray: '',
  weight: '', liquidNo: '', dipTime: '', bakeTemp: '', bakeTime: '',
  adhesion: '合格', appearance: '合格', operator: '',
};

const emptyThicknessForm = {
  batchNo: '', spec: 'M12', coatingType: '达克罗二代', thickness: '',
  standardThickness: '', deviation: '', points: '', equipment: '', inspector: '',
};

const Dacromet: React.FC = () => {
  const { getData, addRecord, deleteRecord } = useData();

  const [activeTab, setActiveTab] = useState(0);
  const [showDacrometModal, setShowDacrometModal] = useState(false);
  const [showThicknessModal, setShowThicknessModal] = useState(false);
  const [detailModal, setDetailModal] = useState(false);
  const [detailRecord, setDetailRecord] = useState<any | null>(null);
  const [detailLabels, setDetailLabels] = useState<Record<string, string>>({});

  const [dacrometForm, setDacrometForm] = useState(emptyDacrometForm);
  const [thicknessForm, setThicknessForm] = useState(emptyThicknessForm);

  const dacrometData = getData('dacromet');
  const thicknessData = getData('coatingThickness');

  const todayCoating = dacrometData.length;
  const qualifiedCount = thicknessData.filter((r: any) => r.result === '合格').length;
  const coatingPassRate = thicknessData.length > 0 ? ((qualifiedCount / thicknessData.length) * 100).toFixed(1) + '%' : '0%';
  const maxSaltSpray = dacrometData.length > 0 ? Math.max(...dacrometData.map((r: any) => Number(r.saltSpray || 0))) + 'h' : '0h';
  const adhesionFailCount = dacrometData.filter((r: any) => r.adhesion === '不合格').length;

  const statCards = [
    { icon: '🔧', color: 'blue' as const, value: `${todayCoating}件`, label: '今日涂覆' },
    { icon: '✅', color: 'green' as const, value: coatingPassRate, label: '涂层合格率' },
    { icon: '🧪', color: 'orange' as const, value: maxSaltSpray, label: '盐雾试验' },
    { icon: '⚠️', color: 'red' as const, value: `${adhesionFailCount}件`, label: '附着力异常' },
  ];

  const openDetail = (record: any, labels: Record<string, string>) => {
    setDetailRecord(record);
    setDetailLabels(labels);
    setDetailModal(true);
  };

  const handleSaveDacromet = () => {
    if (!dacrometForm.batchNo) return;
    addRecord('dacromet', { ...dacrometForm, status: '已完成' });
    setDacrometForm(emptyDacrometForm);
    setShowDacrometModal(false);
  };

  const handleSaveThickness = () => {
    if (!thicknessForm.batchNo) return;
    const now = new Date();
    const inspectTime = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    addRecord('coatingThickness', { ...thicknessForm, inspectTime, result: '合格' });
    setThicknessForm(emptyThicknessForm);
    setShowThicknessModal(false);
  };

  const renderSelect = (value: string, options: string[], onChange: (v: string) => void) => (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      {options.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
    </select>
  );

  return (
    <>
      <div className="page-header">
        <h2>电镀达克罗</h2>
        <p>表面达克罗涂覆与镀层检测管理</p>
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
              <button className="btn btn-primary" onClick={() => setShowDacrometModal(true)}>新增记录</button>
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>批次号</th>
                <th>规格</th>
                <th>涂层类型</th>
                <th>涂层厚度(μm)</th>
                <th>盐雾试验(h)</th>
                <th>涂层重量(g/m²)</th>
                <th>浸液编号</th>
                <th>浸渍时间(min)</th>
                <th>烘烤温度(°C)</th>
                <th>烘烤时间(min)</th>
                <th>附着力测试</th>
                <th>外观检查</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {dacrometData.map((row: any) => (
                <tr key={String(row.batchNo)}>
                  <td>{row.batchNo}</td>
                  <td>{row.spec}</td>
                  <td>{row.coatingType}</td>
                  <td>{row.thickness}</td>
                  <td>{row.saltSpray}</td>
                  <td>{row.weight}</td>
                  <td>{row.liquidNo}</td>
                  <td>{row.dipTime}</td>
                  <td>{row.bakeTemp}</td>
                  <td>{row.bakeTime}</td>
                  <td><span className={`badge ${resultBadge(String(row.adhesion))}`}>{row.adhesion}</span></td>
                  <td><span className={`badge ${resultBadge(String(row.appearance))}`}>{row.appearance}</span></td>
                  <td><span className={`badge ${statusBadge(String(row.status))}`}>{row.status}</span></td>
                  <td>
                    <button className="btn btn-sm btn-outline" onClick={() => openDetail(row, dacrometLabels)}>详情</button>
                    <button className="btn btn-sm btn-danger" style={{ marginLeft: 6 }} onClick={() => deleteRecord('dacromet', String(row.batchNo))}>删除</button>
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
              <button className="btn btn-primary" onClick={() => setShowThicknessModal(true)}>新增检测</button>
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>批次号</th>
                <th>规格</th>
                <th>涂层类型</th>
                <th>涂层厚度(μm)</th>
                <th>标准厚度(μm)</th>
                <th>厚度偏差(%)</th>
                <th>测量点数</th>
                <th>检测设备</th>
                <th>检测员</th>
                <th>检测时间</th>
                <th>判定</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {thicknessData.map((row: any) => (
                <tr key={String(row.batchNo)}>
                  <td>{row.batchNo}</td>
                  <td>{row.spec}</td>
                  <td>{row.coatingType}</td>
                  <td>{row.thickness}</td>
                  <td>{row.standardThickness}</td>
                  <td>{row.deviation}</td>
                  <td>{row.points}</td>
                  <td>{row.equipment}</td>
                  <td>{row.inspector}</td>
                  <td>{row.inspectTime}</td>
                  <td><span className={`badge ${resultBadge(String(row.result))}`}>{row.result}</span></td>
                  <td>
                    <button className="btn btn-sm btn-outline" onClick={() => openDetail(row, thicknessLabels)}>详情</button>
                    <button className="btn btn-sm btn-danger" style={{ marginLeft: 6 }} onClick={() => deleteRecord('coatingThickness', String(row.batchNo))}>删除</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showDacrometModal && (
        <div className="modal-overlay" onClick={() => setShowDacrometModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">新增达克罗涂覆记录</div>
            <div className="form-grid">
              <div className="form-group">
                <label>批次号</label>
                <input type="text" value={dacrometForm.batchNo} onChange={(e) => setDacrometForm({ ...dacrometForm, batchNo: e.target.value })} placeholder="请输入批次号" />
              </div>
              <div className="form-group">
                <label>规格</label>
                {renderSelect(dacrometForm.spec, specOptions, (v) => setDacrometForm({ ...dacrometForm, spec: v }))}
              </div>
              <div className="form-group">
                <label>涂层类型</label>
                {renderSelect(dacrometForm.coatingType, coatingOptions, (v) => setDacrometForm({ ...dacrometForm, coatingType: v }))}
              </div>
              <div className="form-group">
                <label>涂层厚度(μm)</label>
                <input type="number" value={dacrometForm.thickness} onChange={(e) => setDacrometForm({ ...dacrometForm, thickness: e.target.value })} placeholder="请输入涂层厚度" />
              </div>
              <div className="form-group">
                <label>盐雾试验(h)</label>
                <input type="number" value={dacrometForm.saltSpray} onChange={(e) => setDacrometForm({ ...dacrometForm, saltSpray: e.target.value })} placeholder="请输入盐雾试验时间" />
              </div>
              <div className="form-group">
                <label>涂层重量(g/m²)</label>
                <input type="number" value={dacrometForm.weight} onChange={(e) => setDacrometForm({ ...dacrometForm, weight: e.target.value })} placeholder="请输入涂层重量" />
              </div>
              <div className="form-group">
                <label>浸液编号</label>
                <input type="text" value={dacrometForm.liquidNo} onChange={(e) => setDacrometForm({ ...dacrometForm, liquidNo: e.target.value })} placeholder="请输入浸液编号" />
              </div>
              <div className="form-group">
                <label>浸渍时间(min)</label>
                <input type="number" value={dacrometForm.dipTime} onChange={(e) => setDacrometForm({ ...dacrometForm, dipTime: e.target.value })} placeholder="请输入浸渍时间" />
              </div>
              <div className="form-group">
                <label>烘烤温度(°C)</label>
                <input type="number" value={dacrometForm.bakeTemp} onChange={(e) => setDacrometForm({ ...dacrometForm, bakeTemp: e.target.value })} placeholder="请输入烘烤温度" />
              </div>
              <div className="form-group">
                <label>烘烤时间(min)</label>
                <input type="number" value={dacrometForm.bakeTime} onChange={(e) => setDacrometForm({ ...dacrometForm, bakeTime: e.target.value })} placeholder="请输入烘烤时间" />
              </div>
              <div className="form-group">
                <label>附着力测试</label>
                {renderSelect(dacrometForm.adhesion, passOptions, (v) => setDacrometForm({ ...dacrometForm, adhesion: v }))}
              </div>
              <div className="form-group">
                <label>外观检查</label>
                {renderSelect(dacrometForm.appearance, passOptions, (v) => setDacrometForm({ ...dacrometForm, appearance: v }))}
              </div>
              <div className="form-group">
                <label>操作员</label>
                <input type="text" value={dacrometForm.operator} onChange={(e) => setDacrometForm({ ...dacrometForm, operator: e.target.value })} placeholder="请输入操作员" />
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setShowDacrometModal(false)}>取消</button>
              <button className="btn btn-primary" onClick={handleSaveDacromet}>保存</button>
            </div>
          </div>
        </div>
      )}

      {showThicknessModal && (
        <div className="modal-overlay" onClick={() => setShowThicknessModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">新增镀层厚度检测</div>
            <div className="form-grid">
              <div className="form-group">
                <label>批次号</label>
                <input type="text" value={thicknessForm.batchNo} onChange={(e) => setThicknessForm({ ...thicknessForm, batchNo: e.target.value })} placeholder="请输入批次号" />
              </div>
              <div className="form-group">
                <label>规格</label>
                {renderSelect(thicknessForm.spec, specOptions, (v) => setThicknessForm({ ...thicknessForm, spec: v }))}
              </div>
              <div className="form-group">
                <label>涂层类型</label>
                {renderSelect(thicknessForm.coatingType, coatingOptions, (v) => setThicknessForm({ ...thicknessForm, coatingType: v }))}
              </div>
              <div className="form-group">
                <label>涂层厚度(μm)</label>
                <input type="number" value={thicknessForm.thickness} onChange={(e) => setThicknessForm({ ...thicknessForm, thickness: e.target.value })} placeholder="请输入涂层厚度" />
              </div>
              <div className="form-group">
                <label>标准厚度(μm)</label>
                <input type="number" value={thicknessForm.standardThickness} onChange={(e) => setThicknessForm({ ...thicknessForm, standardThickness: e.target.value })} placeholder="请输入标准厚度" />
              </div>
              <div className="form-group">
                <label>厚度偏差(%)</label>
                <input type="number" value={thicknessForm.deviation} onChange={(e) => setThicknessForm({ ...thicknessForm, deviation: e.target.value })} placeholder="请输入厚度偏差" />
              </div>
              <div className="form-group">
                <label>测量点数</label>
                <input type="number" value={thicknessForm.points} onChange={(e) => setThicknessForm({ ...thicknessForm, points: e.target.value })} placeholder="请输入测量点数" />
              </div>
              <div className="form-group">
                <label>检测设备</label>
                <input type="text" value={thicknessForm.equipment} onChange={(e) => setThicknessForm({ ...thicknessForm, equipment: e.target.value })} placeholder="请输入检测设备" />
              </div>
              <div className="form-group">
                <label>检测员</label>
                <input type="text" value={thicknessForm.inspector} onChange={(e) => setThicknessForm({ ...thicknessForm, inspector: e.target.value })} placeholder="请输入检测员" />
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setShowThicknessModal(false)}>取消</button>
              <button className="btn btn-primary" onClick={handleSaveThickness}>保存</button>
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

export default Dacromet;
