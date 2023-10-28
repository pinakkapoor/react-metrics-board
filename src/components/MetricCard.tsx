import { Metric } from '../types';

interface MetricCardProps {
  metric: Metric;
}

export default function MetricCard({ metric }: MetricCardProps) {
  const change = metric.value - metric.previousValue;
  const changePct = ((change / metric.previousValue) * 100).toFixed(1);
  const isPositive = change > 0;

  // for churn, negative change is good
  const isGood = metric.label.toLowerCase().includes('churn') ? !isPositive : isPositive;

  const formatValue = (val: number) => {
    switch (metric.format) {
      case 'currency':
        return `$${val.toLocaleString()}`;
      case 'percent':
        return `${val}%`;
      default:
        return val.toLocaleString();
    }
  };

  return (
    <div style={{
      background: 'white',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    }}>
      <div style={{ fontSize: '13px', color: '#666', marginBottom: '8px' }}>
        {metric.label}
      </div>
      <div style={{ fontSize: '28px', fontWeight: 600 }}>
        {formatValue(metric.value)}
      </div>
      <div style={{
        fontSize: '13px',
        marginTop: '8px',
        color: isGood ? '#16a34a' : '#dc2626',
      }}>
        {isPositive ? '+' : ''}{changePct}% vs prev period
      </div>
    </div>
  );
}
