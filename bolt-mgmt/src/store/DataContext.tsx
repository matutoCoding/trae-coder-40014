import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

type DataStore = Record<string, any[]>;

const STORAGE_KEY = 'bolt-mgmt-data';

const defaultData: DataStore = {
  picklingAnnealing: [
    { batchNo: 'SA-20260616-001', steel: '10.9级', diameter: 8.0, temp: 720, time: 6, coolingMethod: '炉冷', hardnessBefore: 92, hardnessAfter: 62, grade: '4级', acidType: '盐酸', acidConcentration: 15.0, operator: '张伟', status: '合格' },
    { batchNo: 'SA-20260616-002', steel: '8.8级', diameter: 10.0, temp: 710, time: 5.5, coolingMethod: '空冷', hardnessBefore: 88, hardnessAfter: 58, grade: '3级', acidType: '硫酸', acidConcentration: 12.0, operator: '李强', status: '合格' },
    { batchNo: 'SA-20260616-003', steel: '12.9级', diameter: 6.0, temp: 730, time: 7, coolingMethod: '风冷', hardnessBefore: 95, hardnessAfter: 65, grade: '5级', acidType: '盐酸', acidConcentration: 15.5, operator: '王磊', status: '退火中' },
    { batchNo: 'SA-20260615-012', steel: '10.9级', diameter: 12.0, temp: 720, time: 6, coolingMethod: '炉冷', hardnessBefore: 90, hardnessAfter: 60, grade: '4级', acidType: '硫酸', acidConcentration: 11.5, operator: '赵敏', status: '合格' },
    { batchNo: 'SA-20260615-011', steel: '8.8级', diameter: 14.0, temp: 715, time: 5, coolingMethod: '空冷', hardnessBefore: 85, hardnessAfter: 70, grade: '2级', acidType: '盐酸', acidConcentration: 14.0, operator: '刘洋', status: '不合格' },
  ],
  picklingAcid: [
    { batchNo: 'PK-20260616-001', steel: '10.9级', diameter: 8.0, acidType: '盐酸', concentration: 15.0, time: 25, operator: '张伟', status: '已完成' },
    { batchNo: 'PK-20260616-002', steel: '8.8级', diameter: 10.0, acidType: '硫酸', concentration: 12.0, time: 30, operator: '李强', status: '处理中' },
    { batchNo: 'PK-20260616-003', steel: '12.9级', diameter: 6.0, acidType: '盐酸', concentration: 15.5, time: 20, operator: '王磊', status: '已完成' },
    { batchNo: 'PK-20260615-008', steel: '10.9级', diameter: 12.0, acidType: '硫酸', concentration: 11.5, time: 35, operator: '赵敏', status: '异常' },
  ],
  coldHeading: [
    { batchNo: 'CH-20260616-001', spec: 'M10', blankDia: 9.85, blankLen: 48.2, headDia: 17.85, headHt: 6.8, headType: '六角头', moldNo: 'M-101', stationCount: 5, force: 320, crack: '合格', deviation: 0.05, operator: '张伟', status: '已完成' },
    { batchNo: 'CH-20260616-002', spec: 'M12', blankDia: 11.82, blankLen: 58.5, headDia: 21.50, headHt: 8.1, headType: '六角头', moldNo: 'M-102', stationCount: 5, force: 450, crack: '合格', deviation: 0.08, operator: '李强', status: '已完成' },
    { batchNo: 'CH-20260616-003', spec: 'M16', blankDia: 15.80, blankLen: 72.0, headDia: 28.50, headHt: 10.5, headType: '六角头', moldNo: 'M-103', stationCount: 6, force: 680, crack: '不合格', deviation: 0.22, operator: '王磊', status: '异常' },
    { batchNo: 'CH-20260616-004', spec: 'M20', blankDia: 19.78, blankLen: 88.6, headDia: 35.20, headHt: 13.0, headType: '六角头', moldNo: 'M-104', stationCount: 6, force: 920, crack: '合格', deviation: 0.06, operator: '赵敏', status: '生产中' },
    { batchNo: 'CH-20260616-005', spec: 'M8', blankDia: 7.88, blankLen: 38.0, headDia: 14.20, headHt: 5.4, headType: '半圆头', moldNo: 'M-105', stationCount: 4, force: 210, crack: '合格', deviation: 0.03, operator: '刘洋', status: '已完成' },
    { batchNo: 'CH-20260616-006', spec: 'M14', blankDia: 13.82, blankLen: 65.3, headDia: 24.80, headHt: 9.2, headType: '沉头', moldNo: 'M-106', stationCount: 5, force: 550, crack: '不合格', deviation: 0.18, operator: '陈辉', status: '待检' },
  ],
  threadRolling: [
    { batchNo: 'TR-20260616-001', spec: 'M10', threadSpec: 'M10×1.5', pitch: 1.5, threadLen: 26, method: '搓丝', moldNo: 'R-08', speed: 45, force: 28, goGauge: '合格', noGoGauge: '合格', pitchDev: 3, operator: '张伟', status: '已完成' },
    { batchNo: 'TR-20260616-002', spec: 'M12', threadSpec: 'M12×1.75', pitch: 1.75, threadLen: 30, method: '滚丝', moldNo: 'R-12', speed: 38, force: 35, goGauge: '合格', noGoGauge: '合格', pitchDev: 5, operator: '李强', status: '已完成' },
    { batchNo: 'TR-20260616-003', spec: 'M16', threadSpec: 'M16×2.0', pitch: 2.0, threadLen: 38, method: '搓丝', moldNo: 'R-16', speed: 32, force: 52, goGauge: '合格', noGoGauge: '不合格', pitchDev: 12, operator: '王磊', status: '异常' },
    { batchNo: 'TR-20260616-004', spec: 'M8', threadSpec: 'M8×1.25', pitch: 1.25, threadLen: 22, method: '搓丝', moldNo: 'R-08', speed: 50, force: 22, goGauge: '合格', noGoGauge: '合格', pitchDev: 2, operator: '赵敏', status: '生产中' },
    { batchNo: 'TR-20260616-005', spec: 'M20', threadSpec: 'M20×2.5', pitch: 2.5, threadLen: 46, method: '滚丝', moldNo: 'R-20', speed: 28, force: 68, goGauge: '合格', noGoGauge: '合格', pitchDev: 6, operator: '刘洋', status: '已完成' },
  ],
  threadGauge: [
    { batchNo: 'TR-20260616-001', spec: 'M10', threadSpec: 'M10×1.5', goResult: '通过', noGoResult: '不通过', inspector: '张伟', time: '2026-06-16 09:30', judgment: '合格' },
    { batchNo: 'TR-20260616-002', spec: 'M12', threadSpec: 'M12×1.75', goResult: '通过', noGoResult: '不通过', inspector: '李强', time: '2026-06-16 10:15', judgment: '合格' },
    { batchNo: 'TR-20260616-003', spec: 'M16', threadSpec: 'M16×2.0', goResult: '通过', noGoResult: '通过', inspector: '王磊', time: '2026-06-16 11:00', judgment: '不合格' },
    { batchNo: 'TR-20260616-005', spec: 'M20', threadSpec: 'M20×2.5', goResult: '通过', noGoResult: '不通过', inspector: '赵敏', time: '2026-06-16 14:20', judgment: '合格' },
  ],
  heatTreatment: [
    { batchNo: 'HT-20260616-001', spec: 'M12', quenchTemp: 870, quenchTime: 45, quenchMedium: '油', temperTemp: 420, temperTime: 90, cooling: '空冷', hrcBefore: 22, hrcAfter: 36, coreHrc: 33, surfaceHrc: 37, operator: '张伟', status: '已完成' },
    { batchNo: 'HT-20260616-002', spec: 'M16', quenchTemp: 880, quenchTime: 50, quenchMedium: '油', temperTemp: 450, temperTime: 100, cooling: '空冷', hrcBefore: 21, hrcAfter: 34, coreHrc: 31, surfaceHrc: 35, operator: '李强', status: '已完成' },
    { batchNo: 'HT-20260616-003', spec: 'M20', quenchTemp: 900, quenchTime: 55, quenchMedium: '油', temperTemp: 480, temperTime: 110, cooling: '风冷', hrcBefore: 23, hrcAfter: 33, coreHrc: 30, surfaceHrc: 34, operator: '王磊', status: '处理中' },
    { batchNo: 'HT-20260616-004', spec: 'M10', quenchTemp: 860, quenchTime: 40, quenchMedium: '聚合物', temperTemp: 410, temperTime: 80, cooling: '空冷', hrcBefore: 20, hrcAfter: 38, coreHrc: 35, surfaceHrc: 39, operator: '赵敏', status: '已完成' },
    { batchNo: 'HT-20260616-005', spec: 'M24', quenchTemp: 890, quenchTime: 60, quenchMedium: '油', temperTemp: 520, temperTime: 120, cooling: '空冷', hrcBefore: 24, hrcAfter: 32, coreHrc: 28, surfaceHrc: 33, operator: '刘洋', status: '待检' },
  ],
  metallographic: [
    { batchNo: 'HT-20260616-001', spec: 'M12', structure: '回火索氏体', decarburization: 0.05, coreHrc: 33, surfaceHrc: 37, inspector: '王建国', inspectTime: '2026-06-16 10:30', result: '合格' },
    { batchNo: 'HT-20260616-002', spec: 'M16', structure: '回火索氏体+少量铁素体', decarburization: 0.08, coreHrc: 31, surfaceHrc: 35, inspector: '李明', inspectTime: '2026-06-16 11:15', result: '合格' },
    { batchNo: 'HT-20260616-004', spec: 'M10', structure: '回火索氏体', decarburization: 0.03, coreHrc: 35, surfaceHrc: 39, inspector: '王建国', inspectTime: '2026-06-16 14:00', result: '合格' },
    { batchNo: 'HT-20260616-005', spec: 'M24', structure: '回火索氏体+贝氏体', decarburization: 0.07, coreHrc: 28, surfaceHrc: 33, inspector: '张伟', inspectTime: '2026-06-16 15:45', result: '不合格' },
  ],
  dacromet: [
    { batchNo: 'DK-20260616-001', spec: 'M12', coatingType: '达克罗二代', thickness: 8, saltSpray: 720, weight: 55, liquidNo: 'ZL-2601', dipTime: 30, bakeTemp: 300, bakeTime: 25, adhesion: '合格', appearance: '合格', operator: '张伟', status: '已完成' },
    { batchNo: 'DK-20260616-002', spec: 'M16', coatingType: '达克罗三代', thickness: 10, saltSpray: 1000, weight: 68, liquidNo: 'ZL-2602', dipTime: 35, bakeTemp: 310, bakeTime: 30, adhesion: '合格', appearance: '合格', operator: '李强', status: '已完成' },
    { batchNo: 'DK-20260616-003', spec: 'M10', coatingType: '达克罗二代', thickness: 6, saltSpray: 480, weight: 42, liquidNo: 'ZL-2603', dipTime: 25, bakeTemp: 280, bakeTime: 20, adhesion: '合格', appearance: '合格', operator: '王磊', status: '涂覆中' },
    { batchNo: 'DK-20260616-004', spec: 'M20', coatingType: '达克罗三代', thickness: 12, saltSpray: 960, weight: 78, liquidNo: 'ZL-2604', dipTime: 40, bakeTemp: 320, bakeTime: 35, adhesion: '合格', appearance: '不合格', operator: '赵敏', status: '待检' },
    { batchNo: 'DK-20260616-005', spec: 'M8', coatingType: '达克罗二代', thickness: 5, saltSpray: 500, weight: 36, liquidNo: 'ZL-2605', dipTime: 20, bakeTemp: 290, bakeTime: 22, adhesion: '合格', appearance: '合格', operator: '刘洋', status: '已完成' },
  ],
  coatingThickness: [
    { batchNo: 'DK-20260616-001', spec: 'M12', coatingType: '达克罗二代', thickness: 8, standardThickness: 8, deviation: 0.0, points: 10, equipment: 'X射线测厚仪', inspector: '王建国', inspectTime: '2026-06-16 10:30', result: '合格' },
    { batchNo: 'DK-20260616-002', spec: 'M16', coatingType: '达克罗三代', thickness: 10, standardThickness: 10, deviation: 0.0, points: 12, equipment: 'X射线测厚仪', inspector: '李明', inspectTime: '2026-06-16 11:15', result: '合格' },
    { batchNo: 'DK-20260616-004', spec: 'M20', coatingType: '达克罗三代', thickness: 11, standardThickness: 12, deviation: -8.3, points: 8, equipment: '磁性测厚仪', inspector: '张伟', inspectTime: '2026-06-16 14:00', result: '不合格' },
    { batchNo: 'DK-20260616-005', spec: 'M8', coatingType: '达克罗二代', thickness: 5.2, standardThickness: 5, deviation: 4.0, points: 10, equipment: 'X射线测厚仪', inspector: '王建国', inspectTime: '2026-06-16 15:45', result: '合格' },
  ],
  torqueGauge: [
    { batchNo: 'TG-20260616-001', spec: 'M10', threadSpec: 'M10×1.5', goResult: '合格', nogoResult: '合格', inspector: '王建国', inspectTime: '2026-06-16 08:30', judgment: '合格' },
    { batchNo: 'TG-20260616-002', spec: 'M12', threadSpec: 'M12×1.75', goResult: '合格', nogoResult: '合格', inspector: '李明', inspectTime: '2026-06-16 09:15', judgment: '合格' },
    { batchNo: 'TG-20260616-003', spec: 'M16', threadSpec: 'M16×2.0', goResult: '合格', nogoResult: '不合格', inspector: '张伟', inspectTime: '2026-06-16 10:00', judgment: '不合格' },
    { batchNo: 'TG-20260616-004', spec: 'M20', threadSpec: 'M20×2.5', goResult: '合格', nogoResult: '合格', inspector: '王建国', inspectTime: '2026-06-16 11:20', judgment: '合格' },
    { batchNo: 'TG-20260616-005', spec: 'M8', threadSpec: 'M8×1.25', goResult: '不合格', nogoResult: '合格', inspector: '赵磊', inspectTime: '2026-06-16 13:45', judgment: '不合格' },
  ],
  proofLoad: [
    { batchNo: 'PL-20260616-001', spec: 'M10', threadSpec: 'M10×1.5', proofLoad: 30.1, standardLoad: 28.4, holdTime: 15, permanentDeform: 0.02, inspector: '王建国', inspectTime: '2026-06-16 09:00', result: '合格' },
    { batchNo: 'PL-20260616-002', spec: 'M12', threadSpec: 'M12×1.75', proofLoad: 44.4, standardLoad: 42.0, holdTime: 15, permanentDeform: 0.03, inspector: '李明', inspectTime: '2026-06-16 10:30', result: '合格' },
    { batchNo: 'PL-20260616-003', spec: 'M16', threadSpec: 'M16×2.0', proofLoad: 83.4, standardLoad: 79.6, holdTime: 15, permanentDeform: 0.05, inspector: '张伟', inspectTime: '2026-06-16 11:45', result: '合格' },
    { batchNo: 'PL-20260616-004', spec: 'M20', threadSpec: 'M20×2.5', proofLoad: 133.0, standardLoad: 126.0, holdTime: 15, permanentDeform: 0.08, inspector: '赵磊', inspectTime: '2026-06-16 14:00', result: '不合格' },
  ],
  wedgeLoad: [
    { batchNo: 'WL-20260616-001', spec: 'M10', wedgeLoad: 46.2, wedgeAngle: 6, standardLoad: 40.8, fracturePos: '杆部', inspector: '王建国', inspectTime: '2026-06-16 09:30', result: '合格' },
    { batchNo: 'WL-20260616-002', spec: 'M12', wedgeLoad: 67.8, wedgeAngle: 6, standardLoad: 60.4, fracturePos: '杆部', inspector: '李明', inspectTime: '2026-06-16 10:45', result: '合格' },
    { batchNo: 'WL-20260616-003', spec: 'M16', wedgeLoad: 120.5, wedgeAngle: 10, standardLoad: 114.0, fracturePos: '螺纹', inspector: '张伟', inspectTime: '2026-06-16 12:00', result: '不合格' },
    { batchNo: 'WL-20260616-004', spec: 'M20', wedgeLoad: 193.0, wedgeAngle: 10, standardLoad: 181.0, fracturePos: '杆部', inspector: '赵磊', inspectTime: '2026-06-16 14:30', result: '合格' },
  ],
  torqueCoeff: [
    { batchNo: 'TC-20260616-001', spec: 'M10', torqueValue: 48.5, torqueCoeff: 0.128, frictionCoeff: 0.12, axialForce: 38.0, standardRange: '0.11~0.16', inspector: '王建国', inspectTime: '2026-06-16 09:00', result: '合格' },
    { batchNo: 'TC-20260616-002', spec: 'M12', torqueValue: 84.2, torqueCoeff: 0.135, frictionCoeff: 0.13, axialForce: 54.5, standardRange: '0.11~0.16', inspector: '李明', inspectTime: '2026-06-16 10:30', result: '合格' },
    { batchNo: 'TC-20260616-003', spec: 'M16', torqueValue: 210.0, torqueCoeff: 0.142, frictionCoeff: 0.14, axialForce: 102.0, standardRange: '0.11~0.16', inspector: '张伟', inspectTime: '2026-06-16 11:45', result: '合格' },
    { batchNo: 'TC-20260616-004', spec: 'M20', torqueValue: 410.5, torqueCoeff: 0.175, frictionCoeff: 0.17, axialForce: 156.0, standardRange: '0.11~0.16', inspector: '赵磊', inspectTime: '2026-06-16 14:00', result: '不合格' },
  ],
  packagingCounting: [
    { batchNo: 'JS-20260616-001', spec: 'M10', method: '光电计数', expected: 500, actual: 500, diff: 0, device: '光电计数器A1', operator: '王建国', time: '2026-06-16 08:30', status: '已完成' },
    { batchNo: 'JS-20260616-002', spec: 'M12', method: '称重计数', expected: 1000, actual: 1001, diff: 1, device: '称重台B2', operator: '李明', time: '2026-06-16 09:15', status: '已完成' },
    { batchNo: 'JS-20260616-003', spec: 'M16', method: '视觉计数', expected: 2000, actual: 1999, diff: -1, device: '视觉检测C3', operator: '张伟', time: '2026-06-16 10:00', status: '已完成' },
    { batchNo: 'JS-20260616-004', spec: 'M20', method: '光电计数', expected: 500, actual: 500, diff: 0, device: '光电计数器A2', operator: '赵磊', time: '2026-06-16 11:20', status: '计数中' },
    { batchNo: 'JS-20260616-005', spec: 'M8', method: '称重计数', expected: 1000, actual: 1000, diff: 0, device: '称重台B1', operator: '刘洋', time: '2026-06-16 13:45', status: '已完成' },
  ],
  packagingBagging: [
    { batchNo: 'ZD-20260616-001', spec: 'M10', bagSpec: '中袋500件', qtyPerBag: 500, bagCount: 10, netWeight: 12.50, grossWeight: 12.80, label: 'M10×1.5 等级8.8', sealCheck: '合格', operator: '王建国', time: '2026-06-16 08:30', status: '已完成' },
    { batchNo: 'ZD-20260616-002', spec: 'M12', bagSpec: '大袋1000件', qtyPerBag: 1000, bagCount: 5, netWeight: 24.80, grossWeight: 25.20, label: 'M12×1.75 等级8.8', sealCheck: '合格', operator: '李明', time: '2026-06-16 09:15', status: '已完成' },
    { batchNo: 'ZD-20260616-003', spec: 'M8', bagSpec: '小袋100件', qtyPerBag: 100, bagCount: 20, netWeight: 2.40, grossWeight: 2.55, label: 'M8×1.25 等级8.8', sealCheck: '不合格', operator: '张伟', time: '2026-06-16 10:00', status: '异常' },
    { batchNo: 'ZD-20260616-004', spec: 'M16', bagSpec: '中袋500件', qtyPerBag: 500, bagCount: 8, netWeight: 30.60, grossWeight: 31.10, label: 'M16×2.0 等级10.9', sealCheck: '合格', operator: '赵磊', time: '2026-06-16 11:20', status: '已完成' },
    { batchNo: 'ZD-20260616-005', spec: 'M20', bagSpec: '大袋1000件', qtyPerBag: 1000, bagCount: 3, netWeight: 48.00, grossWeight: 48.60, label: 'M20×2.5 等级10.9', sealCheck: '合格', operator: '刘洋', time: '2026-06-16 13:45', status: '包装中' },
  ],
};

function loadData(): DataStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return defaultData;
}

function saveData(data: DataStore) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

interface DataContextType {
  getData: (key: string) => any[];
  addRecord: (key: string, record: any) => void;
  deleteRecord: (key: string, batchNo: string) => void;
  resetData: () => void;
}

const DataContext = createContext<DataContextType | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  const [store, setStore] = useState<DataStore>(loadData);

  const getData = useCallback((key: string): any[] => {
    return store[key] || [];
  }, [store]);

  const addRecord = useCallback((key: string, record: any) => {
    setStore(prev => {
      const list = prev[key] ? [...prev[key], record] : [record];
      const next = { ...prev, [key]: list };
      saveData(next);
      return next;
    });
  }, []);

  const deleteRecord = useCallback((key: string, batchNo: string) => {
    setStore(prev => {
      const list = (prev[key] || []).filter(r => r.batchNo !== batchNo);
      const next = { ...prev, [key]: list };
      saveData(next);
      return next;
    });
  }, []);

  const resetData = useCallback(() => {
    saveData(defaultData);
    setStore(defaultData);
  }, []);

  return (
    <DataContext.Provider value={{ getData, addRecord, deleteRecord, resetData }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
