
import { MapPin, LayoutGrid } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import type { LegendProps } from 'recharts';
import { cn } from '../../lib/utils';

export type ChartType = 'area' | 'tag';

interface ShopPieChartProps {
  chartData: { name: string; value: number }[];
  chartType: ChartType;
  setChartType: (type: ChartType) => void;
  language: string;
}

// Bảng màu biểu đồ
const DARK_BROWN = '#8B4513';
const COLORS = ['#A3B18A', '#C89595', DARK_BROWN, '#D4A373', '#CCD5AE', '#E9EDC9', '#FEFAE0', '#FAEDCD'];

export default function ShopPieChart({
  chartData,
  chartType,
  setChartType,
  language,
}: ShopPieChartProps) {
  return (
    <section className="space-y-6 flex-1 flex flex-col">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-text-main tracking-tight">
          {language === 'vi' ? 'Tỉ lệ quán' : 'Spot ratios'}
        </h2>
        <div className="flex bg-bg-main p-1 rounded-xl shadow-inner gap-1">
          <button
            onClick={() => setChartType('tag')}
            className={cn(
              'p-1.5 rounded-lg transition-all shadow-sm font-bold w-9 flex justify-center hover:scale-105 active:scale-95',
              chartType === 'tag'
                ? 'bg-sage-green text-white shadow-sage-lg'
                : 'text-text-sub hover:text-text-main hover:bg-white',
            )}
            title={language === 'vi' ? 'Theo phân loại' : 'By tag'}
          >
            <LayoutGrid size={16} />
          </button>
          <button
            onClick={() => setChartType('area')}
            className={cn(
              'p-1.5 rounded-lg transition-all shadow-sm font-bold w-9 flex justify-center hover:scale-105 active:scale-95',
              chartType === 'area'
                ? 'bg-dusty-rose text-white shadow-rose-lg'
                : 'text-text-sub hover:text-text-main hover:bg-white',
            )}
            title={language === 'vi' ? 'Theo khu vực' : 'By area'}
          >
            <MapPin size={16} />
          </button>
        </div>
      </div>

      <div className="bg-white p-4 lg:p-5 rounded-[2rem] border border-sage-green/40 shadow-[0_0_20px_rgba(127,151,120,0.15)] flex-1 min-h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {chartData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                borderRadius: '16px',
                border: 'none',
                boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)',
                fontSize: '12px',
                fontWeight: 'bold',
              }}
            />
            <Legend
              verticalAlign="bottom"
              content={(props: LegendProps) => {
                const payload = (props as { payload?: Array<{ color: string; value: string }> }).payload;
                return (
                  <ul className="flex overflow-x-auto whitespace-nowrap scrollbar-hide gap-5 pb-2 w-full mt-4 justify-start sm:justify-center px-4">
                    {payload?.map((entry, index) => (
                      <li key={`item-${index}`} className="flex items-center gap-1.5 shrink-0">
                        <div
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: entry.color }}
                        />
                        <span className="text-[10px] font-bold text-text-sub uppercase tracking-tighter">
                          {entry.value}
                        </span>
                      </li>
                    ))}
                  </ul>
                );
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
