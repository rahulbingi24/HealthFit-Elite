import './Hero.css'

const Hero = () => {
  return (
    <section className="hero" id='hero'>
        <div className="hero-overlay">
            <div className="hero-content">
                <h1 className="hero-title">
                    TRANSFORM YOUR <span>BODY</span>&MIND
                </h1>
                <p className="hero-subtitle">
                    Unleash your inner strength with <strong>HealthFit Elite</strong> -
                    where passion meets power.
                </p>
                <div className="hero-buttons">
                    <button className="btn-primary">Join Now</button>
                    <a href="#programs"><button className="btn-secondary">Explore Programs</button></a>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Hero