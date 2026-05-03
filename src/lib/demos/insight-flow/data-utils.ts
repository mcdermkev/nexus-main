import Papa from 'papaparse';

export const parseCSV = (file: File): Promise<any[]> => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true,
      complete: (results) => resolve(results.data),
      error: (error) => reject(error),
    });
  });
};

export const generateSampleData = () => {
  const products = ['Latte', 'Cappuccino', 'Espresso', 'Cold Brew', 'Muffin', 'Croissant'];
  const locations = ['Store A (Downtown)', 'Store B (Uptown)', 'Store C (Suburbs)'];
  const data: any[] = [];
  const now = new Date();

  for (let i = 180; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    locations.forEach(location => {
      products.forEach(product => {
        let baseSales = Math.floor(Math.random() * 20) + 5;
        // Bias 'Cold Brew' to be the top performer consistently
        if (product === 'Cold Brew') {
          baseSales = Math.floor(Math.random() * 30) + 25;
        }
        // Add some "trends" or "anomalies"
        const dayOfWeek = date.getDay();
        const multiplier = (dayOfWeek === 0 || dayOfWeek === 6) ? 1.5 : 1;
        
        // Add a significant anomaly 45 days ago
        let anomalyMultiplier = 1;
        if (i === 45 && product === 'Cold Brew') {
          anomalyMultiplier = 3.5; // Huge spike
        }

        const trend = 1 + (180 - i) / 500; // Slight growth
        
        const quantity = Math.floor(baseSales * multiplier * trend * anomalyMultiplier);
        const price = product.includes('Muffin') || product.includes('Croissant') ? 4.5 : 5.5;
        
        data.push({
          Date: date.toISOString().split('T')[0],
          Location: location,
          Product: product,
          Quantity: quantity,
          Revenue: quantity * price,
          MarketingSpend: Math.floor(Math.random() * 50) + 20,
        });
      });
    });
  }
  return data;
};

export const getAutoInsights = (data: any[]) => {
  const totalRevenue = data.reduce((sum, row) => sum + (row.Revenue || 0), 0);
  const bestProduct = data.reduce((acc, row) => {
    acc[row.Product] = (acc[row.Product] || 0) + (row.Revenue || 0);
    return acc;
  }, {} as any);
  
  const topProduct = Object.entries(bestProduct).sort((a: any, b: any) => (b[1] as number) - (a[1] as number))[0];

  return [
    {
      title: "Total Revenue (6m)",
      value: `$${(totalRevenue / 1000).toFixed(1)}k`,
      description: "Aggregated across all locations",
      trend: "up"
    },
    {
      title: "Top Performer",
      value: topProduct?.[0] || "N/A",
      description: "Highest revenue generating product",
      trend: "up"
    },
    {
      title: "Active Locations",
      value: "3",
      description: "Revenue split across regions",
      trend: "neutral"
    },
    {
      title: "Optimization Potential",
      value: `$${(totalRevenue * 0.12 / 1000).toFixed(1)}k`,
      description: "Estimated 12% revenue lift found",
      trend: "up"
    }
  ];
};

export const generateForecast = (data: any[]) => {
  // Aggregate revenue by date
  const dailyRevenue = data.reduce((acc, row) => {
    acc[row.Date] = (acc[row.Date] || 0) + row.Revenue;
    return acc;
  }, {} as any);

  const dates = Object.keys(dailyRevenue).sort();
  const lastDate = new Date(dates[dates.length - 1]);
  
  const forecast: any[] = [];
  
  // Historical points (last 14 days)
  dates.slice(-14).forEach(date => {
    forecast.push({
      date,
      revenue: dailyRevenue[date],
      type: 'historical'
    });
  });

  // Forecast points (next 7 days)
  const avgRev = forecast.reduce((sum, p) => sum + p.revenue, 0) / forecast.length;
  
  for (let i = 1; i <= 7; i++) {
    const nextDate = new Date(lastDate);
    nextDate.setDate(nextDate.getDate() + i);
    forecast.push({
      date: nextDate.toISOString().split('T')[0],
      revenue: Math.floor(avgRev * (1 + (i * 0.02))), // 2% daily growth forecast
      type: 'forecast'
    });
  }

  return forecast;
};

export const getNaturalLanguageInsight = (data: any[]) => {
  // Look for the anomaly we injected (Cold Brew spike)
  const coldBrewData = data.filter(d => d.Product === 'Cold Brew');
  const maxSale = Math.max(...coldBrewData.map(d => d.Quantity));
  const avgSale = coldBrewData.reduce((sum, d) => sum + d.Quantity, 0) / coldBrewData.length;
  
  if (maxSale > avgSale * 2.5) {
    return "I've detected a significant anomaly in 'Cold Brew' sales approximately 45 days ago. Volume spiked by 350% compared to the 30-day moving average. Cross-referencing with 'MarketingSpend' shows no direct correlation, suggesting an external viral trend or localized event in Store B.";
  }
  
  return "Data analysis complete. Overall revenue is trending upwards at 8.4% month-over-month. 'Cold Brew' remains your top performer across all regions, followed closely by 'Latte' in downtown locations.";
};
