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
    const className = item.class_name || item.name || `c_${item.class_uid}`; 
    classMap.set(className, (classMap.get(className) || 0) + 1);
  }

  const sortedClasses = Array.from(classMap.entries()).sort((a, b) => b[1] - a[1]); 
  const TOP_N_CLASSES = 15; // Gösterilecek en fazla sınıf sayısı

  let pieLabels: string[] = [];
  let pieData: number[] = [];
  let othersCount = 0;

  // Sadece TOP_N_CLASSES'tan fazla sınıf varsa 'Diğerleri' oluştur
  if (sortedClasses.length > TOP_N_CLASSES) {
    for (let i = 0; i < TOP_N_CLASSES; i++) {
      pieLabels.push(sortedClasses[i][0]);
      pieData.push(sortedClasses[i][1]);
    }
    for (let i = TOP_N_CLASSES; i < sortedClasses.length; i++) {
      othersCount += sortedClasses[i][1];
    }
    pieLabels.push('Diğerleri');
    pieData.push(othersCount);
  } else {
    // Toplam sınıf sayısı TOP_N_CLASSES'tan az ise, hepsini göster
    pieLabels = sortedClasses.map(item => item[0]);
    pieData = sortedClasses.map(item => item[1]);
  }


  // Heatmap
  const heatmapGrid = Array.from({ length: 7 }, () => Array(24).fill(0));
  for (const item of rawData) {
    const date = new Date(item.time);
    const day = date.getDay(); 
    const hour = date.getHours(); 
    if (day >= 0 && day <= 6 && hour >= 0 && hour <= 23) {
        heatmapGrid[day][hour]++;
    }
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
      return date.toLocaleString('tr-TR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
    }),
    chartData: sortedTime.map(e => e[1]),
    pieLabels: pieLabels,
    pieData: pieData,
    heatmapData: heatmapData,
    barLabels: ipSorted.map(i => i[0]),
    barData: ipSorted.map(i => i[1])
  });
});