import { useState } from 'react';

const statCards = [
  { icon: '🔧', color: 'blue' as const, value: '2,960件', label: '今日涂覆' },
  { icon: '✅', color: 'green' as const, value: '99.2%', label: '涂层合格率' },
  { icon: '🧪', color: 'orange' as const, value: '720h', label: '盐雾试验' },
  { icon: '⚠️', color: 'red' as const, value: '0件', label: '附着力异常' },
];

const dacrometData = [
  { batchNo: 'DK-20260616-001', spec: 'M12', coatingType: '达克罗二代', thickness: 8, saltSpray: 720, weight: 55, liquidNo: 'ZL-2601', dipTime: 30, bakeTemp: 300, bakeTime: 25, adhesion: '合格', appearance: '合格', status: '已完成' },
  { batchNo: 'DK-20260616-002', spec: 'M16', coatingType: '达克罗三代', thickness: 10, saltSpray: 1000, weight: 68, liquidNo: 'ZL-2602', dipTime: 35, bakeTemp: 310, bakeTime: 30, adhesion: '合格', appearance: '合格', status: '已完成' },
  { batchNo: 'DK-20260616-003', spec: 'M10', coatingType: '达克罗二代', thickness: 6, saltSpray: 480, weight: 42, liquidNo: 'ZL-2603', dipTime: 25, bakeTemp: 280, bakeTime: 20, adhesion: '合格', appearance: '合格', status: '涂覆中' },
  { batchNo: 'DK-20260616-004', spec: 'M20', coatingType: '达克罗三代', thickness: 12, saltSpray: 960, weight: 78, liquidNo: 'ZL-2604', dipTime: 40, bakeTemp: 320, bakeTime: 35, adhesion: '合格', appearance: '不合格', status: '待检' },
  { batchNo: 'DK-20260616-005', spec: 'M8', coatingType: '达克罗二代', thickness: 5, saltSpray: 500, weight: 36, liquidNo: 'ZL-2605', dipTime: 20, bakeTemp: 290, bakeTime: 22, adhesion: '合格', appearance: '合格', status: '已完成' },
];

const thicknessData = [
  { batchNo: 'DK-20260616-001', spec: 'M12', coatingType: '达克罗二代', thickness: 8, standardThickness: 8, deviation: 0.0, points: 10, equipment: 'X射线测厚仪', inspector: '王建国', inspectTime: '2026-06-16 10:30', result: '合格' },
  { batchNo: 'DK-20260616-002', spec: 'M16', coatingType: '达克罗三代', thickness: 10, standardThickness: 10, deviation: 0.0, points: 12, equipment: 'X射线测厚仪', inspector: '李明', inspectTime: '2026-06-16 11:15', result: '合格' },
  { batchNo: 'DK-20260616-004', spec: 'M20', coatingType: '达克罗三代', thickness: 11, standardThickness: 12, deviation: -8.3, points: 8, equipment: '磁性测厚仪', inspector: '张伟', inspectTime: '2026-06-16 14:00', result: '不合格' },
  { batchNo: 'DK-20260616-005', spec: 'M8', coatingType: '达克罗二代', thickness: 5.2, standardThickness: 5, deviation: 4.0, points: 10, equipment: 'X射线测厚仪', inspector: '王建国', inspectTime: '2026-06-16 15:45', result: '合格' },
];

const statusBadge = (status: string) => {
  if (status === '已完成') return 'badge-success';
  if (status === '涂覆中') return 'badge-info';
  if (status === '待检') return 'badge-warning';
  return 'badge-gray';
};

const resultBadge = (result: string) => result === '合格' ? 'badge-success' : 'badge-danger';

const tabs = ['表面达克罗', '镀层厚度检测'];

const Dacromet: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [showModal, setShowModal] = useState(false);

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
              <button className="btn btn-primary" onClick={() => setShowModal(true)}>新增记录</button>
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
              {dacrometData.map((row) => (
                <tr key={row.batchNo}>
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
                  <td><span className={`badge ${resultBadge(row.adhesion)}`}>{row.adhesion}</span></td>
                  <td><span className={`badge ${resultBadge(row.appearance)}`}>{row.appearance}</span></td>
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
              {thicknessData.map((row) => (
                <tr key={row.batchNo}>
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
            <div className="modal-title">新增达克罗涂覆记录</div>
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
                <label>涂层类型</label>
                <select>
                  <option value="达克罗二代">达克罗二代</option>
                  <option value="达克罗三代">达克罗三代</option>
                  <option value="锌铝涂层">锌铝涂层</option>
                </select>
              </div>
              <div className="form-group">
                <label>浸液编号</label>
                <input type="text" placeholder="请输入浸液编号" />
              </div>
              <div className="form-group">
                <label>浸渍时间</label>
                <input type="number" placeholder="请输入浸渍时间" />
              </div>
              <div className="form-group">
                <label>烘烤温度</label>
                <input type="number" placeholder="请输入烘烤温度" />
              </div>
              <div className="form-group">
                <label>烘烤时间</label>
                <input type="number" placeholder="请输入烘烤时间" />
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

export default Dacromet;
