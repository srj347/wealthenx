import './About.css'

const About = () => {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about__content">
          <div className="about__text">
            <h2 className="about__title">About WealthenX</h2>
            <p className="about__description">
              WealthenX is revolutionizing how families manage and recover wealth across generations. 
              We understand that life is unpredictable, and when families need access to financial 
              assets most, critical information is often nowhere to be found.
            </p>
            <p className="about__description">
              Our mission is to ensure that wealth remains visible and recoverable for the people 
              who matter most. Through our innovative mobile platform launching in Q2 2025, we&apos;re 
              building the future of inheritance planning and wealth recovery.
            </p>
            
            <div className="about__stats">
              <div className="stat">
                <div className="stat__number">₹2L+ Cr</div>
                <div className="stat__label">Unclaimed assets in India</div>
              </div>
              <div className="stat">
                <div className="stat__number">70%</div>
                <div className="stat__label">Families struggle with asset recovery</div>
              </div>
              <div className="stat">
                <div className="stat__number">Q2 2025</div>
                <div className="stat__label">Mobile app launch</div>
              </div>
            </div>
          </div>
          
          <div className="about__visual">
            <div className="about__mission-box">
              <h3>Our Mission</h3>
              <p>
                To make wealth recovery simple, transparent, and accessible for every family in India.
              </p>
            </div>
            
            <div className="about__vision-box">
              <h3>Our Vision</h3>
              <p>
                A future where no family asset goes unclaimed due to lack of documentation or awareness.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About



