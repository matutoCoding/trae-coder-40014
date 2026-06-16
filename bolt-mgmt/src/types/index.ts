export interface BatchRecord {
  id: string;
  batchNo: string;
  specification: string;
  material: string;
  quantity: number;
  operator: string;
  startTime: string;
  endTime: string;
  status: 'pending' | 'processing' | 'completed' | 'qualified' | 'unqualified';
  remark: string;
}

export interface PicklingRecord extends BatchRecord {
  steelGrade: string;
  wireDiameter: number;
  annealingTemp: number;
  annealingTime: number;
  coolingMethod: string;
  hardnessBefore: number;
  hardnessAfter: number;
  spheroidizationGrade: string;
  acidType: string;
  acidConcentration: number;
  picklingTime: number;
}

export interface ColdHeadingRecord extends BatchRecord {
  blankDiameter: number;
  blankLength: number;
  headDiameter: number;
  headHeight: number;
  headStyle: string;
  dieNo: string;
  stationCount: number;
  formingForce: number;
  crackCheck: 'pass' | 'fail';
  dimensionDeviation: number;
}

export interface ThreadRollingRecord extends BatchRecord {
  threadSpec: string;
  pitch: number;
  threadLength: number;
  rollingMethod: string;
  dieNo: string;
  rollingSpeed: number;
  rollingForce: number;
  goGaugeResult: 'pass' | 'fail';
  noGoGaugeResult: 'pass' | 'fail';
  pitchDeviation: number;
}

export interface HeatTreatmentRecord extends BatchRecord {
  quenchTemp: number;
  quenchTime: number;
  quenchMedium: string;
  temperTemp: number;
  temperTime: number;
  coolingMethod: string;
  hardnessBefore: number;
  hardnessAfter: number;
  coreHardness: number;
  surfaceHardness: number;
  microstructure: string;
  depthOfDecarburization: number;
}

export interface DacrometRecord extends BatchRecord {
  coatingType: string;
  coatingThickness: number;
  saltSprayHours: number;
  coatingWeight: number;
  bathNo: string;
  dippingTime: number;
  bakingTemp: number;
  bakingTime: number;
  adhesionTest: 'pass' | 'fail';
  appearanceInspection: 'pass' | 'fail';
}

export interface TorqueTestRecord extends BatchRecord {
  testType: string;
  threadGoGauge: 'pass' | 'fail';
  threadNoGoGauge: 'pass' | 'fail';
  proofLoad: number;
  proofLoadResult: 'pass' | 'fail';
  wedgeLoad: number;
  wedgeLoadAngle: number;
  wedgeLoadResult: 'pass' | 'fail';
  torqueValue: number;
  torqueCoefficient: number;
  frictionCoefficient: number;
  torqueTestResult: 'pass' | 'fail';
}

export interface PackagingRecord extends BatchRecord {
  countMethod: string;
  actualCount: number;
  packCount: number;
  bagSpecification: string;
  bagsPerBox: number;
  netWeight: number;
  grossWeight: number;
  labelInfo: string;
  sealCheck: 'pass' | 'fail';
}

export type ModuleKey = 'dashboard' | 'pickling' | 'coldHeading' | 'threadRolling' | 'heatTreatment' | 'dacromet' | 'torqueTest' | 'packaging';

export interface NavItem {
  key: ModuleKey;
  label: string;
  icon: string;
  path: string;
}
