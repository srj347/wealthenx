import './SocialProof.css'

const SocialProof = () => {
  const testimonial = {
    quote: "Recovered policy proceeds in weeks, not months—step-by-step and stress-free.",
    author: "Priya Sharma",
    role: "Family representative",
    location: "Mumbai",
    avatar: "PS"
  }

  const stats = [
    { number: "₹50+ Cr", label: "Assets recovered" },
    { number: "2,500+", label: "Families helped" },
    { number: "1,000+", label: "Early access signups" },
    { number: "Q2 2025", label: "App launch target" }
  ]

  return (
    <section className="social-proof section" id="social-proof">
      <div className="container">
        <div className="social-proof__content">
          {/* Main Testimonial */}
          {/* <div className="testimonial">
            <div className="testimonial__quote-icon">
              <svg width="40" height="32" viewBox="0 0 40 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 32V18.6667C0 8.35556 8.35556 0 18.6667 0V5.33333C11.4133 5.33333 5.33333 11.4133 5.33333 18.6667V21.3333H16V32H0ZM24 32V18.6667C24 8.35556 32.3556 0 42.6667 0V5.33333C35.4133 5.33333 29.3333 11.4133 29.3333 18.6667V21.3333H40V32H24Z" fill="currentColor"/>
              </svg>
            </div>
            <blockquote className="testimonial__quote">
              {testimonial.quote}
            </blockquote>
            <div className="testimonial__author">
              <div className="testimonial__avatar">
                {testimonial.avatar}
              </div>
              <div className="testimonial__details">
                <div className="testimonial__name">{testimonial.author}</div>
                <div className="testimonial__role">{testimonial.role}, {testimonial.location}</div>
              </div>
            </div>
          </div> */}

          {/* Statistics */}
          {/* <div className="stats">
            <h3 className="stats__title">Trusted results that speak for themselves</h3>
            <div className="stats__grid">
              {stats.map((stat, index) => (
                <div key={index} className="stat">
                  <div className="stat__number">{stat.number}</div>
                  <div className="stat__label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div> */}
        </div>

        {/* Trust Indicators */}
        <div className="trust-indicators">
          {/* <p className="trust-indicators__text">
            Trusted by families across India • SEBI compliant • Bank-grade security
          </p> */}
          <div className="trust-indicators__badges">
            <div className="trust-badge">
              <span className="trust-badge__icon">🔒</span>
              <span>256-bit SSL</span>
            </div>
            <div className="trust-badge">
              <span className="trust-badge__icon">🏛️</span>
              <span>Bank-grade security</span>
            </div>
            <div className="trust-badge">
              <span className="trust-badge__icon">⚖️</span>
              <span>Legal Network</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SocialProof
