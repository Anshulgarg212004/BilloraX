
import { Eye, Download } from 'lucide-react';

const invoices = [
  {
    id: 'INV-1001',
    customer: 'Rahul Sharma',
    date: '18 Dec 2026',
    amount: '₹12,500',
    status: 'Paid',
  },
  {
    id: 'INV-1002',
    customer: 'Priya Verma',
    date: '17 Dec 2026',
    amount: '₹8,000',
    status: 'Pending',
  },
  {
    id: 'INV-1003',
    customer: 'Amit Patel',
    date: '16 Dec 2026',
    amount: '₹15,200',
    status: 'Overdue',
  },
  {
    id: 'INV-1004',
    customer: 'Neha Gupta',
    date: '15 Dec 2026',
    amount: '₹6,500',
    status: 'Paid',
  },
];

function RecentInvoices() {
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">

      <div className="p-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Invoices
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Latest billing transactions
          </p>
        </div>

        <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-sm">
            <tr>
              <th className="px-6 py-4">Invoice</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="hover:bg-slate-50">
                <td className="px-6 py-4 font-medium text-blue-600">
                  {invoice.id}
                </td>

                <td className="px-6 py-4 text-slate-700">
                  {invoice.customer}
                </td>

                <td className="px-6 py-4 text-slate-500">
                  {invoice.date}
                </td>

                <td className="px-6 py-4 font-medium text-slate-800">
                  {invoice.amount}
                </td>

                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    invoice.status === 'Paid'
                      ? 'bg-green-100 text-green-700'
                      : invoice.status === 'Pending'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {invoice.status}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-3 text-slate-500">
                    <button title="View Invoice">
                      <Eye size={18} />
                    </button>
                    <button title="Download Invoice">
                      <Download size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default RecentInvoices;
