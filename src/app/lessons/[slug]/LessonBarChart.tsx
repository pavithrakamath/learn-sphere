'use client'

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, Cell } from 'recharts';

interface ChartData {
    name: string;
    value: number;
}

interface LessonBarChartProps {
    data: ChartData[];
    onBarClick: (name: string) => void;
    selectedValue: string | null;
}

export function LessonBarChart({ data, onBarClick, selectedValue }: LessonBarChartProps) {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart
                data={data}
                margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                }}
            >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip 
                    contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        borderColor: 'hsl(var(--border))'
                    }}
                />
                <Legend />
                <Bar dataKey="value" onClick={(d) => onBarClick(d.name)} cursor="pointer">
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.name === selectedValue ? 'hsl(var(--accent))' : 'hsl(var(--primary))'} />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
}
