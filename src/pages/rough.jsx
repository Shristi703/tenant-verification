/*import React from 'react'
//import {Link} from 'react-router-dom';
import './HomePage.css';
import './LandlordRegistration';
import './TenantRegistration';
import './LoginForm';
import vbg from '../Bg/vbg.mov';
import logo from '../Bg/logo.jpeg';
import 'bootstrap/dist/css/bootstrap.min.css';


export default function HomePage(){
    return(

<div className='content'>

  <nav class="navbar navbar-expand-lg bg-dark">
  <div class="container-fluid">

<div class="collapse navbar-collapse ms-5" id="navbarNavDropdown">
      <ul class="navbar-nav ">
        <li class="nav-item ">
          <a class="nav-link active text-light " aria-current="page" href="#">Home</a>
        </li>
        <li class="nav-item">
            <a class="nav-link text-light" href="TenantRegistration">About</a>
          {/*<Link to = "/LandlordRegistration.jsx">About Verification</Link>*/
        /*</li>
        <li class="nav-item">
          <a class="nav-link text-light" href="#">Contact Us</a>
        </li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle text-light" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Features
          </a>
          <ul class="dropdown-menu">
            <li><a className="dropdown-item " href="#">Tenant</a></li>
            <li><a className="dropdown-item " href="#">Landlord</a></li>
            <li><a className="dropdown-item " href="#">Visitor</a></li>
          </ul>
        </li>
      </ul>
    </div>


    <form class="d-flex me-3" role="search">
      <input class="form-control me-3" type="search" placeholder="Search" aria-label="Search"/>
      <button class="btn btn-outline-success text-light " type="submit">Login</button>
    </form>
  </div>  
</nav>



{/*Body*/
/*<div className='main'>
  <video src = {vbg} height={850} autoPlay loop muted/>
</div>




      {/*Footer*/
      /*  <div className="footer-container">
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="about.php">About Us</a></li>
              <li><a href="LandlordRegistration">Landlord Details</a></li>
              <li><a href="contactus.php">Contact Us</a></li>
              <li><a href="organisation.php">Verification Process</a></li>
            </ul>
     </div>



          <div className="footer-section">
            <h3>Contact Information</h3>
            <p>Vinay Nagar , Sector-3, Gwalior, B-57</p>
            <p>Phone: +918370083860</p>
            <p><a href="mailto:shristishrivastava703@gmail.com"> shristishrivastava703@gmail.com</a></p>
                   
    <div class="btn-group mt-5" role="group" aria-label="Basic radio toggle button group">
  <input type="radio" class="btn-check" name="btnradio" id="btnradio1" autocomplete="off" checked/>
  <label class="btn btn-outline-primary" for="btnradio1">Tenant Registration</label>

  <input type="radio" class="btn-check" name="btnradio" id="btnradio2" autocomplete="off" checked/>
  <label class="btn btn-outline-primary" for="btnradio2"><a href="Frontend/user-app/src/pages/LoginForm" >Sign up</a></label>

  <input type="radio" class="btn-check" name="btnradio" id="btnradio3" autocomplete="off" checked/>
  <label class="btn btn-outline-primary" for="btnradio3"><a href = "LandlordRegistration">Landlord Registration</a></label>
</div>
</div>

          <div className="footer-section">
            <h2>Follow Us</h2>
            <div class="social-icons"></div>

              <ul><a href="https://www.facebook.com/muskanfoundation.org/" target="_blank">Facebook</a></ul>
              <ul><a href="https://twitter.com/ngo_muskan/status/1759861229470855307" target="_blank">Twitter</a></ul>
              <ul><a href="https://www.instagram.com/queen_703_/" target="_blank">Instagram</a></ul>
              <ul><a href="https://web.telegram.org/k/#2005964163" target="_blank">Telegram</a></ul>
            </div>
          </div>
          <div className="footer-section copyright">
            <p>&copy; 2025 Donation Assistant. All rights reserved.</p>
          </div>
        </div>
      
    );
};
*/












/*
.footer {
  background-color: #f0f0f09a;
  padding: 20px 0;
  font-family: sans-serif;
}

.footer-container {
  max-width: 12000px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  background-color: #222f3d;
  height: 370px;
}

.footer-section {
  margin-bottom: 20px;
  width: 25%;
  min-width: 200px;
  color: aliceblue;
}

.footer-section h3 {
  margin-bottom: 10px;
  padding: 2rem;
  text-align: justify;
  font-size: 1.3rem;
}

.footer-section h2{
  font-size: 1.3rem;
  margin-top: 2rem;
}

.footer-section ul {
  list-style: none;
  padding: 0;
  margin-top: 1rem;
}


.footer-section li {
  margin-bottom: 5px;
  color: aliceblue;
  padding-left: 2rem;
  text-align: justify;
}

.footer-section a {
  text-decoration: none;
  color: #333;
  color: aliceblue;
  text-align: justify;
}

.footer-section a:hover {
  text-decoration: underline;
}


.footer-section copyright{
background-color: #222f3d;
color: #222f3d;
}*/








import React, { useState } from 'react';

// This is the component for the Tenant History, moved into this single file.
const THistory = () => {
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
        <header className="flex flex-col sm:flex-row items-center justify-between p-4 bg-white rounded-2xl shadow-lg border border-gray-100">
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
          <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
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
          <div className="md:col-span-2 lg:col-span-2 bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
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
                <tbody className="bg-white divide-y divide-gray-200">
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
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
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
                <tbody className="bg-white divide-y divide-gray-200">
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
          <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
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

// This is the main application component, which now includes HomePage and THistory
const App = () => {
  const [currentView, setCurrentView] = useState('home');

  const navButtonStyle = {
    background: '#fff',
    color: '#1976d2',
    border: 'none',
    borderRadius: '6px',
    padding: '8px 18px',
    fontWeight: '600',
    cursor: 'pointer',
    minWidth: '110px',
    boxShadow: '0 4px 16px rgba(25,118,210,0.13)',
    transition: 'box-shadow 0.2s',
    whiteSpace: 'nowrap',
    marginLeft: 'auto',
    marginRight: '0',
    display: 'inline-block',
  };

  return (
    <div>
      {/* Navbar */}
      <nav style={{
        display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', padding: '18px 5vw', background: 'linear-gradient(90deg, #1976d2 60%, #64b5f6 100%)', color: '#fff', boxShadow: '0 6px 24px rgba(25, 118, 210, 0.13)', borderRadius:'0 0 18px 18px', position:'sticky', top:0, zIndex:100
      }}>
        <div style={{fontWeight: 'bold', fontSize: '1.5rem'}}>QuickVerify</div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: '18px', fontSize: '1.1rem', alignItems: 'center'}}>
          <a href="#" onClick={() => setCurrentView('home')} style={{color: '#fff', textDecoration: 'none', padding:'8px 18px', borderRadius:'6px', boxShadow:'0 2px 8px rgba(25,118,210,0.13)', background:'rgba(255,255,255,0.08)', fontWeight:'500', transition:'box-shadow 0.2s'}}>Home</a>
          
          <span style={{display:'inline-block', minWidth:'110px'}}>
            <button
              style={{...navButtonStyle, background: '#1976d2', color: '#fff'}}
              onClick={() => setCurrentView('history')}
            >
              History
            </button>
          </span>

          <span style={{display:'inline-block', minWidth:'110px'}}>
            <button
              style={{...navButtonStyle}}
              onClick={() => {
                // This would open the signup modal, which is not implemented in this file.
                // For demonstration, it just logs to console.
                console.log('Open Signup Modal');
              }}
            >
              Signup
            </button>
          </span>

          <span style={{display:'inline-block', minWidth:'110px'}}>
            <button
              style={{...navButtonStyle, background: '#1976d2', color: '#fff'}}
              onClick={() => {
                // This would open the login modal, which is not implemented in this file.
                // For demonstration, it just logs to console.
                console.log('Open Login Modal');
              }}
            >
              Login
            </button>
          </span>
        </div>
      </nav>

      {currentView === 'home' && (
        <>
          {/* Hero Section */}
          <section id="home" style={{padding: '8vw 0 5vw 0', textAlign: 'center', background: '#e3f0ff'}}>
            <h1 style={{fontSize: '2.5rem', color: '#1976d2', marginBottom: '18px'}}>Welcome to QuickVerify</h1>
            <p style={{fontSize: '1.2rem', color: 'blue', maxWidth: '600px', margin: '0 auto'}}>Register, and manage tenants and landlords easily. Secure, fast, and user-friendly platform for all your rental needs.</p>
          </section>

          {/* About Section */}
          <section id="about" style={{padding: '4vw 0', background: '#f9fbe7', textAlign: 'center'}}>
            <h2 style={{color: '#388e3c'}}>About Us</h2>
            <p style={{maxWidth: '600px', margin: '0 auto', color: '#333'}}>QuickVerify is a modern solution for property management, connecting tenants and landlords with ease. Our platform ensures secure registration, easy communication, and a hassle-free rental experience.</p>
          </section>

          {/* Features Section */}
          <section id="features" style={{padding: '4vw 0', background: '#e0f7fa', textAlign: 'center'}}>
            <h2 style={{color: '#1976d2', marginBottom:'32px'}}>Features</h2>
            <div style={{display:'flex', flexWrap:'wrap', justifyContent:'center', gap:'24px'}}>
              {[
                "Easy registration for tenants and landlords",
                "Secure data handling",
                "Modern, responsive design",
                "Fast communication",
                "Dashboard for property management (coming soon)"
              ].map((feature, idx) => (
                <div key={idx} style={{
                  background:'#fff',
                  borderRadius:'14px',
                  boxShadow:'0 8px 32px rgba(25,118,210,0.18)',
                  padding:'32px 26px',
                  minWidth:'220px',
                  maxWidth:'320px',
                  margin:'10px 0',
                  fontSize:'1.13rem',
                  color:'#1976d2',
                  fontWeight:'500',
                  display:'flex',
                  alignItems:'center',
                  gap:'12px',
                  border:'1.5px solid #90caf9',
                  transition:'box-shadow 0.2s',
                  position:'relative',
                }}>
                  <span style={{fontSize:'1.5rem'}}>✔️</span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" style={{padding: '4vw 0', background: '#fffde4', textAlign: 'center'}}>
            <h2 style={{color: '#388e3c'}}>Contact Us</h2>
            <p>
              Email: <a href="mailto:nimishagoyal0326@gmail.com" style={{color:'#1976d2'}}>nimishagoyal0326@gmail.com</a> | 
              Phone: <a href="tel:+918357946628" style={{color:'#388e3c'}}>+91-8357946628</a>
            </p>
            <p>
              Email: <a href="mailto:shristi.shrivastava703@gmail.com" style={{color:'#1976d2'}}>shristi.shrivastava703@gmail.com</a> | 
              Phone: <a href="tel:+918370083860" style={{color:'#388e3c'}}>+91-8370083860</a>
            </p>
          </section>
        </>
      )}

      {currentView === 'history' && <THistory />}

      {/* Footer Links */}
      <footer style={{background:'#1976d2', color:'#fff', padding:'24px 0', textAlign:'center', marginTop:'40px'}}>
        <div style={{marginBottom:'12px'}}>
          <a href="https://www.rentagreement.in/" target="_blank" rel="noopener noreferrer" style={{color:'#fff', marginRight:'18px', textDecoration:'underline'}}>Rent Agreement</a>
          <a href="https://www.magicbricks.com/" target="_blank" rel="noopener noreferrer" style={{color:'#fff', marginRight:'18px', textDecoration:'underline'}}>MagicBricks</a>
          <a href="https://www.nobroker.in/" target="_blank" rel="noopener noreferrer" style={{color:'#fff', textDecoration:'underline'}}>NoBroker</a>
        </div>
        <div>© 2025 QuickVerify. All rights reserved.</div>
      </footer>
    </div>
  );
};

export default App;











/*package.json k h ye backend vale me
start: "node index.js"
//name : backend*/













//Tenant Registration
/*import React, { useState } from 'react';
import './TenantRegistration.css';

export default function TenantRegistration() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    gender: '',
    aadhaarNumber: '',
    password: '',
  });
  const [aadhaarFile, setAadhaarFile] = useState(null);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = e => {
    setAadhaarFile(e.target.files[0]);
  };

  const handleSubmit = e => {
    e.preventDefault();
    // You can send form data and file using FormData for backend
    alert('Form submitted: ' + JSON.stringify(form) + (aadhaarFile ? `\nAadhaar file: ${aadhaarFile.name}` : ''));
    // Add your fetch POST logic here
  };

  return (
    <div className="treg-container">
      <form onSubmit={handleSubmit} className="treg-form">
        <h2 className="treg-title">Tenant Registration</h2>
        <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="First Name" required />
        <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Last Name" required />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" required type="email" />
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" required />
        <select name="gender" value={form.gender} onChange={handleChange} required>
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        <input name="aadhaarNumber" value={form.aadhaarNumber} onChange={handleChange} placeholder="Aadhaar Number" required />
        <input name="password" value={form.password} onChange={handleChange} placeholder="Password" required type="password" />
        <label className="treg-label">
          Aadhaar Card (PDF/JPG/PNG):
          <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileChange} required />
        </label>
        <button type="submit" className="treg-btn">Register</button>
      </form>
    </div>
  );
}
*/