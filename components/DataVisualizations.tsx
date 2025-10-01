import React from 'react';
import {
    LineChart, Line, BarChart, Bar, ScatterChart, Scatter,
    XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

interface DataVizProps {
    data: Record<string, any>[];
}

interface DataChartProps extends DataVizProps {
    type: 'line' | 'bar' | 'scatter' | 'pie';
}

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088FE', '#00C49F'];

export const DataTable: React.FC<DataVizProps> = ({ data }) => {
    if (!data || data.length === 0) return null;
    const headers = Object.keys(data[0]);

    return (
        <div className="w-full overflow-x-auto">
            <h4 className="font-serif text-md font-bold text-gray-700 mb-2">Data Table</h4>
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        {headers.map(header => (
                            <th key={header} scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {data.map((row, rowIndex) => (
                        <tr key={rowIndex} className="hover:bg-gray-50">
                            {headers.map(header => (
                                <td key={`${rowIndex}-${header}`} className="px-4 py-2 whitespace-nowrap text-sm text-gray-700">
                                    {typeof row[header] === 'number' ? row[header].toLocaleString() : row[header]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};


export const DataChart: React.FC<DataChartProps> = ({ type, data }) => {
    if (!data || data.length === 0) return null;
    
    const keys = Object.keys(data[0]);
    const xAxisKey = keys[0];
    const yAxisKeys = keys.slice(1);

    const renderChart = () => {
        switch(type) {
            case 'line':
                return (
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey={xAxisKey} tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => typeof value === 'number' ? value.toLocaleString() : value} />
                        <Tooltip />
                        <Legend />
                        {yAxisKeys.map((key, index) => (
                           <Line key={key} type="monotone" dataKey={key} stroke={COLORS[index % COLORS.length]} />
                        ))}
                    </LineChart>
                );
             case 'bar':
                return (
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey={xAxisKey} tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => typeof value === 'number' ? value.toLocaleString() : value} />
                        <Tooltip />
                        <Legend />
                        {yAxisKeys.map((key, index) => (
                            <Bar key={key} dataKey={key} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </BarChart>
                );
            case 'scatter':
                 return (
                    <ScatterChart>
                        <CartesianGrid />
                        <XAxis type="number" dataKey={yAxisKeys[0]} name={yAxisKeys[0]} tick={{ fontSize: 12 }} />
                        <YAxis type="number" dataKey={yAxisKeys[1]} name={yAxisKeys[1]} tick={{ fontSize: 12 }}/>
                        <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                        <Scatter name="Data" data={data} fill={COLORS[0]} />
                    </ScatterChart>
                 )
            default:
                return <p>Unsupported chart type: {type}</p>
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-2">
                <h4 className="font-serif text-md font-bold text-gray-700">Data Visualization</h4>
                <button className="px-3 py-1 text-xs font-semibold rounded-md text-gray-600 bg-gray-200 hover:bg-gray-300 transition-colors">
                    Export
                </button>
            </div>
            <div style={{ width: '100%', height: 300 }}>
                 <ResponsiveContainer>
                    {renderChart()}
                </ResponsiveContainer>
            </div>
        </div>
    )
};
