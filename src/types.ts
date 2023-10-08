export interface Metric {
  id: string;
  label: string;
  value: number;
  previousValue: number;
  format: 'number' | 'currency' | 'percent';
}

export interface ChartConfig {
  id: string;
  title: string;
  type: 'line' | 'bar' | 'area';
  dataKey: string;
  color: string;
  data: DataPoint[];
}

export interface DataPoint {
  label: string;
  value: number;
  [key: string]: string | number;
}

export interface DashboardConfig {
  title: string;
  metrics: Metric[];
  charts: ChartConfig[];
}
