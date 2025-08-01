import { Link } from "react-router-dom";
import { IoLogoApple, IoSearch, IoBagOutline } from "react-icons/io5";
import "../styles/Navbar.scss";

const Navbar = () => {
  return (
    <>
      <nav className="navbar">
        <ul>
          <li className="apple-logo"><Link to="/home"><IoLogoApple size={18} /></Link></li>

          {/* ✅ Mega Menu 있는 항목 */}
          <li className="has-mega"><Link to="/store">스토어</Link>
            <div className="mega-menu">
              <div className="mega-inner">
                <div className="mega-col left">
                  <h4>쇼핑하기</h4>
                  <Link to="/store/mac">Mac</Link>
                  <Link to="/store/ipad">iPad</Link>
                  <Link to="/store/iphone">iPhone</Link>
                  <Link to="/store/watch">Apple Watch</Link>
                  <Link to="/store/vision">Apple Vision Pro</Link>
                  <Link to="/store/accessories">액세서리</Link>
                </div>
                <div className="mega-col">
                  <h4>빠른 링크</h4>
                  <Link to="/store/find">매장 찾기</Link>
                  <Link to="/store/orders">주문 상태</Link>
                  <Link to="/store/trade-in">Apple Trade In</Link>
                </div>
              </div>
            </div>
          </li>

          {/* ✅ 다른 메뉴들도 동일 구조 */}
          <li className="has-mega"><Link to="/mac">Mac</Link>
            <div className="mega-menu">
              <div className="mega-inner">
                <div className="mega-col left">
                  <h4>Mac 쇼핑하기</h4>
                  <Link to="/mac/macbook-air">MacBook Air</Link>
                  <Link to="/mac/macbook-pro">MacBook Pro</Link>
                  <Link to="/mac/imac">iMac</Link>
                </div>
                <div className="mega-col">
                  <h4>Mac 관련 링크</h4>
                  <Link to="/mac/trade-in">Mac Trade In</Link>
                  <Link to="/mac/accessories">Mac 액세서리</Link>
                </div>
              </div>
            </div>
          </li>

          <li><Link to="/ipad">iPad</Link></li>
          <li><Link to="/iphone">iPhone</Link></li>
          <li><Link to="/watch">Watch</Link></li>
          <li><Link to="/vision">Vision</Link></li>
          <li><Link to="/airpods">AirPods</Link></li>
          <li><Link to="/tvhome">TV 및 홈</Link></li>
          <li><Link to="/entertainment">엔터테인먼트</Link></li>
          <li><Link to="/accessories">액세서리</Link></li>
          <li><Link to="/support">고객지원</Link></li>

          {/* ✅ 검색 & 장바구니 */}
          <li className="nav-icon"><IoSearch size={18} /></li>
          <li className="nav-icon"><IoBagOutline size={18} /></li>
        </ul>
      </nav>

      {/* ✅ Overlay (Apple처럼 흐림) */}
      <div className="nav-overlay"></div>
    </>
  );
};

export default Navbar;
