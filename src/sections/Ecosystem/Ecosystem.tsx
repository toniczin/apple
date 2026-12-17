import "./Ecosystem.scss";
import type { ReactNode } from "react";
import type { ResponsiveSrc } from "@/types/media";
import { ResponsivePicture } from "@/components/common/ResponsivePicture";

type EcosystemItem = {
  tag: string;
  title: string;
  description: ReactNode;
  src: ResponsiveSrc;
};

const ECOSYSTEM_ITEMS: EcosystemItem[] = [
  {
    tag: "watch",
    title: "iPhone and Apple Watch",
    description: (
      <>
        Misplaced your iPhone? The latest Apple Watch models can show you its approximate distance
        and direction.
        <sup>
          <a href="#" className="sup-link">
            21
          </a>
        </sup>{" "}
        To set up a group photo on your iPhone, join the group and use Apple Watch as a viewfinder
        to snap the shot. And when you take a call on your Apple Watch, just tap your iPhone to
        continue the conversation there.
      </>
    ),
    src: {
      mo: "/assets/imgs/ecosystem/ecosystem_watch_small.jpg",
      tb: "/assets/imgs/ecosystem/ecosystem_watch_medium.jpg",
      pc: "/assets/imgs/ecosystem/ecosystem_watch_large.jpg",
    },
  },
  {
    tag: "mac",
    title: "iPhone and Mac",
    description:
      "You can answer calls or messages from your iPhone directly on your Mac. Copy images, video, or text from your iPhone, then paste into another app on your nearby Mac. And with iCloud, you can access your favorite files from either your iPhone or Mac.",
    src: {
      mo: "/assets/imgs/ecosystem/ecosystem_mac_small.jpg",
      tb: "/assets/imgs/ecosystem/ecosystem_mac_medium.jpg",
      pc: "/assets/imgs/ecosystem/ecosystem_mac_large.jpg",
    },
  },
  {
    tag: "airpods",
    title: "iPhone and AirPods",
    description:
      "Set up AirPods on iPhone with just a tap. You’ll love Adaptive Audio, which automatically tailors the noise control to provide the best listening experience across different environments and interactions throughout the day.",
    src: {
      mo: "/assets/imgs/ecosystem/ecosystem_airpods_small.jpg",
      tb: "/assets/imgs/ecosystem/ecosystem_airpods_medium.jpg",
      pc: "/assets/imgs/ecosystem/ecosystem_airpods_large.jpg",
    },
  },
];

export function Ecosystem() {
  return (
    <section className="section section-ecosystem">
      <div className="ecosystem-container">
        <div className="ecosystem-header">
          <h2 className="ecosystem-title">Significant others.</h2>
        </div>

        <div className="ecosystem-contents">
          <ul className="ecosystem-accordion">
            {ECOSYSTEM_ITEMS.map((item, index) => (
              <li key={item.tag} className="ecosystem-accordion-item column">
                <div
                  className={`column-title-wrap${index === 0 ? " show" : ""}`}
                  data-column-tag={item.tag}
                >
                  <div className="column-title">
                    <h3 className="column-title__text">{item.title}</h3>
                    <img
                      src="/assets/imgs/ecosystem/icon_arrow.svg"
                      className="column-title__icon"
                      alt=""
                    />
                  </div>
                  <div className="column-desc">
                    <div className="column-desc-inner">
                      <p className="column-desc__text">{item.description}</p>
                    </div>
                  </div>
                </div>

                <div className="column-media-wrap">
                  <div className="column-media-inner">
                    <p className="column-media-desc">{item.description}</p>

                    <div className="column-media">
                      <ResponsivePicture
                        src={item.src}
                        className={`column-media__picture ${item.tag}`}
                        imgClassName="column-media__img"
                      />
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
