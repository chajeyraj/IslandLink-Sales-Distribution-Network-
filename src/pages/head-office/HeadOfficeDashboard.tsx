import React, { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  Package, 
  Truck,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  BrainCircuit
} from 'lucide-react';
import { formatCurrency, cn } from '@/src/utils';
import { Button } from '@/src/components/common/Button';
import { Modal } from '@/src/components/common/Modal';
import { analyzeSalesData } from '@/src/services/gemini';

const data = [
  { name: 'Jan', sales: 4000, revenue: 2400 },
  { name: 'Feb', sales: 3000, revenue: 1398 },
  { name: 'Mar', sales: 2000, revenue: 9800 },
  { name: 'Apr', sales: 2780, revenue: 3908 },
  { name: 'May', sales: 1890, revenue: 4800 },
  { name: 'Jun', sales: 2390, revenue: 3800 },
];

const regionData = [
  { name: 'Western', value: 400 },
  { name: 'Central', value: 300 },
  { name: 'Southern', value: 300 },
  { name: 'Northern', value: 200 },
];

const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b'];

export const HeadOfficeDashboard = () => {
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const [aiInsights, setAiInsights] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAIAnalysis = async () => {
    setIsAIModalOpen(true);
    setIsAnalyzing(true);
    try {
      const insights = await analyzeSalesData(data);
      setAiInsights(insights || "Unable to generate insights at this time.");
    } catch (error) {
      setAiInsights("Error connecting to Gemini AI. Please check your API key.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Business Analytics</h1>
          <p className="text-zinc-500">Real-time performance metrics across the island.</p>
        </div>
        <Button className="bg-zinc-900 hover:bg-zinc-800" onClick={handleAIAnalysis}>
          <Sparkles className="mr-2 h-4 w-4" /> AI Insights
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { name: 'Total Revenue', value: formatCurrency(1250000), trend: '+12.5%', up: true, icon: TrendingUp },
          { name: 'Active Retailers', value: '1,240', trend: '+4.3%', up: true, icon: Users },
          { name: 'Inventory Value', value: formatCurrency(850000), trend: '-2.1%', up: false, icon: Package },
          { name: 'Deliveries Today', value: '156', trend: '+18%', up: true, icon: Truck },
        ].map((stat) => (
          <div key={stat.name} className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-zinc-50 rounded-lg">
                <stat.icon className="h-5 w-5 text-zinc-600" />
              </div>
              <span className={cn(
                "text-xs font-bold flex items-center",
                stat.up ? "text-emerald-600" : "text-red-600"
              )}>
                {stat.up ? <ArrowUpRight className="h-3 w-3 mr-1" /> : <ArrowDownRight className="h-3 w-3 mr-1" />}
                {stat.trend}
              </span>
            </div>
            <p className="text-sm text-zinc-500">{stat.name}</p>
            <p className="text-2xl font-bold text-zinc-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm">
          <h3 className="font-bold text-zinc-900 mb-6">Revenue Growth</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#71717a', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#71717a', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} dot={{r: 4, fill: '#10b981'}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm">
          <h3 className="font-bold text-zinc-900 mb-6">Sales by Region</h3>
          <div className="h-80 flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={regionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {regionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-4 pr-8">
              {regionData.map((entry, index) => (
                <div key={entry.name} className="flex items-center space-x-2">
                  <div className="h-3 w-3 rounded-full" style={{backgroundColor: COLORS[index]}} />
                  <span className="text-sm text-zinc-600">{entry.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights Modal */}
      <Modal 
        isOpen={isAIModalOpen} 
        onClose={() => setIsAIModalOpen(false)} 
        title="Gemini AI Business Insights"
      >
        <div className="space-y-6">
          {isAnalyzing ? (
            <div className="py-12 flex flex-col items-center justify-center space-y-4">
              <div className="relative">
                <div className="h-16 w-16 rounded-full border-4 border-emerald-100 border-t-emerald-600 animate-spin" />
                <BrainCircuit className="absolute inset-0 m-auto h-8 w-8 text-emerald-600 animate-pulse" />
              </div>
              <p className="text-zinc-500 font-medium animate-pulse">Analyzing sales trends and regional data...</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                <div className="flex items-start space-x-3">
                  <Sparkles className="h-5 w-5 text-emerald-600 mt-1 shrink-0" />
                  <div className="text-sm text-emerald-900 leading-relaxed whitespace-pre-wrap">
                    {aiInsights}
                  </div>
                </div>
              </div>
              <div className="flex justify-end">
                <Button variant="outline" onClick={() => setIsAIModalOpen(false)}>Close</Button>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
};

