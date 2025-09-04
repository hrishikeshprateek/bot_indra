'use client';

import { useEffect, useRef } from 'react';

export default function EnrollmentChart({ data, chartType = 'bar', theme = 'dark' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !data) return;

    const ctx = canvas.getContext('2d');
    const { width, height } = canvas;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Theme-aware colors
    const textColor = theme === 'dark' ? '#FFFFFF' : '#1F2937';
    const secondaryTextColor = theme === 'dark' ? '#D1D5DB' : '#6B7280';
    const gridColor = theme === 'dark' ? '#374151' : '#E5E7EB';
    const backgroundColor = theme === 'dark' ? '#1F2937' : '#FFFFFF';

    // Set canvas background
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, width, height);

    // Chart configuration
    const padding = 60;
    const centerX = width / 2;
    const centerY = height / 2;

    // Draw chart based on type
    switch (chartType) {
      case 'pie':
        drawPieChart(ctx, data, centerX, centerY, Math.min(width, height) / 3, textColor, secondaryTextColor);
        break;
      case 'donut':
        drawDonutChart(ctx, data, centerX, centerY, Math.min(width, height) / 3, textColor, secondaryTextColor);
        break;
      case 'line':
        drawLineChart(ctx, data, width, height, padding, textColor, secondaryTextColor, gridColor);
        break;
      default:
        drawBarChart(ctx, data, width, height, padding, textColor, secondaryTextColor);
    }

    // Chart title
    ctx.fillStyle = textColor;
    ctx.font = 'bold 16px system-ui';
    ctx.textAlign = 'center';
    const titleText = getChartTitle(chartType, data);
    ctx.fillText(titleText, width / 2, 25);

  }, [data, chartType, theme]);

  const getChartTitle = (chartType, data) => {
    const typeLabel = chartType.charAt(0).toUpperCase() + chartType.slice(1);
    if (data && data.length > 0) {
      // Check if it's enrollment data
      if (data.some(item => ['BCA', 'BBA', 'B.Com'].includes(item.program))) {
        return `Student Enrollment (2025) - ${typeLabel} Chart`;
      }
      // Check if it's AC data
      if (data.some(item => item.program && ['Library', 'Computer Lab', 'Auditorium'].includes(item.program))) {
        return `AC Power Consumption - ${typeLabel} Chart`;
      }
      // Check if it's lights data
      if (data.some(item => item.program && ['Lights ON', 'Lights OFF'].includes(item.program))) {
        return `Campus Lighting Status - ${typeLabel} Chart`;
      }
      // Check if it's billing data
      if (data.some(item => item.program && ['Ac Cooling', 'Computers Labs'].includes(item.program))) {
        return `Monthly Electricity Bill - ${typeLabel} Chart`;
      }
    }
    return `Data Visualization - ${typeLabel} Chart`;
  };

  const drawBarChart = (ctx, data, width, height, padding, textColor, secondaryTextColor) => {
    const chartWidth = width - 2 * padding;
    const chartHeight = height - 2 * padding;
    const barWidth = chartWidth / data.length * 0.6;
    const maxValue = Math.max(...data.map(d => d.value));

    data.forEach((item, index) => {
      const barHeight = (item.value / maxValue) * chartHeight;
      const x = padding + (index * chartWidth / data.length) + (chartWidth / data.length - barWidth) / 2;
      const y = height - padding - barHeight;

      // Bar gradient
      const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight);
      gradient.addColorStop(0, item.color);
      gradient.addColorStop(1, item.color + '80');

      ctx.fillStyle = gradient;
      ctx.fillRect(x, y, barWidth, barHeight);

      // Bar border
      ctx.strokeStyle = item.color;
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, barWidth, barHeight);

      // Value labels on bars
      ctx.fillStyle = textColor;
      ctx.font = 'bold 14px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(item.value, x + barWidth / 2, y + 20);

      // Program labels
      ctx.fillStyle = secondaryTextColor;
      ctx.font = '12px system-ui';
      ctx.fillText(item.program, x + barWidth / 2, height - padding + 20);
    });

    // Y-axis labels
    ctx.fillStyle = secondaryTextColor;
    ctx.font = '11px system-ui';
    ctx.textAlign = 'right';
    for (let i = 0; i <= 5; i++) {
      const value = Math.round((maxValue / 5) * i);
      const y = height - padding - (i * chartHeight / 5);
      ctx.fillText(value, padding - 10, y + 4);
    }
  };

  const drawPieChart = (ctx, data, centerX, centerY, radius, textColor, secondaryTextColor) => {
    const total = data.reduce((sum, item) => sum + item.value, 0);
    let currentAngle = -Math.PI / 2; // Start from top

    data.forEach((item, index) => {
      const sliceAngle = (item.value / total) * 2 * Math.PI;

      // Draw slice
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
      ctx.closePath();
      ctx.fillStyle = item.color;
      ctx.fill();
      ctx.strokeStyle = textColor;
      ctx.lineWidth = 3;
      ctx.stroke();

      // Draw labels
      const labelAngle = currentAngle + sliceAngle / 2;
      const labelX = centerX + Math.cos(labelAngle) * (radius * 0.7);
      const labelY = centerY + Math.sin(labelAngle) * (radius * 0.7);

      ctx.fillStyle = textColor;
      ctx.font = 'bold 12px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(item.value, labelX, labelY);

      // Legend
      const legendY = 50 + index * 25;
      ctx.fillStyle = item.color;
      ctx.fillRect(20, legendY, 15, 15);
      ctx.fillStyle = textColor;
      ctx.font = '12px system-ui';
      ctx.textAlign = 'left';
      ctx.fillText(`${item.program}: ${item.value} (${((item.value/total)*100).toFixed(1)}%)`, 45, legendY + 12);

      currentAngle += sliceAngle;
    });
  };

  const drawDonutChart = (ctx, data, centerX, centerY, radius, textColor, secondaryTextColor) => {
    const total = data.reduce((sum, item) => sum + item.value, 0);
    let currentAngle = -Math.PI / 2;
    const innerRadius = radius * 0.5;

    data.forEach((item, index) => {
      const sliceAngle = (item.value / total) * 2 * Math.PI;

      // Draw outer arc
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
      ctx.arc(centerX, centerY, innerRadius, currentAngle + sliceAngle, currentAngle, true);
      ctx.closePath();
      ctx.fillStyle = item.color;
      ctx.fill();
      ctx.strokeStyle = textColor;
      ctx.lineWidth = 3;
      ctx.stroke();

      // Draw labels outside
      const labelAngle = currentAngle + sliceAngle / 2;
      const labelX = centerX + Math.cos(labelAngle) * (radius + 20);
      const labelY = centerY + Math.sin(labelAngle) * (radius + 20);

      ctx.fillStyle = textColor;
      ctx.font = 'bold 11px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(`${item.program}`, labelX, labelY);
      ctx.fillText(`${item.value}`, labelX, labelY + 15);

      currentAngle += sliceAngle;
    });

    // Center text
    ctx.fillStyle = textColor;
    ctx.font = 'bold 16px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('Total', centerX, centerY - 5);
    ctx.fillText(total.toString(), centerX, centerY + 15);
  };

  const drawLineChart = (ctx, data, width, height, padding, textColor, secondaryTextColor, gridColor) => {
    const chartWidth = width - 2 * padding;
    const chartHeight = height - 2 * padding;
    const maxValue = Math.max(...data.map(d => d.value));

    // Draw grid lines
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
      const y = height - padding - (i * chartHeight / 5);
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
    }

    // Draw line
    ctx.strokeStyle = '#3B82F6';
    ctx.lineWidth = 3;
    ctx.beginPath();

    data.forEach((item, index) => {
      const x = padding + (index * chartWidth / (data.length - 1));
      const y = height - padding - (item.value / maxValue) * chartHeight;

      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.stroke();

    // Draw points
    data.forEach((item, index) => {
      const x = padding + (index * chartWidth / (data.length - 1));
      const y = height - padding - (item.value / maxValue) * chartHeight;

      ctx.beginPath();
      ctx.arc(x, y, 6, 0, 2 * Math.PI);
      ctx.fillStyle = item.color;
      ctx.fill();
      ctx.strokeStyle = textColor;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Value labels
      ctx.fillStyle = textColor;
      ctx.font = 'bold 12px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(item.value, x, y - 15);

      // Program labels
      ctx.fillText(item.program, x, height - padding + 20);
    });

    // Y-axis labels
    ctx.fillStyle = secondaryTextColor;
    ctx.font = '11px system-ui';
    ctx.textAlign = 'right';
    for (let i = 0; i <= 5; i++) {
      const value = Math.round((maxValue / 5) * i);
      const y = height - padding - (i * chartHeight / 5);
      ctx.fillText(value, padding - 10, y + 4);
    }
  };

  return (
    <div className="my-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
      <canvas
        ref={canvasRef}
        width={450}
        height={350}
        className="w-full max-w-lg mx-auto"
        style={{ maxHeight: '350px' }}
      />
    </div>
  );
}
