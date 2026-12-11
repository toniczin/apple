import "./Design.scss";

export function Design() {
  return (
    <section className="section section-design">
      <div className="design-container">
        <div className="design-header">
          <h2 className="design-title">Explore the full story.</h2>
        </div>

        <div className="design-contents">
          <div className="design-desc">
            <h3 className="design-desc__text">
              iPhone.
              <br />
              Forged in titanium.
            </h3>
          </div>

          <div className="design-grid">
            <div className="design-grid__item titanium">
              <div className="design-grid__media">
                <video
                  src="/assets/imgs/design/design-large.mp4"
                  className="design-grid__video"
                  playsInline
                  muted
                ></video>
              </div>
            </div>

            <div className="design-grid__item lightest" data-jsaction="zoom-in-out">
              <picture className="design-grid__picture">
                <source
                  srcSet="/assets/imgs/design/design_lightest_small.jpg"
                  media="(max-width:734px)"
                />
                <source
                  srcSet="/assets/imgs/design/design_lightest_medium.jpg"
                  media="(max-width:1068px)"
                />
                <source
                  srcSet="/assets/imgs/design/design_lightest_large.jpg"
                  media="(max-width:1440px)"
                />
                <img
                  src="/assets/imgs/design/design_lightest_large.jpg"
                  className="design-grid__img"
                  alt=""
                />
              </picture>
            </div>

            <div className="design-grid__item durable" data-jsaction="zoom-in-out">
              <picture className="design-grid__picture">
                <source
                  srcSet="/assets/imgs/design/design_durable_small.jpg"
                  media="(max-width:734px)"
                />
                <source
                  srcSet="/assets/imgs/design/design_durable_medium.jpg"
                  media="(max-width:1068px)"
                />
                <source
                  srcSet="/assets/imgs/design/design_durable_large.jpg"
                  media="(max-width:1440px)"
                />
                <img
                  src="/assets/imgs/design/design_durable_large.jpg"
                  className="design-grid__img"
                  alt=""
                />
              </picture>
            </div>
          </div>

          <div className="design-typography">
            <div className="design-typography-col">
              <p className="design-typography-col__text">
                iPhone 15 Pro is
                <strong> the first iPhone to feature an aerospace‑grade titanium design</strong>,
                using the same alloy that spacecraft use for missions to Mars.
              </p>
            </div>
            <div className="design-typography-col">
              <p className="design-typography-col__text">
                Titanium has one of the best strength‑to‑weight ratios of any metal, making these
                our
                <strong> lightest Pro models ever</strong>. You’ll notice the difference the moment
                you pick one up.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
