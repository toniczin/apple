import "./Ecosystem.scss";

export function Ecosystem() {
  return (
    <section className="section section-ecosystem">
      <div className="ecosystem-container">
        <div className="ecosystem-header">
          <h2 className="ecosystem-title">Significant others.</h2>
        </div>

        <div className="ecosystem-contents">
          <ul className="ecosystem-accordion">
            <li className="ecosystem-accordion-item column">
              <div className="column-title-wrap show" data-column-tag="watch">
                <div className="column-title">
                  <h3 className="column-title__text">iPhone and Apple Watch</h3>
                  <img
                    src="/assets/imgs/ecosystem/icon_arrow.svg"
                    className="column-title__icon"
                    alt=""
                  />
                </div>
                <div className="column-desc">
                  <div className="column-desc-inner">
                    <p className="column-desc__text">
                      Misplaced your iPhone? The latest Apple Watch models can show you its
                      approximate distance and direction.
                      <sup>
                        <a href="#" className="sup-link">
                          21
                        </a>
                      </sup>{" "}
                      To set up a group photo on your iPhone, join the group and use Apple Watch as
                      a viewfinder to snap the shot. And when you take a call on your Apple Watch,
                      just tap your iPhone to continue the conversation there.
                    </p>
                  </div>
                </div>
              </div>

              <div className="column-media-wrap">
                <div className="column-media-inner">
                  <p className="column-media-desc">
                    Misplaced your iPhone? The latest Apple Watch models can show you its
                    approximate distance and direction.
                    <sup>
                      <a href="#" className="sup-link">
                        21
                      </a>
                    </sup>{" "}
                    To set up a group photo on your iPhone, join the group and use Apple Watch as a
                    viewfinder to snap the shot. And when you take a call on your Apple Watch, just
                    tap your iPhone to continue the conversation there.
                  </p>

                  <div className="column-media">
                    <picture className="column-media__picture watch">
                      <source
                        srcSet="/assets/imgs/ecosystem/ecosystem_watch_small.jpg"
                        media="(max-width:734px)"
                      />
                      <source
                        srcSet="/assets/imgs/ecosystem/ecosystem_watch_medium.jpg"
                        media="(max-width:1068px)"
                      />
                      <source
                        srcSet="/assets/imgs/ecosystem/ecosystem_watch_large.jpg"
                        media="(max-width:1440px)"
                      />
                      <img
                        src="/assets/imgs/ecosystem/ecosystem_watch_large.jpg"
                        className="column-media__img"
                        alt=""
                      />
                    </picture>
                  </div>
                </div>
              </div>
            </li>

            <li className="ecosystem-accordion-item column">
              <div className="column-title-wrap" data-column-tag="mac">
                <div className="column-title">
                  <h3 className="column-title__text">iPhone and Mac</h3>
                  <img
                    src="/assets/imgs/ecosystem/icon_arrow.svg"
                    className="column-title__icon"
                    alt=""
                  />
                </div>
                <div className="column-desc">
                  <div className="column-desc-inner">
                    <p className="column-desc__text">
                      You can answer calls or messages from your iPhone directly on your Mac. Copy
                      images, video, or text from your iPhone, then paste into another app on your
                      nearby Mac. And with iCloud, you can access your favorite files from either
                      your iPhone or Mac.
                    </p>
                  </div>
                </div>
              </div>

              <div className="column-media-wrap">
                <div className="column-media-inner">
                  <p className="column-media-desc">
                    You can answer calls or messages from your iPhone directly on your Mac. Copy
                    images, video, or text from your iPhone, then paste into another app on your
                    nearby Mac. And with iCloud, you can access your favorite files from either your
                    iPhone or Mac.
                  </p>

                  <div className="column-media">
                    <picture className="column-media__picture mac">
                      <source
                        srcSet="/assets/imgs/ecosystem/ecosystem_mac_small.jpg"
                        media="(max-width:734px)"
                      />
                      <source
                        srcSet="/assets/imgs/ecosystem/ecosystem_mac_medium.jpg"
                        media="(max-width:1068px)"
                      />
                      <source
                        srcSet="/assets/imgs/ecosystem/ecosystem_mac_large.jpg"
                        media="(max-width:1440px)"
                      />
                      <img
                        src="/assets/imgs/ecosystem/ecosystem_mac_large.jpg"
                        className="column-media__img"
                        alt=""
                      />
                    </picture>
                  </div>
                </div>
              </div>
            </li>

            <li className="ecosystem-accordion-item column">
              <div className="column-title-wrap" data-column-tag="airpods">
                <div className="column-title">
                  <h3 className="column-title__text">iPhone and AirPods</h3>
                  <img
                    src="/assets/imgs/ecosystem/icon_arrow.svg"
                    className="column-title__icon"
                    alt=""
                  />
                </div>
                <div className="column-desc">
                  <div className="column-desc-inner">
                    <p className="column-desc__text">
                      Set up AirPods on iPhone with just a tap. You’ll love Adaptive Audio, which
                      automatically tailors the noise control to provide the best listening
                      experience across different environments and interactions throughout the day.
                    </p>
                  </div>
                </div>
              </div>

              <div className="column-media-wrap">
                <div className="column-media-inner">
                  <p className="column-media-desc">
                    Set up AirPods on iPhone with just a tap. You’ll love Adaptive Audio, which
                    automatically tailors the noise control to provide the best listening experience
                    across different environments and interactions throughout the day.
                  </p>

                  <div className="column-media">
                    <picture className="column-media__picture airpods">
                      <source
                        srcSet="/assets/imgs/ecosystem/ecosystem_airpods_small.jpg"
                        media="(max-width:734px)"
                      />
                      <source
                        srcSet="/assets/imgs/ecosystem/ecosystem_airpods_medium.jpg"
                        media="(max-width:1068px)"
                      />
                      <source
                        srcSet="/assets/imgs/ecosystem/ecosystem_airpods_large.jpg"
                        media="(max-width:1440px)"
                      />
                      <img
                        src="/assets/imgs/ecosystem/ecosystem_airpods_large.jpg"
                        className="column-media__img"
                        alt=""
                      />
                    </picture>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
