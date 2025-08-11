/// <reference lib="webworker" />

function getSrcIp(item: any): string | undefined {
  if (item.src_ip) {
    return item.src_ip;
  }
  if (item.connection_info && item.connection_info.src_ip) {
    return item.connection_info.src_ip;
  }
  if (item.device && item.device.ip_address) {
    return item.device.ip_address;
  }
  if (item.dst_endpoint && item.dst_endpoint.ip_address) {
    return item.dst_endpoint.ip_address;
  }
  if (item.src_endpoint && item.src_endpoint.ip_address) {
    return item.src_endpoint.ip_address;
  }
  if (item.ip_address) {
    return item.ip_address;
  }
  return undefined;
}


addEventListener('message', ({ data }) => {
  const rawData = data;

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

  // Bar Chart (Top Source IPs)
  const ipMap = new Map<string, number>();
  for (const item of rawData) {
    const ip = getSrcIp(item);
    if (ip) {
      ipMap.set(ip, (ipMap.get(ip) || 0) + 1);
    }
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
