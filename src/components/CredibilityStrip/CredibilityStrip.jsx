import './CredibilityStrip.css'

const CredibilityStrip = () => {
  const credibilityItems = [
    {
      id: 1,
      icon: "🔒",
      title: "Bank-Grade Security",
      description: "Backed by compliant data flows and bank-grade security."
    },
    {
      id: 2,
      icon: "📋",
      title: "Regulatory Compliance",
      description: "Built to align with SEBI/IRDA norms and RBI localization expectations."
    },
    {
      id: 3,
      icon: "🤝",
      title: "Legal Expertise",
      description: "Partner network for legal execution across claims and transfers."
    }
  ]

  return (
    <section className="credibility section--alt">
      <div className="container">
        <div className="credibility__content">
          <h2 className="credibility__title text-center">
            Trusted by investors, backed by industry standards
          </h2>
          <div className="credibility__grid">
            {credibilityItems.map((item) => (
              <div key={item.id} className="credibility__item">
                <div className="credibility__icon">
                  <span>{item.icon}</span>
                </div>
                <div className="credibility__text">
                  <h3 className="credibility__item-title">{item.title}</h3>
                  <p className="credibility__item-description">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default CredibilityStrip
