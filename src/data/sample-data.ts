import { DashboardConfig } from '../types';

// fake data but realistic shapes
const generateTimeSeries = (base: number, variance: number, points: number) => {
  const data = [];
  let current = base;
  for (let i = 0; i < points; i++) {
    current += (Math.random() - 0.45) * variance; // slight upward bias
    data.push({
      label: `Week ${i + 1}`,
      value: Math.round(current),
    });
  }
  return data;
};

export const sampleDashboard: DashboardConfig = {
  title: 'Product Metrics',
  metrics: [
    { id: 'dau', label: 'Daily Active Users', value: 14523, previousValue: 13890, format: 'number' },
    { id: 'revenue', label: 'Revenue', value: 284500, previousValue: 271200, format: 'currency' },
    { id: 'conversion', label: 'Conversion Rate', value: 3.2, previousValue: 2.9, format: 'percent' },
    { id: 'churn', label: 'Churn Rate', value: 4.1, previousValue: 4.8, format: 'percent' },
  ],
  charts: [
    {
      id: 'dau-trend',
      title: 'DAU Over Time',
      type: 'line',
      dataKey: 'value',
      color: '#2563eb',
      data: generateTimeSeries(14000, 500, 12),
    },
    {
      id: 'revenue-trend',
      title: 'Weekly Revenue',
      type: 'bar',
      dataKey: 'value',
      color: '#16a34a',
      data: generateTimeSeries(260000, 15000, 12),
    },
    {
      id: 'conversion-trend',
      title: 'Conversion Rate',
      type: 'area',
      dataKey: 'value',
      color: '#9333ea',
      data: generateTimeSeries(3.0, 0.3, 12).map(d => ({ ...d, value: +(d.value / 1000 + 2.5).toFixed(1) })),
    },
  ],
};
