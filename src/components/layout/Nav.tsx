import "./Nav.scss";

// 텍스트 메뉴 목록: 컴포넌트 밖에 두면 렌더링할 때마다 새로 만들어지지 않는다.
const MENU_ITEMS = [
  "Store",
  "Mac",
  "iPad",
  "iPhone",
  "Watch",
  "Vision",
  "AirPods",
  "TV & Home",
  "Entertainment",
  "Accessories",
  "Support",
];

export function Nav() {
  return (
    <header>
      <nav className="nav" aria-label="Global">
        <div className="nav-container">
          <ul className="nav-list">
            <li className="nav-list__item">
              <a href="#" className="nav-list__link">
                <img
                  src="/assets/imgs/nav/icon_apple.svg"
                  className="nav-list__img apple"
                  alt="Apple"
                />
              </a>
            </li>

            {MENU_ITEMS.map((item) => (
              <li key={item} className="nav-list__item item">
                <a href="#" className="nav-list__link">
                  {item}
                </a>
              </li>
            ))}

            <li className="nav-list__item">
              <a href="#" className="nav-list__link">
                <img
                  src="/assets/imgs/nav/icon_search.svg"
                  className="nav-list__img search"
                  alt="Search"
                />
              </a>
            </li>
            <li className="nav-list__item">
              <a href="#" className="nav-list__link">
                <img
                  src="/assets/imgs/nav/icon_cart.svg"
                  className="nav-list__img cart"
                  alt="Cart"
                />
              </a>
            </li>
            <li className="nav-list__item">
              <a href="#" className="nav-list__link">
                <img
                  src="/assets/imgs/nav/icon_menu-mo.svg"
                  className="nav-list__img menu"
                  alt="Menu"
                />
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
