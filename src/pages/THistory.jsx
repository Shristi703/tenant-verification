import React from 'react';

const App = () => {
  // Mock data for the tenant history
  const tenant = {
    name: "Alex Johnson",
    unit: "Apt 4B",
    leaseStart: "2023-01-15",
    leaseEnd: "2024-01-14",
    phone: "(555) 123-4567",
    email: "alex.j@example.com",
  };

  const paymentHistory = [
    { id: 1, date: "2024-03-01", amount: "$1,500.00", status: "Paid" },
    { id: 2, date: "2024-02-01", amount: "$1,500.00", status: "Paid" },
    { id: 3, date: "2024-01-01", amount: "$1,500.00", status: "Paid" },
    { id: 4, date: "2023-12-01", amount: "$1,500.00", status: "Paid" },
    { id: 5, date: "2023-11-01", amount: "$1,500.00", status: "Late" },
  ];

  const maintenanceRequests = [
    { id: 1, date: "2024-02-10", description: "Leaky faucet in the bathroom.", status: "Completed" },
    { id: 2, date: "2024-01-25", description: "Kitchen light fixture flickering.", status: "In Progress" },
    { id: 3, date: "2023-11-05", description: "Broken window pane in living room.", status: "Completed" },
  ];

  const notes = [
    { id: 1, date: "2024-03-15", content: "Tenant requested new smoke detector batteries. Provided same day." },
    { id: 2, date: "2023-11-10", content: "Followed up on late rent payment. Tenant resolved issue promptly." },
  ];
  
  // Inline SVG icons for a clean look without external dependencies
  const UserIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );

  const DollarSignIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );

  const WrenchIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.02-7.02l-3.77 3.77a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0Z" />
      <path d="m21.2 21.2-1.41-1.41" />
      <path d="M18.65 8.55 16.5 6.4" />
      <path d="M12 8l-5.65 5.65a2 2 0 0 0 0 2.83l1.42 1.42a2 2 0 0 0 2.83 0L16 12" />
      <path d="M8 12l.5.5" />
      <path d="M1.2 12.8a2 2 0 0 0 0 2.83l1.42 1.42a2 2 0 0 0 2.83 0L8 12" />
      <path d="M12 21.2l-1.41-1.41" />
    </svg>
  );
  
  const FileTextIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
      <polyline points="14 2 14 8 20 8"/>
      <path d="M8 12h8"/>
      <path d="M8 16h8"/>
    </svg>
  );

  const getStatusClasses = (status) => {
    switch (status) {
      case 'Paid':
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Late':
      case 'In Progress':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans p-4 sm:p-6 lg:p-8">
      <script src="https://cdn.tailwindcss.com"></script>
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row items-center justify-between p-4 bg-warning rounded-2xl shadow-lg border border-gray-100">
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
            <span className="p-3 bg-indigo-500 text-white rounded-full">
              <UserIcon className="w-6 h-6" />
            </span>
            Tenant History: {tenant.name}
          </h1>
          <div className="mt-4 sm:mt-0 flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 text-gray-600">
            <span>Unit: <span className="font-semibold text-gray-800">{tenant.unit}</span></span>
            <span>Lease: <span className="font-semibold text-gray-800">{tenant.leaseStart} - {tenant.leaseEnd}</span></span>
          </div>
        </header>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Tenant Info Card */}
          <div className="lg:col-span-1 bg-info p-6 rounded-2xl shadow-lg border border-gray-100">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="p-2 bg-indigo-100 text-indigo-600 rounded-full"><UserIcon className="w-5 h-5" /></span>
              Tenant Details
            </h2>
            <ul className="text-gray-600 space-y-2">
              <li><span className="font-semibold text-gray-800">Name:</span> {tenant.name}</li>
              <li><span className="font-semibold text-gray-800">Unit:</span> {tenant.unit}</li>
              <li><span className="font-semibold text-gray-800">Phone:</span> {tenant.phone}</li>
              <li><span className="font-semibold text-gray-800">Email:</span> {tenant.email}</li>
              <li><span className="font-semibold text-gray-800">Lease:</span> {tenant.leaseStart} to {tenant.leaseEnd}</li>
            </ul>
          </div>

          {/* Payments History Card */}
          <div className="md:col-span-2 lg:col-span-2 bg-warning p-6 rounded-2xl shadow-lg border border-gray-100">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="p-2 bg-indigo-100 text-indigo-600 rounded-full"><DollarSignIcon className="w-5 h-5" /></span>
              Payment History
            </h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-warning divide-y divide-gray-200">
                  {paymentHistory.map(payment => (
                    <tr key={payment.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{payment.date}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{payment.amount}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClasses(payment.status)}`}>
                          {payment.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Maintenance Requests Card */}
          <div className="lg:col-span-2 bg-info p-6 rounded-2xl shadow-lg border border-gray-100">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="p-2 bg-indigo-100 text-indigo-600 rounded-full"><WrenchIcon className="w-5 h-5" /></span>
              Maintenance Requests
            </h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-info divide-y divide-gray-200">
                  {maintenanceRequests.map(request => (
                    <tr key={request.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{request.date}</td>
                      <td className="px-6 py-4 whitespace-normal text-sm text-gray-500">{request.description}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClasses(request.status)}`}>
                          {request.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {/* Notes Card */}
          <div className="lg:col-span-1 bg-warning p-6 rounded-2xl shadow-lg border border-gray-100">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="p-2 bg-indigo-100 text-indigo-600 rounded-full"><FileTextIcon className="w-5 h-5" /></span>
              Notes
            </h2>
            <ul className="space-y-4">
              {notes.map(note => (
                <li key={note.id} className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <div className="text-xs text-gray-500 mb-1">{note.date}</div>
                  <p className="text-gray-700 text-sm">{note.content}</p>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;
