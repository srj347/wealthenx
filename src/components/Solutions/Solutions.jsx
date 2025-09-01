import './Solutions.css'

const Solutions = () => {
  const solutions = [
    {
      id: 1,
      icon: "📊",
      title: "Declare & Track Every Investment",
      description: "List all your investments across platforms in one secure place.",
      outcome: "Your family knows exactly what exists and where to find it.",
      result: "From 0% awareness to 100% visibility"
    },
    {
      id: 2,
      icon: "🤖",
      title: "Automatic details sharing",
      description: "Our intelligent system detects when you pass away and instantly shares all investment details with your family.",
      outcome: "No treasure hunts. Everything delivered seamlessly.",
      result: "From months of searching to instant access"
    },
    {
      id: 3,
      icon: "⚖️",
      title: "Expert-Led Hassle-Free Claims",
      description: "Our legal and financial experts handle everything while your family grieves in peace.",
      outcome: "No legal battles. No paperwork nightmares. Just results.",
      result: "From 2-5 years to 2-8 weeks completion"
    }
  ]

  return (
    <section className="solutions section section--alt" id="features">
      <div className="container">
        <div className="solutions__header">
          <h2 className="solutions__title text-center">
            How to wealthen your future
          </h2>
          <p className="solutions__subtitle text-center">
          Your family gets your wealth, not problems
          </p>
        </div>

        <div className="solutions__grid">
          {solutions.map((solution, index) => (
            <div key={solution.id} className="solution">
              <div className="solution__header">
                <div className="solution__icon">
                  <span>{solution.icon}</span>
                </div>
                <div className="solution__number">
                  {String(index + 1).padStart(2, '0')}
                </div>
              </div>
              
              <div className="solution__content">
                <h3 className="solution__title">{solution.title}</h3>
                <p className="solution__description">{solution.description}</p>
                
                <div className="solution__outcome">
                  <strong>{solution.outcome}</strong>
                </div>

                <div className="solution__result">
                  <span className="result-badge">⚡ {solution.result}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="solutions__cta">
          <div className="solutions__cta-content">
            <h3 className="solutions__cta-title">Ready to wealthen your future?</h3>
            <p className="solutions__cta-text">
              Be among the first to experience our platform when it launches
            </p>
            <a href="#early-access" className="btn btn--primary btn--large">
              Join Waitlist
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Solutions
