import { useState } from 'react';
import { useData } from '../store/DataContext';

const SPEC_OPTIONS = ['M8', 'M10', 'M12', 'M14', 'M16', 'M20', 'M24'];

const gaugeBadge = (val: string) => val === '合格' || val === '通过' ? 'badge-success' : 'badge-danger';

const statusBadge = (status: string) => {
  if (status === '已完成' || status === '合格') return 'badge-success';
  if (status === '异常' || status === '不合格') return 'badge-danger';
  if (status === '生产中') return 'badge-info';
  return 'badge-gray';
};

const threadLabelMap: Record<string, string> = {
  batchNo: '批次号', spec: '规格', threadSpec: '螺纹规格', pitch: '螺距(mm)',
  threadLen: '螺纹长度(mm)', method: '搓丝方式', moldNo: '模具编号',
  speed: '搓丝速度(r/min)', force: '搓丝力(kN)', goGauge: '通规',
  noGoGauge: '止规', pitchDev: '螺距偏差(μm)', operator: '操作员', status: '状态',
};

const gaugeLabelMap: Record<string, string> = {
  batchNo: '批次号', spec: '规格', threadSpec: '螺纹规格',
  goResult: '通规结果', noGoResult: '止规结果', inspector: '检测员',
  time: '检测时间', judgment: '判定',
};

const emptyThreadForm = {
  batchNo: '', spec: 'M10', threadSpec: '', pitch: '', threadLen: '',
  method: '搓丝', moldNo: '', speed: '', force: '',
  goGauge: '合格', noGoGauge: '合格', pitchDev: '', operator: '',
};

const emptyGaugeForm = {
  batchNo: '', spec: 'M10', threadSpec: '',
  goResult: '通过', noGoResult: '不通过', inspector: '',
};

const ThreadRolling: React.FC = () => {
  const { getData, addRecord, deleteRecord } = useData();

  const threadRolling = getData('threadRolling');
  const threadGauge = getData('threadGauge');

  const [activeTab, setActiveTab] = useState(0);
  const [showThreadModal, setShowThreadModal] = useState(false);
  const [showGaugeModal, setShowGaugeModal] = useState(false);
  const [detailModal, setDetailModal] = useState(false);
  const [detailRecord, setDetailRecord] = useState<any | null>(null);
  const [detailLabelMap, setDetailLabelMap] = useState<Record<string, string>>({});

  const [threadForm, setThreadForm] = useState(emptyThreadForm);
  const [gaugeForm, setGaugeForm] = useState(emptyGaugeForm);

  const qualified = threadRolling.filter(r => r.goGauge === '合格' && r.noGoGauge === '合格').length;
  const total = threadRolling.length;
  const qualRate = total > 0 ? ((qualified / total) * 100).toFixed(1) + '%' : '-';
  const currentMold = total > 0 ? (threadRolling[total - 1] as any).moldNo as string || '-' : '-';
  const gaugeAbnormal = threadGauge.filter(r => r.judgment === '不合格').length;

  const statCards = [
    { icon: '🔩', color: 'blue' as const, value: `${total}件`, label: '今日加工' },
    { icon: '✅', color: 'green' as const, value: qualRate, label: '螺纹合格率' },
    { icon: '⚙️', color: 'orange' as const, value: currentMold, label: '当前搓丝模' },
    { icon: '⚠️', color: 'red' as const, value: `${gaugeAbnormal}件`, label: '通止规异常' },
  ];

  const handleThreadSave = () => {
    addRecord('threadRolling', { ...threadForm, status: '已完成' });
    setThreadForm(emptyThreadForm);
    setShowThreadModal(false);
  };

  const handleGaugeSave = () => {
    const judgment = gaugeForm.goResult === '通过' && gaugeForm.noGoResult === '不通过' ? '合格' : '不合格';
    const time = new Date().toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(/\//g, '-');
    addRecord('threadGauge', { ...gaugeForm, goResult: gaugeForm.goResult, noGoResult: gaugeForm.noGoResult, judgment, time });
    setGaugeForm(emptyGaugeForm);
    setShowGaugeModal(false);
  };

  const openDetail = (record: any, labels: Record<string, string>) => {
    setDetailRecord(record);
    setDetailLabelMap(labels);
    setDetailModal(true);
  };

  return (
    <>
      <div className="page-header">
        <h2>搓丝滚丝</h2>
        <p>搓丝螺纹加工工艺管理</p>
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
          搓丝螺纹加工
        </button>
        <button
          className={`section-tab${activeTab === 1 ? ' active' : ''}`}
          onClick={() => setActiveTab(1)}
        >
          通止规检测
        </button>
      </div>

      {activeTab === 0 && (
        <div className="card">
          <div className="toolbar">
            <div className="toolbar-left">
              <button className="btn btn-primary" onClick={() => setShowThreadModal(true)}>新增记录</button>
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>批次号</th>
                <th>规格</th>
                <th>螺纹规格</th>
                <th>螺距(mm)</th>
                <th>螺纹长度(mm)</th>
                <th>搓丝方式</th>
                <th>模具编号</th>
                <th>搓丝速度(r/min)</th>
                <th>搓丝力(kN)</th>
                <th>通规</th>
                <th>止规</th>
                <th>螺距偏差(μm)</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {threadRolling.map((row) => (
                <tr key={row.batchNo as string}>
                  <td>{row.batchNo}</td>
                  <td>{row.spec}</td>
                  <td>{row.threadSpec}</td>
                  <td>{row.pitch}</td>
                  <td>{row.threadLen}</td>
                  <td>{row.method}</td>
                  <td>{row.moldNo}</td>
                  <td>{row.speed}</td>
                  <td>{row.force}</td>
                  <td><span className={`badge ${gaugeBadge(row.goGauge as string)}`}>{row.goGauge}</span></td>
                  <td><span className={`badge ${gaugeBadge(row.noGoGauge as string)}`}>{row.noGoGauge}</span></td>
                  <td>{row.pitchDev}</td>
                  <td><span className={`badge ${statusBadge(row.status as string)}`}>{row.status}</span></td>
                  <td>
                    <button className="btn btn-sm btn-outline" onClick={() => openDetail(row, threadLabelMap)}>详情</button>
                    <button className="btn btn-sm btn-danger" style={{ marginLeft: 6 }} onClick={() => deleteRecord('threadRolling', row.batchNo as string)}>删除</button>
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
              <button className="btn btn-primary" onClick={() => setShowGaugeModal(true)}>新增检测</button>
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
              {threadGauge.map((row) => (
                <tr key={row.batchNo as string}>
                  <td>{row.batchNo}</td>
                  <td>{row.spec}</td>
                  <td>{row.threadSpec}</td>
                  <td><span className={`badge ${gaugeBadge(row.goResult as string)}`}>{row.goResult}</span></td>
                  <td><span className={`badge ${gaugeBadge(row.noGoResult as string)}`}>{row.noGoResult}</span></td>
                  <td>{row.inspector}</td>
                  <td>{row.time}</td>
                  <td><span className={`badge ${statusBadge(row.judgment as string)}`}>{row.judgment}</span></td>
                  <td>
                    <button className="btn btn-sm btn-outline" onClick={() => openDetail(row, gaugeLabelMap)}>详情</button>
                    <button className="btn btn-sm btn-danger" style={{ marginLeft: 6 }} onClick={() => deleteRecord('threadGauge', row.batchNo as string)}>删除</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showThreadModal && (
        <div className="modal-overlay" onClick={() => setShowThreadModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">新增搓丝螺纹加工记录</div>
            <div className="form-grid">
              <div className="form-group">
                <label>批次号</label>
                <input type="text" value={threadForm.batchNo} onChange={(e) => setThreadForm({ ...threadForm, batchNo: e.target.value })} placeholder="请输入批次号" />
              </div>
              <div className="form-group">
                <label>规格</label>
                <select value={threadForm.spec} onChange={(e) => setThreadForm({ ...threadForm, spec: e.target.value })}>
                  {SPEC_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>螺纹规格</label>
                <input type="text" value={threadForm.threadSpec} onChange={(e) => setThreadForm({ ...threadForm, threadSpec: e.target.value })} placeholder="请输入螺纹规格" />
              </div>
              <div className="form-group">
                <label>螺距(mm)</label>
                <input type="number" value={threadForm.pitch} onChange={(e) => setThreadForm({ ...threadForm, pitch: e.target.value })} placeholder="请输入螺距" />
              </div>
              <div className="form-group">
                <label>螺纹长度(mm)</label>
                <input type="number" value={threadForm.threadLen} onChange={(e) => setThreadForm({ ...threadForm, threadLen: e.target.value })} placeholder="请输入螺纹长度" />
              </div>
              <div className="form-group">
                <label>搓丝方式</label>
                <select value={threadForm.method} onChange={(e) => setThreadForm({ ...threadForm, method: e.target.value })}>
                  <option value="搓丝">搓丝</option>
                  <option value="滚丝">滚丝</option>
                </select>
              </div>
              <div className="form-group">
                <label>模具编号</label>
                <input type="text" value={threadForm.moldNo} onChange={(e) => setThreadForm({ ...threadForm, moldNo: e.target.value })} placeholder="请输入模具编号" />
              </div>
              <div className="form-group">
                <label>搓丝速度(r/min)</label>
                <input type="number" value={threadForm.speed} onChange={(e) => setThreadForm({ ...threadForm, speed: e.target.value })} placeholder="请输入搓丝速度" />
              </div>
              <div className="form-group">
                <label>搓丝力(kN)</label>
                <input type="number" value={threadForm.force} onChange={(e) => setThreadForm({ ...threadForm, force: e.target.value })} placeholder="请输入搓丝力" />
              </div>
              <div className="form-group">
                <label>通规</label>
                <select value={threadForm.goGauge} onChange={(e) => setThreadForm({ ...threadForm, goGauge: e.target.value })}>
                  <option value="合格">合格</option>
                  <option value="不合格">不合格</option>
                </select>
              </div>
              <div className="form-group">
                <label>止规</label>
                <select value={threadForm.noGoGauge} onChange={(e) => setThreadForm({ ...threadForm, noGoGauge: e.target.value })}>
                  <option value="合格">合格</option>
                  <option value="不合格">不合格</option>
                </select>
              </div>
              <div className="form-group">
                <label>螺距偏差(μm)</label>
                <input type="number" value={threadForm.pitchDev} onChange={(e) => setThreadForm({ ...threadForm, pitchDev: e.target.value })} placeholder="请输入螺距偏差" />
              </div>
              <div className="form-group">
                <label>操作员</label>
                <input type="text" value={threadForm.operator} onChange={(e) => setThreadForm({ ...threadForm, operator: e.target.value })} placeholder="请输入操作员" />
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setShowThreadModal(false)}>取消</button>
              <button className="btn btn-primary" onClick={handleThreadSave}>保存</button>
            </div>
          </div>
        </div>
      )}

      {showGaugeModal && (
        <div className="modal-overlay" onClick={() => setShowGaugeModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">新增通止规检测记录</div>
            <div className="form-grid">
              <div className="form-group">
                <label>批次号</label>
                <input type="text" value={gaugeForm.batchNo} onChange={(e) => setGaugeForm({ ...gaugeForm, batchNo: e.target.value })} placeholder="请输入批次号" />
              </div>
              <div className="form-group">
                <label>规格</label>
                <select value={gaugeForm.spec} onChange={(e) => setGaugeForm({ ...gaugeForm, spec: e.target.value })}>
                  {SPEC_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>螺纹规格</label>
                <input type="text" value={gaugeForm.threadSpec} onChange={(e) => setGaugeForm({ ...gaugeForm, threadSpec: e.target.value })} placeholder="请输入螺纹规格" />
              </div>
              <div className="form-group">
                <label>通规结果</label>
                <select value={gaugeForm.goResult} onChange={(e) => setGaugeForm({ ...gaugeForm, goResult: e.target.value })}>
                  <option value="通过">通过</option>
                  <option value="不通过">不通过</option>
                </select>
              </div>
              <div className="form-group">
                <label>止规结果</label>
                <select value={gaugeForm.noGoResult} onChange={(e) => setGaugeForm({ ...gaugeForm, noGoResult: e.target.value })}>
                  <option value="通过">通过</option>
                  <option value="不通过">不通过</option>
                </select>
              </div>
              <div className="form-group">
                <label>检测员</label>
                <input type="text" value={gaugeForm.inspector} onChange={(e) => setGaugeForm({ ...gaugeForm, inspector: e.target.value })} placeholder="请输入检测员" />
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setShowGaugeModal(false)}>取消</button>
              <button className="btn btn-primary" onClick={handleGaugeSave}>保存</button>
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
                  <label>{detailLabelMap[key] || key}</label>
                  <span>{String(value ?? '')}</span>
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

export default ThreadRolling;
