import React from 'react';
import { Link } from "react-router-dom";
import { IoLogoApple, IoSearch, IoBagOutline } from "react-icons/io5";
import Navbar from './Navbar';
import "../styles/Header.scss";

const Header = () => {
    return (
        <header className="header">
            {/* ✅ Apple 로고 */}
            {/* <div className="header-left">
                <Link to="/"><IoLogoApple size={18} /></Link>
            </div>
 */}
            {/* ✅ 중앙 메뉴 */}
            <div className="header-center">
                <Navbar />
            </div>

            {/* ✅ 오른쪽 검색 & 장바구니 */}
            {/* <div className="header-right">
                <IoSearch size={18} className="icon" />
                <IoBagOutline size={18} className="icon" />
            </div> */}
        </header>
    );
};

export default Header;
