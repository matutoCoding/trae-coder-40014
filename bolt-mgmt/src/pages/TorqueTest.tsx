import { useState } from 'react';
import { useData } from '../store/DataContext';

const resultBadge = (result: string) => result === '合格' ? 'badge-success' : 'badge-danger';

const specOptions = ['M8', 'M10', 'M12', 'M14', 'M16', 'M20', 'M24'];
const qualifyOptions = ['合格', '不合格'];
const fractureOptions = ['杆部', '螺纹'];

const tabs = ['螺纹通止规', '保证载荷试验', '楔负载试验', '扭矩系数检测'];

const gaugeLabelMap: Record<string, string> = {
  batchNo: '批次号', spec: '规格', threadSpec: '螺纹规格', goResult: '通规结果',
  nogoResult: '止规结果', inspector: '检测员', inspectTime: '检测时间', judgment: '判定',
};

const proofLabelMap: Record<string, string> = {
  batchNo: '批次号', spec: '规格', threadSpec: '螺纹规格', proofLoad: '保证载荷(kN)',
  standardLoad: '标准载荷(kN)', holdTime: '载荷保持时间(s)', permanentDeform: '永久变形(mm)',
  inspector: '检测员', inspectTime: '检测时间', result: '结果',
};

const wedgeLabelMap: Record<string, string> = {
  batchNo: '批次号', spec: '规格', wedgeLoad: '楔负载(kN)', wedgeAngle: '楔角(°)',
  standardLoad: '标准载荷(kN)', fracturePos: '断裂位置', inspector: '检测员',
  inspectTime: '检测时间', result: '结果',
};

const coeffLabelMap: Record<string, string> = {
  batchNo: '批次号', spec: '规格', torqueValue: '扭矩值(N·m)', torqueCoeff: '扭矩系数',
  frictionCoeff: '摩擦系数', axialForce: '轴力(kN)', standardRange: '标准系数范围',
  inspector: '检测员', inspectTime: '检测时间', result: '结果',
};

const labelMaps = [gaugeLabelMap, proofLabelMap, wedgeLabelMap, coeffLabelMap];

const initGaugeForm = { batchNo: '', spec: 'M10', threadSpec: '', goResult: '合格', nogoResult: '合格', inspector: '' };
const initProofForm = { batchNo: '', spec: 'M10', threadSpec: '', proofLoad: '', standardLoad: '', holdTime: '', permanentDeform: '', inspector: '' };
const initWedgeForm = { batchNo: '', spec: 'M10', wedgeLoad: '', wedgeAngle: '', standardLoad: '', fracturePos: '杆部', inspector: '' };
const initCoeffForm = { batchNo: '', spec: 'M10', torqueValue: '', torqueCoeff: '', frictionCoeff: '', axialForce: '', standardRange: '', inspector: '' };

const now = () => new Date().toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(/\//g, '-');

const TorqueTest: React.FC = () => {
  const { getData, addRecord, deleteRecord } = useData();
  const [activeTab, setActiveTab] = useState(0);
  const [modalKey, setModalKey] = useState<number | null>(null);
  const [detailModal, setDetailModal] = useState(false);
  const [detailRecord, setDetailRecord] = useState<any | null>(null);
  const [gaugeForm, setGaugeForm] = useState(initGaugeForm);
  const [proofForm, setProofForm] = useState(initProofForm);
  const [wedgeForm, setWedgeForm] = useState(initWedgeForm);
  const [coeffForm, setCoeffForm] = useState(initCoeffForm);

  const gaugeData = getData('torqueGauge');
  const proofData = getData('proofLoad');
  const wedgeData = getData('wedgeLoad');
  const coeffData = getData('torqueCoeff');

  const totalCount = gaugeData.length + proofData.length + wedgeData.length + coeffData.length;
  const qualifiedCount =
    gaugeData.filter((r: any) => r.judgment === '合格').length +
    proofData.filter((r: any) => r.result === '合格').length +
    wedgeData.filter((r: any) => r.result === '合格').length +
    coeffData.filter((r: any) => r.result === '合格').length;
  const passRate = totalCount > 0 ? ((qualifiedCount / totalCount) * 100).toFixed(1) + '%' : '0%';
  const wedgeAbnormal = wedgeData.filter((r: any) => r.result === '不合格').length;

  const coeffValues = coeffData.map((r: any) => Number(r.torqueCoeff)).filter(v => !isNaN(v));
  const coeffDeviation = coeffValues.length >= 2
    ? '±' + ((Math.max(...coeffValues) - Math.min(...coeffValues)) / 2).toFixed(3)
    : coeffValues.length === 1
      ? '±0.000'
      : '--';

  const statCards = [
    { icon: '🔍', color: 'blue' as const, value: `${totalCount}件`, label: '今日检测' },
    { icon: '✅', color: 'green' as const, value: passRate, label: '综合合格率' },
    { icon: '⚡', color: 'orange' as const, value: `${wedgeAbnormal}件`, label: '楔负载异常' },
    { icon: '📐', color: 'red' as const, value: coeffDeviation, label: '扭矩系数偏差' },
  ];

  const handleGaugeSave = () => {
    const judgment = gaugeForm.goResult === '合格' && gaugeForm.nogoResult === '合格' ? '合格' : '不合格';
    addRecord('torqueGauge', { ...gaugeForm, inspectTime: now(), judgment });
    setGaugeForm(initGaugeForm);
    setModalKey(null);
  };

  const handleProofSave = () => {
    addRecord('proofLoad', { ...proofForm, inspectTime: now(), result: '合格' });
    setProofForm(initProofForm);
    setModalKey(null);
  };

  const handleWedgeSave = () => {
    addRecord('wedgeLoad', { ...wedgeForm, inspectTime: now(), result: '合格' });
    setWedgeForm(initWedgeForm);
    setModalKey(null);
  };

  const handleCoeffSave = () => {
    addRecord('torqueCoeff', { ...coeffForm, inspectTime: now(), result: '合格' });
    setCoeffForm(initCoeffForm);
    setModalKey(null);
  };

  const openDetail = (record: any) => {
    setDetailRecord(record);
    setDetailModal(true);
  };

  const detailLabels = labelMaps[activeTab];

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
              <button className="btn btn-primary" onClick={() => setModalKey(0)}>新增检测</button>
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
              {gaugeData.map((row: any) => (
                <tr key={String(row.batchNo)}>
                  <td>{String(row.batchNo)}</td>
                  <td>{String(row.spec)}</td>
                  <td>{String(row.threadSpec)}</td>
                  <td><span className={`badge ${resultBadge(String(row.goResult))}`}>{String(row.goResult)}</span></td>
                  <td><span className={`badge ${resultBadge(String(row.nogoResult))}`}>{String(row.nogoResult)}</span></td>
                  <td>{String(row.inspector)}</td>
                  <td>{String(row.inspectTime)}</td>
                  <td><span className={`badge ${resultBadge(String(row.judgment))}`}>{String(row.judgment)}</span></td>
                  <td>
                    <button className="btn btn-sm btn-outline" onClick={() => openDetail(row)}>详情</button>
                    <button className="btn btn-sm btn-danger" style={{ marginLeft: 6 }} onClick={() => deleteRecord('torqueGauge', String(row.batchNo))}>删除</button>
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
              <button className="btn btn-primary" onClick={() => setModalKey(1)}>新增试验</button>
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
              {proofData.map((row: any) => (
                <tr key={String(row.batchNo)}>
                  <td>{String(row.batchNo)}</td>
                  <td>{String(row.spec)}</td>
                  <td>{String(row.threadSpec)}</td>
                  <td>{String(row.proofLoad)}</td>
                  <td>{String(row.standardLoad)}</td>
                  <td>{String(row.holdTime)}</td>
                  <td>{String(row.permanentDeform)}</td>
                  <td>{String(row.inspector)}</td>
                  <td>{String(row.inspectTime)}</td>
                  <td><span className={`badge ${resultBadge(String(row.result))}`}>{String(row.result)}</span></td>
                  <td>
                    <button className="btn btn-sm btn-outline" onClick={() => openDetail(row)}>详情</button>
                    <button className="btn btn-sm btn-danger" style={{ marginLeft: 6 }} onClick={() => deleteRecord('proofLoad', String(row.batchNo))}>删除</button>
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
              <button className="btn btn-primary" onClick={() => setModalKey(2)}>新增试验</button>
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
              {wedgeData.map((row: any) => (
                <tr key={String(row.batchNo)}>
                  <td>{String(row.batchNo)}</td>
                  <td>{String(row.spec)}</td>
                  <td>{String(row.wedgeLoad)}</td>
                  <td>{String(row.wedgeAngle)}</td>
                  <td>{String(row.standardLoad)}</td>
                  <td>{String(row.fracturePos)}</td>
                  <td>{String(row.inspector)}</td>
                  <td>{String(row.inspectTime)}</td>
                  <td><span className={`badge ${resultBadge(String(row.result))}`}>{String(row.result)}</span></td>
                  <td>
                    <button className="btn btn-sm btn-outline" onClick={() => openDetail(row)}>详情</button>
                    <button className="btn btn-sm btn-danger" style={{ marginLeft: 6 }} onClick={() => deleteRecord('wedgeLoad', String(row.batchNo))}>删除</button>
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
              <button className="btn btn-primary" onClick={() => setModalKey(3)}>新增检测</button>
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
              {coeffData.map((row: any) => (
                <tr key={String(row.batchNo)}>
                  <td>{String(row.batchNo)}</td>
                  <td>{String(row.spec)}</td>
                  <td>{String(row.torqueValue)}</td>
                  <td>{String(row.torqueCoeff)}</td>
                  <td>{String(row.frictionCoeff)}</td>
                  <td>{String(row.axialForce)}</td>
                  <td>{String(row.standardRange)}</td>
                  <td>{String(row.inspector)}</td>
                  <td>{String(row.inspectTime)}</td>
                  <td><span className={`badge ${resultBadge(String(row.result))}`}>{String(row.result)}</span></td>
                  <td>
                    <button className="btn btn-sm btn-outline" onClick={() => openDetail(row)}>详情</button>
                    <button className="btn btn-sm btn-danger" style={{ marginLeft: 6 }} onClick={() => deleteRecord('torqueCoeff', String(row.batchNo))}>删除</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalKey === 0 && (
        <div className="modal-overlay" onClick={() => setModalKey(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">新增螺纹通止规检测</div>
            <div className="form-grid">
              <div className="form-group">
                <label>批次号</label>
                <input type="text" placeholder="请输入批次号" value={gaugeForm.batchNo} onChange={(e) => setGaugeForm({ ...gaugeForm, batchNo: e.target.value })} />
              </div>
              <div className="form-group">
                <label>规格</label>
                <select value={gaugeForm.spec} onChange={(e) => setGaugeForm({ ...gaugeForm, spec: e.target.value })}>
                  {specOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>螺纹规格</label>
                <input type="text" placeholder="请输入螺纹规格" value={gaugeForm.threadSpec} onChange={(e) => setGaugeForm({ ...gaugeForm, threadSpec: e.target.value })} />
              </div>
              <div className="form-group">
                <label>通规结果</label>
                <select value={gaugeForm.goResult} onChange={(e) => setGaugeForm({ ...gaugeForm, goResult: e.target.value })}>
                  {qualifyOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>止规结果</label>
                <select value={gaugeForm.nogoResult} onChange={(e) => setGaugeForm({ ...gaugeForm, nogoResult: e.target.value })}>
                  {qualifyOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>检测员</label>
                <input type="text" placeholder="请输入检测员" value={gaugeForm.inspector} onChange={(e) => setGaugeForm({ ...gaugeForm, inspector: e.target.value })} />
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setModalKey(null)}>取消</button>
              <button className="btn btn-primary" onClick={handleGaugeSave}>保存</button>
            </div>
          </div>
        </div>
      )}

      {modalKey === 1 && (
        <div className="modal-overlay" onClick={() => setModalKey(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">新增保证载荷试验</div>
            <div className="form-grid">
              <div className="form-group">
                <label>批次号</label>
                <input type="text" placeholder="请输入批次号" value={proofForm.batchNo} onChange={(e) => setProofForm({ ...proofForm, batchNo: e.target.value })} />
              </div>
              <div className="form-group">
                <label>规格</label>
                <select value={proofForm.spec} onChange={(e) => setProofForm({ ...proofForm, spec: e.target.value })}>
                  {specOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>螺纹规格</label>
                <input type="text" placeholder="请输入螺纹规格" value={proofForm.threadSpec} onChange={(e) => setProofForm({ ...proofForm, threadSpec: e.target.value })} />
              </div>
              <div className="form-group">
                <label>保证载荷(kN)</label>
                <input type="number" placeholder="请输入保证载荷" value={proofForm.proofLoad} onChange={(e) => setProofForm({ ...proofForm, proofLoad: e.target.value })} />
              </div>
              <div className="form-group">
                <label>标准载荷(kN)</label>
                <input type="number" placeholder="请输入标准载荷" value={proofForm.standardLoad} onChange={(e) => setProofForm({ ...proofForm, standardLoad: e.target.value })} />
              </div>
              <div className="form-group">
                <label>载荷保持时间(s)</label>
                <input type="number" placeholder="请输入保持时间" value={proofForm.holdTime} onChange={(e) => setProofForm({ ...proofForm, holdTime: e.target.value })} />
              </div>
              <div className="form-group">
                <label>永久变形(mm)</label>
                <input type="number" placeholder="请输入永久变形" value={proofForm.permanentDeform} onChange={(e) => setProofForm({ ...proofForm, permanentDeform: e.target.value })} />
              </div>
              <div className="form-group">
                <label>检测员</label>
                <input type="text" placeholder="请输入检测员" value={proofForm.inspector} onChange={(e) => setProofForm({ ...proofForm, inspector: e.target.value })} />
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setModalKey(null)}>取消</button>
              <button className="btn btn-primary" onClick={handleProofSave}>保存</button>
            </div>
          </div>
        </div>
      )}

      {modalKey === 2 && (
        <div className="modal-overlay" onClick={() => setModalKey(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">新增楔负载试验</div>
            <div className="form-grid">
              <div className="form-group">
                <label>批次号</label>
                <input type="text" placeholder="请输入批次号" value={wedgeForm.batchNo} onChange={(e) => setWedgeForm({ ...wedgeForm, batchNo: e.target.value })} />
              </div>
              <div className="form-group">
                <label>规格</label>
                <select value={wedgeForm.spec} onChange={(e) => setWedgeForm({ ...wedgeForm, spec: e.target.value })}>
                  {specOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>楔负载(kN)</label>
                <input type="number" placeholder="请输入楔负载" value={wedgeForm.wedgeLoad} onChange={(e) => setWedgeForm({ ...wedgeForm, wedgeLoad: e.target.value })} />
              </div>
              <div className="form-group">
                <label>楔角(°)</label>
                <input type="number" placeholder="请输入楔角" value={wedgeForm.wedgeAngle} onChange={(e) => setWedgeForm({ ...wedgeForm, wedgeAngle: e.target.value })} />
              </div>
              <div className="form-group">
                <label>标准载荷(kN)</label>
                <input type="number" placeholder="请输入标准载荷" value={wedgeForm.standardLoad} onChange={(e) => setWedgeForm({ ...wedgeForm, standardLoad: e.target.value })} />
              </div>
              <div className="form-group">
                <label>断裂位置</label>
                <select value={wedgeForm.fracturePos} onChange={(e) => setWedgeForm({ ...wedgeForm, fracturePos: e.target.value })}>
                  {fractureOptions.map((f) => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>检测员</label>
                <input type="text" placeholder="请输入检测员" value={wedgeForm.inspector} onChange={(e) => setWedgeForm({ ...wedgeForm, inspector: e.target.value })} />
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setModalKey(null)}>取消</button>
              <button className="btn btn-primary" onClick={handleWedgeSave}>保存</button>
            </div>
          </div>
        </div>
      )}

      {modalKey === 3 && (
        <div className="modal-overlay" onClick={() => setModalKey(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">新增扭矩系数检测</div>
            <div className="form-grid">
              <div className="form-group">
                <label>批次号</label>
                <input type="text" placeholder="请输入批次号" value={coeffForm.batchNo} onChange={(e) => setCoeffForm({ ...coeffForm, batchNo: e.target.value })} />
              </div>
              <div className="form-group">
                <label>规格</label>
                <select value={coeffForm.spec} onChange={(e) => setCoeffForm({ ...coeffForm, spec: e.target.value })}>
                  {specOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>扭矩值(N·m)</label>
                <input type="number" placeholder="请输入扭矩值" value={coeffForm.torqueValue} onChange={(e) => setCoeffForm({ ...coeffForm, torqueValue: e.target.value })} />
              </div>
              <div className="form-group">
                <label>扭矩系数</label>
                <input type="number" step="0.001" placeholder="请输入扭矩系数" value={coeffForm.torqueCoeff} onChange={(e) => setCoeffForm({ ...coeffForm, torqueCoeff: e.target.value })} />
              </div>
              <div className="form-group">
                <label>摩擦系数</label>
                <input type="number" step="0.01" placeholder="请输入摩擦系数" value={coeffForm.frictionCoeff} onChange={(e) => setCoeffForm({ ...coeffForm, frictionCoeff: e.target.value })} />
              </div>
              <div className="form-group">
                <label>轴力(kN)</label>
                <input type="number" placeholder="请输入轴力" value={coeffForm.axialForce} onChange={(e) => setCoeffForm({ ...coeffForm, axialForce: e.target.value })} />
              </div>
              <div className="form-group">
                <label>标准系数范围</label>
                <input type="text" placeholder="如 0.11~0.16" value={coeffForm.standardRange} onChange={(e) => setCoeffForm({ ...coeffForm, standardRange: e.target.value })} />
              </div>
              <div className="form-group">
                <label>检测员</label>
                <input type="text" placeholder="请输入检测员" value={coeffForm.inspector} onChange={(e) => setCoeffForm({ ...coeffForm, inspector: e.target.value })} />
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setModalKey(null)}>取消</button>
              <button className="btn btn-primary" onClick={handleCoeffSave}>保存</button>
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

export default TorqueTest;
