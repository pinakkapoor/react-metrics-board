import { DashboardConfig } from '../types';
import MetricCard from './MetricCard';
import ChartPanel from './ChartPanel';

interface DashboardProps {
  config: DashboardConfig;
}

export default function Dashboard({ config }: DashboardProps) {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 16px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px' }}>
        {config.title}
      </h1>

      {/* metric cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '16px',
        marginBottom: '24px',
      }}>
        {config.metrics.map(metric => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </div>

      {/* charts */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '16px',
      }}>
        {config.charts.map(chart => (
          <ChartPanel key={chart.id} config={chart} />
        ))}
      </div>
    </div>
  );
}
