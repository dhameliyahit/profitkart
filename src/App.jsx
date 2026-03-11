import PWABadge from './PWABadge.jsx'
import './App.css'

const App = () => {
  return (
    <>
      <ComingSoon />
      <PWABadge />
    </>
  )
}


function ComingSoon() {
  return (
    <div className="coming-container">
      <div className="brand-header">
        <img src="/assets/pk-title-logo.svg" alt="ProfitKart Logo" className="brand-logo" />
      </div>
      
      <div className="coming-card glow">
        <div className="card-content">
          <div className="badge">Coming Soon</div>
          
          <h1 className="title">
            <span className="gradient-text">ProfitKart</span>
            <br /> Analytics & Tools
          </h1>
          
          <p className="description">
            We're building the ultimate Flipkart seller toolkit. Track profits, analyze losses, 
            and optimize your business like a pro. Get ready to elevate your eCommerce game.
          </p>
          
          <div className="notify-section">
             <div className="progress-bar-container">
                 <div className="progress-bar"></div>
             </div>
             <p className="status-text">We are launching soon...</p>
          </div>
        </div>
      </div>

      <div className="background-effects">
         <div className="blob blob-1"></div>
         <div className="blob blob-2"></div>
      </div>
    </div>
  );
}
export default App