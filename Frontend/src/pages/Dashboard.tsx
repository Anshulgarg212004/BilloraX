
import {
  IndianRupee,
  Users,
  FileText,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';

import RevenueChart from '../components/RevenueChart';
import RecentInvoices from '../components/RecentInvoices';

const stats = [
  {
    title: 'Total Revenue',
    value: '₹2,45,000',
    change: '+12.5%',
    positive: true,
    icon: IndianRupee,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    title: 'Total Customers',
    value: '1,250',
    change: '+8.2%',
    positive: true,
    icon: Users,
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
  {
    title: 'Total Invoices',
    value: '856',
    change: '+5.4%',
    positive: true,
    icon: FileText,
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
  },
  {
    title: 'Outstanding',
    value: '₹35,000',
    change: '-2.4%',
    positive: false,
    icon: TrendingUp,
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
  },
];

function Dashboard() {
  return (
    <div className="space-y-6">

      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Dashboard Overview
        </h1>

        <p className="text-sm text-slate-500 mt-1">
          Welcome back! Here's what's happening with your business.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const ChangeIcon = stat.positive
            ? ArrowUpRight
            : ArrowDownRight;

          return (
            <div
              key={stat.title}
              className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    {stat.title}
                  </p>

                  <h2 className="text-2xl font-bold text-slate-900 mt-2">
                    {stat.value}
                  </h2>
                </div>

                <div className={`${stat.iconBg} p-3 rounded-xl`}>
                  <Icon className={`${stat.iconColor} w-6 h-6`} />
                </div>
              </div>

              <div className="flex items-center gap-1 mt-4">
                <ChangeIcon
                  className={`w-4 h-4 ${
                    stat.positive ? 'text-green-600' : 'text-red-600'
                  }`}
                />

                <span
                  className={`text-sm font-medium ${
                    stat.positive ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {stat.change}
                </span>

                <span className="text-xs text-slate-400">
                  vs last month
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Revenue Analytics */}
      <RevenueChart />

      {/* Recent Invoices */}
      <RecentInvoices />

      {/* Recent Activity */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          Recent Activity
        </h2>

        <div className="mt-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <p className="text-sm text-slate-600">
              New invoice created successfully.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <p className="text-sm text-slate-600">
              New customer added.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-orange-500" />
            <p className="text-sm text-slate-600">
              Payment is pending.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;
