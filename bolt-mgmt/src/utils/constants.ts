import type { NavItem } from '../types';

export const navItems: NavItem[] = [
  { key: 'dashboard', label: '生产总览', icon: '📊', path: '/' },
  { key: 'pickling', label: '盘条酸洗', icon: '🧪', path: '/pickling' },
  { key: 'coldHeading', label: '冷镦成型', icon: '⚙️', path: '/cold-heading' },
  { key: 'threadRolling', label: '搓丝滚丝', icon: '🔩', path: '/thread-rolling' },
  { key: 'heatTreatment', label: '热处理', icon: '🔥', path: '/heat-treatment' },
  { key: 'dacromet', label: '电镀达克罗', icon: '🛡️', path: '/dacromet' },
  { key: 'torqueTest', label: '扭矩检测', icon: '📐', path: '/torque-test' },
  { key: 'packaging', label: '包装计数', icon: '📦', path: '/packaging' },
];

export const statusMap: Record<string, { label: string; color: string }> = {
  pending: { label: '待处理', color: '#94a3b8' },
  processing: { label: '加工中', color: '#3b82f6' },
  completed: { label: '已完成', color: '#22c55e' },
  qualified: { label: '合格', color: '#10b981' },
  unqualified: { label: '不合格', color: '#ef4444' },
};

export const passFailMap: Record<string, { label: string; color: string }> = {
  pass: { label: '合格', color: '#10b981' },
  fail: { label: '不合格', color: '#ef4444' },
};
