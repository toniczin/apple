import "./Hero.scss";

export function Hero() {
  return (
    <section className="section section-hero">
      <div className="hero-container">
        <div className="hero-header">
          <h2 className="hero-title">
            <span className="hidden">iPhone 15 Pro</span>
            <img
              src="/assets/imgs/hero/here_logo_iphone_15_pro_large.png"
              className="hero-title-logo"
              alt=""
            />
          </h2>

          <div className="hero-media">
            <video
              src="/assets/imgs/hero/hero-large.mp4"
              className="hero-media__video"
              muted
              playsInline
            ></video>
            <img
              src="/assets/imgs/hero/hero_endframe_large.jpg"
              className="hero-media__img"
              alt=""
            />
          </div>
        </div>

        <div className="hero-contents">
          <a href="#" className="hero-contents__cta">
            Buy
          </a>
          <p className="hero-contents__text">
            From $999 or $41.62/mo. for 24 mo.
            <sup>
              <a href="#" className="sup-link">
                1
              </a>
            </sup>
          </p>
        </div>
      </div>
    </section>
  );
}
