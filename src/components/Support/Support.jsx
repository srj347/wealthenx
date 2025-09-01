import './Support.css'

const Support = () => {
  const supportChannels = [
    {
      icon: "📧",
      title: "Email Support",
      description: "Get detailed help via email",
      contact: "support@wealthenx.com",
      availability: "Response within 24 hours"
    },
    {
      icon: "💬",
      title: "Live Chat",
      description: "Quick answers to your questions",
      contact: "Available on our app",
      availability: "Coming with mobile app"
    },
    {
      icon: "📞",
      title: "Phone Support",
      description: "Speak directly with our team",
      contact: "+91 98765 43210",
      availability: "Mon-Fri, 9 AM - 6 PM"
    }
  ]

  const faqs = [
    {
      question: "When will the mobile app be available?",
      answer: "We're targeting a Q2 2025 launch. Beta testing will begin in Q1 2025 for waitlist members."
    },
    {
      question: "Is WealthenX free to use?",
      answer: "Yes, during the beta period. We'll share transparent pricing details before the public launch."
    },
    {
      question: "How secure is my financial data?",
      answer: "We use bank-grade security with 256-bit encryption and comply with SEBI/RBI data localization requirements."
    },
    {
      question: "Can I use WealthenX for all types of investments?",
      answer: "Yes, our platform supports stocks, mutual funds, insurance, fixed deposits, real estate, and digital assets."
    }
  ]

  return (
    <section className="support section" id="support">
      <div className="container">
        <div className="support__header">
          <h2 className="support__title text-center">
            We&apos;re here to help
          </h2>
          <p className="support__subtitle text-center">
            Get support when you need it most. Our team is committed to helping 
            you secure your family&apos;s financial future.
          </p>
        </div>

        <div className="support__channels">
          <h3 className="channels__title">Get in touch</h3>
          <div className="channels__grid">
            {supportChannels.map((channel, index) => (
              <div key={index} className="channel">
                <div className="channel__icon">
                  <span>{channel.icon}</span>
                </div>
                <div className="channel__content">
                  <h4 className="channel__title">{channel.title}</h4>
                  <p className="channel__description">{channel.description}</p>
                  <div className="channel__contact">{channel.contact}</div>
                  <div className="channel__availability">{channel.availability}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="support__faq">
          <h3 className="faq__title">Frequently asked questions</h3>
          <div className="faq__grid">
            {faqs.map((faq, index) => (
              <div key={index} className="faq__item">
                <h4 className="faq__question">{faq.question}</h4>
                <p className="faq__answer">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="support__cta">
          <div className="support__cta-content">
            <h3>Still have questions?</h3>
            <p>Join our waitlist and we&apos;ll keep you updated on everything WealthenX.</p>
            <a href="#early-access" className="btn btn--primary btn--large">
              Join Waitlist
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Support



