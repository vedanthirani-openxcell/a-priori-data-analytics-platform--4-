import { SavedChart } from '../types.ts';

const CHARTS_KEY = 'apriori_saved_charts';

export const getSavedCharts = (): SavedChart[] => {
    try {
        const data = localStorage.getItem(CHARTS_KEY);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error("Error reading saved charts from localStorage:", error);
        return [];
    }
};

const saveAllCharts = (charts: SavedChart[]): void => {
    try {
        localStorage.setItem(CHARTS_KEY, JSON.stringify(charts));
    } catch (error) {
        console.error("Error saving charts to localStorage:", error);
    }
};

export type ChartToSave = Omit<SavedChart, 'id' | 'createdAt'>;

export const saveChart = (chartData: ChartToSave): SavedChart => {
    const charts = getSavedCharts();
    const newChart: SavedChart = {
        ...chartData,
        id: `chart-${Date.now()}`,
        createdAt: new Date().toISOString(),
    };
    saveAllCharts([newChart, ...charts]); // Add new chart to the top
    return newChart;
};

export const deleteChart = (id: string): void => {
    let charts = getSavedCharts();
    charts = charts.filter(c => c.id !== id);
    saveAllCharts(charts);
};