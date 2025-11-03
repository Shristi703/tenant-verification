import { useState } from 'react';
import TenantRegistration from '../pages/TenantRegistration';
import LandlordRegistration from '../pages/LandlordRegistration';
import LoginForm from './LoginForm';
import vbg from '../Bg/vbg.mov';
import  THistory from '../pages/THistory';




function HomePage() {
  const [showSignup, setShowSignup] = useState(false);
  const [userType, setUserType] = useState('');
  const [showLogin, setShowLogin] = useState(false); // New state for login
  const [showTHistory, setShowTHistory] = useState(false); // New state for login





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
          <a href="#home" style={{color: '#fff', textDecoration: 'none', padding:'8px 18px', borderRadius:'6px', boxShadow:'0 2px 8px rgba(25,118,210,0.13)', background:'rgba(255,255,255,0.08)', fontWeight:'500', transition:'box-shadow 0.2s'}}>Home</a>
          <a href="#about" style={{color: '#fff', textDecoration: 'none', padding:'8px 18px', borderRadius:'6px', boxShadow:'0 2px 8px rgba(25,118,210,0.13)', background:'rgba(255,255,255,0.08)', fontWeight:'500', transition:'box-shadow 0.2s'}}>About</a>
          <a href="#features" style={{color: '#fff', textDecoration: 'none', padding:'8px 18px', borderRadius:'6px', boxShadow:'0 2px 8px rgba(25,118,210,0.13)', background:'rgba(255,255,255,0.08)', fontWeight:'500', transition:'box-shadow 0.2s'}}>Features</a>
          <a href="#contact" style={{color: '#fff', textDecoration: 'none', padding:'8px 18px', borderRadius:'6px', boxShadow:'0 2px 8px rgba(25,118,210,0.13)', background:'rgba(255,255,255,0.08)', fontWeight:'500', transition:'box-shadow 0.2s'}}>Contact</a>
          <span style={{display:'inline-block', minWidth:'110px'}}>
            <button
              style={navButtonStyle}
              onClick={() => {
                setShowSignup(true);
                setShowLogin(false); // Hide login modal if it was open
              }}
            >
              Signup
            </button>
          </span>












          <span style={{display:'inline-block', minWidth:'110px'}}>
            <button
              style={{...navButtonStyle, background: '#1976d2', color: '#fff'}}
              onClick={() => {
                setShowTHistory(true);
                setShowTHistory(false); // Hide signup modal if it was open
              }}
            >
              history
            </button>
          </span>









          <span style={{display:'inline-block', minWidth:'110px'}}>
            <button
              style={{...navButtonStyle, background: '#1976d2', color: '#fff'}}
              onClick={() => {
                setShowLogin(true);
                setShowSignup(false); // Hide signup modal if it was open
              }}
            >
              Login
            </button>
          </span>
        </div>
      </nav>




{/*Body*/}
<div className='main'>
  <video src={vbg} height={850} autoPlay loop muted className="responsive-video" />
</div>




    {/* Hero Section */}
      <section id="home" style={{padding: '8vw 0 5vw 0', textAlign: 'center', background: '#e3f0ff'}}>
        <h1 style={{fontSize: '2.5rem', color: '#1976d2', marginBottom: '18px'}}>Welcome to QuickVerify</h1>
        <p style={{fontSize: '1.2rem', color: 'blue', maxWidth: '600px', margin: '0 auto'}}>Register, and manage tenants and landlords easily. Secure, fast, and user-friendly platform for all your rental needs.</p>
      </section>





      {/* About Section */}
      <section id="about" style={{padding: '4vw 0', background: '#f9fbe7', textAlign: 'center'}}>
        <h2 style={{color: '#388e3c'}}>About Us</h2>
        <p style={{maxWidth: '600px', margin: '0 auto', color: '#333'}}>   QuickVerify is built for tenant comfort and landlord ease.
Tenants only need to register once — no repeated ID checks.
Landlords don’t have to visit or verify anything in person.
Everything happens online, securely and smoothly.</p>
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
            "Dashboard for property management"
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
          Email: <a href="mailto:nimishagoyal0326@gmail.com" style={{color:'#1976d2'}}>shristi.shrivastava703@gmail.com</a> | 
          Phone: <a href="tel:+918357946628" style={{color:'#388e3c'}}>+91-8370083860</a>
        </p>
      </section>

      {/* Signup Modal */}
      {showSignup && (
        <div style={{
          position: 'fixed',
          top:0, left:0, right:0, bottom:0,
          background:'rgba(0,0,0,0.3)',
          zIndex:1000,
          display:'flex',
          alignItems:'center',
          justifyContent:'center'
        }}>
          <div style={{
            background:'#fff',
            borderRadius:'12px',
            padding:'6vw 4vw',
            minWidth:'280px',
            maxWidth:'95vw',
            boxShadow:'0 4px 24px rgba(25,118,210,0.15)',
            width:'100%',
            maxHeight:'95vh',
            overflowY:'auto'
          }}>
            {!userType && (
              <>
                <h2 style={{textAlign:'center', marginBottom:'24px', color:'#1976d2'}}>Sign Up</h2>
                <div style={{display:'flex', flexDirection:'column', alignItems:'center', gap:'18px', marginBottom:'30px'}}>
                  <button style={{
                    padding:'12px 32px',
                    fontSize:'1.1rem',
                    borderRadius:'8px',
                    background:'#1976d2',
                    color:'#fff',
                    border:'none',
                    cursor:'pointer',
                    width:'100%',
                    maxWidth:'250px',
                    boxShadow:'0 4px 16px rgba(25,118,210,0.13)',
                    transition:'box-shadow 0.2s',
                    marginBottom:'10px'
                  }} onClick={() => setUserType('tenant')}>
                    Tenant
                  </button>
                  <button style={{
                    padding:'12px 32px',
                    fontSize:'1.1rem',
                    borderRadius:'8px',
                    background:'#388e3c',
                    color:'#fff',
                    border:'none',
                    cursor:'pointer',
                    width:'100%',
                    maxWidth:'250px',
                    boxShadow:'0 4px 16px rgba(56,142,60,0.13)',
                    transition:'box-shadow 0.2s'
                  }} onClick={() => setUserType('landlord')}>
                    Landlord
                  </button>
                </div>
              </>
            )}
            {userType === 'tenant' && <TenantRegistration/>}
            {userType === 'landlord' && <LandlordRegistration/>}
            <div style={{textAlign:'center', marginTop:'18px'}}>
              <button style={{
                background:'#bdbdbd',
                color:'#333',
                border:'none',
                borderRadius:'6px',
                padding:'8px 18px',
                fontWeight:'600',
                cursor:'pointer',
                marginRight:'10px',
                boxShadow:'0 2px 8px rgba(189,189,189,0.13)',
                transition:'box-shadow 0.2s'
              }} onClick={() => {setUserType('');}}>Back</button>
              <button style={{
                background:'#bdbdbd',
                color:'#333',
                border:'none',
                borderRadius:'6px',
                padding:'8px 18px',
                fontWeight:'600',
                cursor:'pointer',
                boxShadow:'0 2px 8px rgba(189,189,189,0.13)',
                transition:'box-shadow 0.2s'
              }} onClick={() => {setShowSignup(false); setUserType('');}}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Login Modal */}
      {showLogin && (
        <div style={{
          position: 'fixed',
          top:0, left:0, right:0, bottom:0,
          background:'rgba(0,0,0,0.3)',
          zIndex:1000,
          display:'flex',
          alignItems:'center',
          justifyContent:'center'
        }}>
          <div style={{
            background:'#fff',
            borderRadius:'12px',
            padding:'6vw 4vw',
            minWidth:'280px',
            maxWidth:'95vw',
            boxShadow:'0 4px 24px rgba(25,118,210,0.15)',
            width:'100%',
            maxHeight:'95vh',
            overflowY:'auto'
          }}>
            <LoginForm />
            <div style={{textAlign:'center', marginTop:'18px'}}>
              <button style={{
                background:'#bdbdbd',
                color:'#333',
                border:'none',
                borderRadius:'6px',
                padding:'8px 18px',
                fontWeight:'600',
                cursor:'pointer',
                boxShadow:'0 2px 8px rgba(189,189,189,0.13)',
                transition:'box-shadow 0.2s'
              }} onClick={() => setShowLogin(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Footer Links */}
      <footer style={{background:'#1976d2', color:'#fff', padding:'24px 0', textAlign:'center', marginTop:'40px'}}>
        <div style={{marginBottom:'12px'}}>
          <a href="#" target="_blank" rel="noopener noreferrer" style={{color:'#fff', marginRight:'18px', textDecoration:'underline'}}>Rent Agreement</a>
          <a href="#" target="_blank" rel="noopener noreferrer" style={{color:'#fff', marginRight:'18px', textDecoration:'underline'}}>MagicBricks</a>
          <a href="#" target="_blank" rel="noopener noreferrer" style={{color:'#fff', textDecoration:'underline'}}>NoBroker</a>
        </div>
        <div>© 2025 QuickVerify. All rights reserved.</div>
      </footer>
    </div>
  );
}

export default HomePage;
