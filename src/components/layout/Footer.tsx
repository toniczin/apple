import "./Footer.scss";

const FOOTER_ITEMS = ["Privacy Policy", "Terms of Use", "Sales and Refunds", "Legal", "Site Map"];

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <h2 className="hidden">footer</h2>

        <div className="footer-bottom">
          <div className="footer-shop">
            <p className="footer-shop__text">
              More ways to shop:{" "}
              <a href="#" className="footer-shop__link">
                Find an Apple Store
              </a>{" "}
              or{" "}
              <a href="#" className="footer-shop__link">
                other retailer
              </a>{" "}
              near you. Or call 0800 048 0408.
            </p>
          </div>

          <div className="footer-info">
            <div className="footer-legal">
              <p className="footer-legal-copyright">
                Copyright © 2024 Apple Inc. All rights reserved.
              </p>
              <ul className="footer-legal-list">
                {FOOTER_ITEMS.map((item) => (
                  <li key={item} className="footer-legal-list__item">
                    <a href="#" className="footer-legal-list__link">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-locale">
              <a href="#" className="footer-locale__link">
                United States
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
