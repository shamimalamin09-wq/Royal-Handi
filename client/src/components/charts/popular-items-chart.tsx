import { useEffect, useRef } from 'react';

interface PopularItemsChartProps {
  data?: Array<{ name: string; orders: number }>;
}

export function PopularItemsChart({ data }: PopularItemsChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !data) return;

    // Dynamic import to avoid SSR issues
    import('chart.js/auto').then(({ default: Chart }) => {
      const ctx = canvasRef.current!.getContext('2d');
      if (!ctx) return;

      // Destroy existing chart
      const existingChart = Chart.getChart(ctx);
      if (existingChart) {
        existingChart.destroy();
      }

      new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: data.map(item => item.name),
          datasets: [{
            data: data.map(item => item.orders),
            backgroundColor: [
              'hsl(158, 64%, 52%)',
              'hsl(43, 74%, 66%)',
              'hsl(262, 83%, 58%)',
              'hsl(221, 83%, 53%)',
              'hsl(343, 75%, 59%)'
            ],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom'
            }
          }
        }
      });
    });
  }, [data]);

  return <canvas ref={canvasRef} className="w-full h-[200px]" />;
}
