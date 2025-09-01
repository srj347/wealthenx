import './Pricing.css'

const Pricing = () => {
  return (
    <section className="pricing section section--alt" id="pricing">
      <div className="container">
        <div className="pricing__header">
          <h2 className="pricing__title text-center">
            Simple, transparent pricing
          </h2>
          <p className="pricing__subtitle text-center">
            We believe wealth recovery should be accessible to every family. 
            No hidden fees, no surprises.
          </p>
        </div>
        
        <div className="pricing__content">
          <div className="pricing__card pricing__card--featured">
            <div className="pricing__badge">Coming Soon</div>
            <h3 className="pricing__plan-name">WealthenX Mobile</h3>
            <div className="pricing__price">
              <span className="price__currency">₹</span>
              <span className="price__amount">0</span>
              <span className="price__period">/month</span>
            </div>
            <p className="pricing__description">
              Free during beta period. Pricing will be announced before public launch.
            </p>
            
            <ul className="pricing__features">
              <li className="pricing__feature">
                <span className="feature__icon">✓</span>
                Asset organization & tracking
              </li>
              <li className="pricing__feature">
                <span className="feature__icon">✓</span>
                Family notification system
              </li>
              <li className="pricing__feature">
                <span className="feature__icon">✓</span>
                Basic legal assistance
              </li>
              <li className="pricing__feature">
                <span className="feature__icon">✓</span>
                Mobile app access
              </li>
              <li className="pricing__feature">
                <span className="feature__icon">✓</span>
                24/7 customer support
              </li>
            </ul>
            
            <a href="#early-access" className="btn btn--primary btn--large pricing__cta">
              Join Waitlist
            </a>
          </div>
        </div>
        
        <div className="pricing__commitment">
          <div className="commitment__card">
            <h3>Our Commitment</h3>
            <p>
              We&apos;re committed to keeping our core wealth recovery features affordable 
              for every Indian family. Detailed pricing will be shared with our waitlist 
              members before the public launch.
            </p>
            <div className="commitment__features">
              <div className="commitment__feature">
                <span className="commitment__icon">🔒</span>
                <span>No hidden charges</span>
              </div>
              <div className="commitment__feature">
                <span className="commitment__icon">💰</span>
                <span>Transparent pricing</span>
              </div>
              <div className="commitment__feature">
                <span className="commitment__icon">🏛️</span>
                <span>SEBI compliant fees</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Pricing



