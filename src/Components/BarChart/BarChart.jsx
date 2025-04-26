import React from "react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";

const ConsultationFeeChart = ({ bookingData }) => {
  
  const processChartData = (bookings) => {
    if (!bookings || bookings.length === 0) return [];
    
    
    const extractFee = (feeString) => {
      if (!feeString) return 0;
      
      const numericValue = feeString.replace(/[^0-9.]/g, '');
      return parseFloat(numericValue) || 0;
    };
    
    
    const doctors = bookings.map(booking => ({
      name: booking.name || "Unknown Doctor",
      fee: extractFee(booking.consultationFee)
    }));
    
    return doctors;
  };

  const chartData = processChartData(bookingData);
  
  
  if (!chartData || chartData.length === 0) return null;
  
  const generateDistributionData = () => {
    const result = [];
    
    chartData.forEach(doctor => {
      const doctorName = doctor.name;
      const maxFee = doctor.fee;
    
      
      for (let i = 0; i < 31; i++) {
        const x = doctorName + "_" + i;
        const xDiff = i - 15;
        const y = maxFee * Math.exp(-(xDiff * xDiff) / 50);
        
        result.push({
          x,
          [doctorName]: y,
          name: doctorName,
          position: i
        });
      }
    });
    
    
    return result.sort((a, b) => {
      if (a.name !== b.name) {
        return chartData.findIndex(d => d.name === a.name) - 
               chartData.findIndex(d => d.name === b.name);
      }
      return a.position - b.position;
    });
  };
  
  const bellCurveData = generateDistributionData();

  
  const colors = [
    "#0e7aed",
    "#f9ae1c",
    "#0e7aed",
    "#03cea4",
    "#f9ae1c",
    "#ff7b54" 
  ];

  return (
    <div className="mt-20 mb-10 bg-white p-6 mx-20 rounded-lg shadow">
      <div className="text-center mb-8">
        <h2 className="font-bold text-3xl">Doctor Consultation Fees</h2>
        <p className="text-base mt-2">
          Compare consultation fees across different doctors
        </p>
      </div>
      
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={bellCurveData}
            margin={{ top: 20, right: 30, left: 20, bottom: 40 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="x"
              tick={false}
              tickLine={false}
              axisLine={false}
              height={60}
            />
            <XAxis 
              dataKey="name"
              xAxisId="doctorNames"
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#333', fontSize: 12 }}
              interval={(chartData.length * 31) / chartData.length - 1}
              tickFormatter={(value) => {
                
                return value.split('_')[0];
              }}
              height={60}
              tickMargin={15}
            />
            <YAxis 
              domain={[0, 'dataMax']}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#888', fontSize: 12 }}
              tickCount={7}
            />
            <Tooltip 
              formatter={(value, name) => [value ? `₹${Math.round(value)}` : '₹0', name]}
              labelFormatter={(label) => {
                
                const doctorName = label.split('_')[0];
                return doctorName;
              }}
              labelStyle={{ color: '#333', fontWeight: 'bold' }}
              contentStyle={{ 
                backgroundColor: 'white', 
                borderRadius: '5px', 
                border: 'none', 
                boxShadow: '0 0 10px rgba(0,0,0,0.1)' 
              }}
            />
            
            {chartData.map((entry, index) => (
              <Area
                key={entry.name}
                type="monotone"
                dataKey={entry.name}
                stroke="none"
                fill={colors[index % colors.length]}
                fillOpacity={1}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ConsultationFeeChart;