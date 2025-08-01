import { Link } from "react-router-dom";
import { IoLogoApple, IoSearch, IoBagOutline, IoMenu } from "react-icons/io5";
import { useState } from "react";
import "../styles/MobileHeader.scss";

const MobileHeader = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="mobile-header">
            {/* ✅ 왼쪽 로고 */}
            <div className="left">
                <Link to="/"><IoLogoApple size={20} /></Link>
            </div>

            {/* ✅ 오른쪽 아이콘 */}
            <div className="right">
                <IoSearch size={20} className="icon" />
                <IoBagOutline size={20} className="icon" />
                <IoMenu size={24} className="icon menu-btn" onClick={() => setMenuOpen(!menuOpen)} />
            </div>

            {/* ✅ 슬라이드 메뉴 */}
            <nav className={`mobile-nav ${menuOpen ? "open" : ""}`}>
                <ul>
                    <li><Link to="/store">스토어</Link></li>
                    <li><Link to="/mac">Mac</Link></li>
                    <li><Link to="/ipad">iPad</Link></li>
                    <li><Link to="/iphone">iPhone</Link></li>
                    <li><Link to="/watch">Watch</Link></li>
                    <li><Link to="/vision">Vision</Link></li>
                    <li><Link to="/airpods">AirPods</Link></li>
                    <li><Link to="/tvhome">TV 및 홈</Link></li>
                    <li><Link to="/entertainment">엔터테인먼트</Link></li>
                    <li><Link to="/accessories">액세서리</Link></li>
                    <li><Link to="/support">고객지원</Link></li>
                </ul>
            </nav>
        </header>
    );
};

export default MobileHeader;
