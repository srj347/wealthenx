import './Hero.css'
import wealthProtectionImage from '../../assets/images/wealth-protection.png'

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero__content">
          <div className="hero__text">
            <h1 className="hero__headline">
              Your ₹1 crore portfolio could vanish when you die
            </h1>
            <p className="hero__subhead">
            Secure your wealth before your family pays the price.
            </p>
            {/* <div className="hero__urgency">
              <span className="urgency-indicator">⚠️ Every day you delay increases their risk</span>
            </div> */}
            <div className="hero__actions">
              <a href="#early-access" className="btn btn--primary btn--large hero__cta">
                Wealthen Your Future
              </a>
              <a href="#pain-points" className="btn btn--outline btn--large">
                See What's at Risk
              </a>
            </div>
          </div>
          <div className="hero__visual">
            <div className="hero__image-placeholder">
              <div className="hero__main-image">
                <img 
                  src={wealthProtectionImage} 
                  alt="Hand protecting wealth with umbrella - secure your family's financial future"
                  className="hero__image"
                />
              </div>
              {/* <div className="hero__features">
                <div className="feature-badge feature-badge--1">
                  <span>🔒 Legacy Protection</span>
                </div>
                <div className="feature-badge feature-badge--2">
                  <span>📊 Wealth Visibility</span>
                </div>
                <div className="feature-badge feature-badge--3">
                  <span>⚡ Instant Access</span>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
