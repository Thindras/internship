/// <reference lib="webworker" />

addEventListener('message', ({ data }) => {
  const rawData = data;

  // Line Chart (hourly, properly padded for sorting)
const timeMap = new Map<string, number>();

for (const item of rawData) {
  const date = new Date(item.time);
  const key = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')} ${date.getHours().toString().padStart(2, '0')}:00`;
  timeMap.set(key, (timeMap.get(key) || 0) + 1);
}

const sortedTime = Array.from(timeMap.entries()).sort(([a], [b]) => a.localeCompare(b));

  // Pie Chart
  const classMap = new Map<string, number>();
  for (const item of rawData) {
    const key = item.class_uid;
    classMap.set(key, (classMap.get(key) || 0) + 1);
  }

  // Heatmap
  const heatmapGrid = Array.from({ length: 7 }, () => Array(24).fill(0));
  for (const item of rawData) {
    const date = new Date(item.time);
    heatmapGrid[date.getDay()][date.getHours()]++;
  }

  const heatmapData: number[][] = [];
  for (let d = 0; d < 7; d++) {
    for (let h = 0; h < 24; h++) {
      heatmapData.push([h, d, heatmapGrid[d][h]]);
    }
  }

  // Bar Chart
  const ipMap = new Map<string, number>();
  for (const item of rawData) {
    if (!item.src_ip) continue;
    ipMap.set(item.src_ip, (ipMap.get(item.src_ip) || 0) + 1);
  }
  const ipSorted = Array.from(ipMap.entries()).sort((a, b) => b[1] - a[1]).slice(0, 10);

postMessage({
  chartLabels: sortedTime.map(e => {
    const date = new Date(e[0].replace(' ', 'T'));
    return date.toLocaleString('tr-TR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  }),
  chartData: sortedTime.map(e => e[1]),
  pieLabels: Array.from(classMap.keys()),
  pieData: Array.from(classMap.values()),
  heatmapData,
  barLabels: ipSorted.map(i => i[0]),
  barData: ipSorted.map(i => i[1])
});

});
