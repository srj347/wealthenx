import { useState } from 'react'
import './EarlyAccess.css'

const EarlyAccess = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    investmentType: ''
  })

  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const investmentTypes = [
    'Stocks & Mutual Funds',
    'Fixed Deposits & Bonds',
    'Insurance Policies',
    'Real Estate',
    'Gold & Commodities',
    'Crypto & Digital Assets',
    'Others'
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError('')

    try {
      const formId = 'mvgbqlyr'
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          investmentType: formData.investmentType,
          timestamp: new Date().toISOString(),
          source: 'WealthenX Waitlist'
        }),
      })

      if (response.ok) {
        console.log('Early access registration successful:', formData)
        setIsSubmitted(true)
      } else {
        throw new Error('Form submission failed')
      }
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitError('Something went wrong. Please try again or contact us directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <section className="early-access section success-section" id="early-access">
        <div className="container">
          <div className="early-access__success">
            <div className="success-animation">
              <div className="success-icon-simple">
                🎉
              </div>
            </div>
            
            <div className="success-content">
              <h2 className="success-title">
                Welcome to the WealthenX family!
              </h2>
              <p className="success-subtitle">
                You&apos;re now part of an exclusive group of forward-thinking investors
              </p>
              <p className="success-description">
                Thank you for taking the first step to secure your family&apos;s financial future. 
                We&apos;ll keep you updated every step of the way.
              </p>

              {/* <div className="success-stats">
                <div className="stat-item">
                  <div className="stat-number">10,000+</div>
                  <div className="stat-label">Early users</div>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                  <div className="stat-number">₹2.4L Cr</div>
                  <div className="stat-label">Wealth protected</div>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                  <div className="stat-number">Q2 2025</div>
                  <div className="stat-label">Launch ready</div>
                </div>
              </div> */}
            </div>

            {/* <div className="success-next-steps">
              <h3>Your journey starts now</h3>
              <div className="timeline-steps">
                <div className="timeline-step">
                  <div className="step-icon">📧</div>
                  <div className="step-content">
                    <h4>Confirmation Email</h4>
                    <p>Check your inbox within 24 hours</p>
                  </div>
                  <div className="step-time">Next 24h</div>
                </div>
                <div className="timeline-step">
                  <div className="step-icon">🔔</div>
                  <div className="step-content">
                    <h4>Development Updates</h4>
                    <p>Stay informed about our progress</p>
                  </div>
                  <div className="step-time">Weekly</div>
                </div>
                <div className="timeline-step">
                  <div className="step-icon">📱</div>
                  <div className="step-content">
                    <h4>Beta App Access</h4>
                    <p>First to test our mobile application</p>
                  </div>
                  <div className="step-time">Q1 2025</div>
                </div>
                <div className="timeline-step">
                  <div className="step-icon">🎯</div>
                  <div className="step-content">
                    <h4>Full Launch</h4>
                    <p>Complete platform with all features</p>
                  </div>
                  <div className="step-time">Q2 2025</div>
                </div>
              </div>
            </div> */}

            {/* <div className="success-actions">
              <div className="action-primary">
                <h4>Spread the word</h4>
                <p>Help other families secure their wealth too</p>
                <div className="share-buttons">
                  <button className="share-btn share-twitter" onClick={() => window.open('https://twitter.com/intent/tweet?text=Just joined @WealthenX waitlist to secure my family\'s financial future! 🚀&url=' + window.location.origin, '_blank')}>
                    <span>🐦</span> Twitter
                  </button>
                  <button className="share-btn share-linkedin" onClick={() => window.open('https://linkedin.com/sharing/share-offsite/?url=' + window.location.origin, '_blank')}>
                    <span>💼</span> LinkedIn
                  </button>
                  <button className="share-btn share-copy" onClick={() => {navigator.clipboard.writeText(window.location.origin); alert('Link copied!')}}>
                    <span>📋</span> Copy Link
                  </button>
                </div>
              </div>
              
              <div className="action-secondary">
                <h4>Questions?</h4>
                <p>We&apos;re here to help</p>
                <a href="mailto:support@wealthenx.com" className="contact-link">
                  <span>📩</span> Contact Support
                </a>
              </div>
            </div> */}

            {/* <div className="success-footer">
              <div className="footer-message">
                <span className="sparkle">✨</span>
                <span>You&apos;re on the right path to financial security</span>
                <span className="sparkle">✨</span>
              </div>
            </div> */}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="early-access section section--alt" id="early-access">
      <div className="container">
        <div className="early-access__content">
          <div className="early-access__info">
            <h2 className="early-access__title">
              Be first to wealthen your future
            </h2>
            <p className="early-access__description">
              Join our waitlist to be 
              among the first to secure your family&apos;s financial future on the go.
            </p>
            
            {/* <div className="early-access__benefits">
              <h3>Waitlist benefits</h3>
              <ul className="benefits-list">
                {appFeatures.map((feature, index) => (
                  <li key={index} className="benefit-item">
                    <span className="benefit-icon">🎯</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="early-access__timeline">
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h4>Q1 2025</h4>
                  <p>Beta testing begins</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h4>Q2 2025</h4>
                  <p>Public app launch</p>
                </div>
              </div>
            </div> */}
          </div>

          <div className="early-access__form-container">
            <form onSubmit={handleSubmit} className="early-access__form" name="waitlist" method="post" netlify-honeypot="bot-field" data-netlify="true" style={{display: 'none'}}>
              <input type="hidden" name="form-name" value="waitlist" />
              <input type="hidden" name="bot-field" />
              <input type="text" name="name" />
              <input type="email" name="email" />
              <input type="tel" name="phone" />
              <select name="investmentType">
                <option value="">Select your main investment type</option>
                {investmentTypes.map((type, index) => (
                  <option key={index} value={type}>{type}</option>
                ))}
              </select>
            </form>

            <form onSubmit={handleSubmit} className="early-access__form">
              <h3>Join Waitlist</h3>
              
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="your.email@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  placeholder="+91 98765 43210"
                />
              </div>

              <div className="form-group">
                <label htmlFor="investmentType">Primary Investment Type *</label>
                <select
                  id="investmentType"
                  name="investmentType"
                  value={formData.investmentType}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select your main investment type</option>
                  {investmentTypes.map((type, index) => (
                    <option key={index} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              {submitError && (
                <div className="form-error">
                  <span className="error-icon">⚠️</span>
                  {submitError}
                </div>
              )}

              <button 
                type="submit" 
                className="btn btn--primary btn--large form-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Joining...' : 'Join Waitlist'}
              </button>

              <p className="form-disclaimer">
                By joining, you agree to receive updates about our mobile app development. 
                We respect your privacy and won&apos;t spam you.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EarlyAccess
