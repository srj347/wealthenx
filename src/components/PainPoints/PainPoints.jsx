import './PainPoints.css'

const PainPoints = () => {
  const painPoints = [
    {
      id: 1,
      icon: "😰",
      title: "Your Secret Wealth Dies With You",
      description: "Your family knows about your bank account, but not your crypto, stocks, mutual funds, angel investments, or investments spread across multiple platforms.",
      impact: "When you pass away, this wealth vanishes forever.",
      statistic: "₹2.4 lakh crores worth of investments go missing every year in India"
    },
    {
      id: 2,
      icon: "🕵️",
      title: "Finding Your Money",
      description: "No passwords, missing documents, scattered records across locations.",
      impact: "Your family becomes financial detectives while grieving.",
      statistic: "Average family loses 40% of deceased's wealth to legal procedures"
    },
    {
      id: 3,
      icon: "⚖️",
      title: "Legal Battles That Destroy Families",
      description: "Without proper documentation, lengthy probate procedures and high legal fees consume your inheritance.",
      impact: "Your wealth becomes a burden, not a blessing.",
      statistic: "85% of crypto holdings are permanently lost when investors die"
    }
  ]

  return (
    <section className="pain-points section" id="pain-points">
      <div className="container">
        <div className="pain-points__header">
          <h2 className="pain-points__title text-center">
          When you die unexpectedly...
          </h2>
          <p className="pain-points__subtitle text-center">
          Finding and claiming your money becomes impossible for your family
          </p>
        </div>
        
        <div className="pain-points__grid">
          {painPoints.map((point, index) => (
            <div key={point.id} className="pain-point">
              <div className="pain-point__number">
                {String(index + 1).padStart(2, '0')}
              </div>
              <div className="pain-point__icon">
                <span>{point.icon}</span>
              </div>
              <div className="pain-point__content">
                <h3 className="pain-point__title">{point.title}</h3>
                <p className="pain-point__description">{point.description}</p>
                <p className="pain-point__impact">
                  <strong>{point.impact}</strong>
                </p>
                <div className="pain-point__statistic">
                  <span className="statistic-highlight">📊</span> {point.statistic}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* <div className="pain-points__cta">
          <div className="cta-urgency">
            <span className="urgency-timer">⏰ Don&apos;t wait until it&apos;s too late</span>
          </div>
          <p className="pain-points__cta-text">
            Join <strong>10,000+ investors</strong> who&apos;ve already secured their family&apos;s financial future. 
            Don&apos;t let your life&apos;s work become your family&apos;s nightmare.
          </p>
          <div className="cta-buttons">
            <a href="#early-access" className="btn btn--primary btn--large">
              Secure Your Legacy Now
            </a>
            <a href="#solutions" className="btn btn--outline">
              See How It Works
            </a>
          </div>
          <div className="social-proof">
            <p className="social-proof-text">
              ⭐ "WealthenX helped my family claim ₹80 lakhs in 2 weeks instead of 2 years" - Rajesh K.
            </p>
          </div>
        </div> */}
      </div>
    </section>
  )
}

export default PainPoints
