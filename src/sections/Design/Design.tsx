import "./Design.scss";
import type { ResponsiveSrc } from "@/types/media";
import { ResponsivePicture } from "@/components/common/ResponsivePicture";

const DESIGN_LIGHTEST_SRC: ResponsiveSrc = {
  mo: "/assets/imgs/design/design_lightest_small.jpg",
  tb: "/assets/imgs/design/design_lightest_medium.jpg",
  pc: "/assets/imgs/design/design_lightest_large.jpg",
};

const DESIGN_DURABLE_SRC: ResponsiveSrc = {
  mo: "/assets/imgs/design/design_durable_small.jpg",
  tb: "/assets/imgs/design/design_durable_medium.jpg",
  pc: "/assets/imgs/design/design_durable_large.jpg",
};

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
              <ResponsivePicture
                src={DESIGN_LIGHTEST_SRC}
                className="design-grid__picture"
                imgClassName="design-grid__img"
              />
            </div>

            <div className="design-grid__item durable" data-jsaction="zoom-in-out">
              <ResponsivePicture
                src={DESIGN_DURABLE_SRC}
                className="design-grid__picture"
                imgClassName="design-grid__img"
              />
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
