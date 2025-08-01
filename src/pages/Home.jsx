import React from "react";
import { Link } from "react-router-dom";
import "../styles/Home.scss";

const Home = () => {
  return (
    <div className="home">
      {/* ✅ 타이틀 */}
      <section className="store-title">
        <h1>
          <strong>스토어.</strong>
          <p className="g">
              좋아하는 <strong>Apple</strong> 제품을<br />
              구입하는 가장 좋은 방법.
          </p>
        </h1>
      </section>

      {/* ✅ 카테고리 아이콘 */}
      <section className="categories">
        <Link to="/mac" className="category">
          <img src="/images/mac.png" alt="Mac" />
          <span>Mac</span>
        </Link>
        <Link to="/iphone" className="category">
          <img src="/images/iphone.png" alt="iPhone" />
          <span>iPhone</span>
        </Link>
        <Link to="/ipad" className="category">
          <img src="/images/ipad.png" alt="iPad" />
          <span>iPad</span>
        </Link>
        <Link to="/watch" className="category">
          <img src="/images/watch.png" alt="Apple Watch" />
          <span>Apple Watch</span>
        </Link>
        <Link to="/vision" className="category">
          <img src="/images/vision.png" alt="Apple Vision Pro" />
          <span>Apple Vision Pro</span>
        </Link>
        <Link to="/airpods" className="category">
          <img src="/images/airpods.png" alt="AirPods" />
          <span>AirPods</span>
        </Link>
        <Link to="/accessories" className="category">
          <img src="/images/accessories.png" alt="액세서리" />
          <span>액세서리</span>
        </Link>
      </section>

      {/* ✅ 신제품 카드 (Apple Store 스타일) */}
      {/* <section className="products">
        <h2>최신 제품. 따끈따끈한 신제품 이야기.</h2>
        <div className="product-grid">

          <div className="product-card">
            <img src="/images/iphone16pro.jpg" alt="iPhone 16 Pro" />
            <div className="info">
              <h3>iPhone 16 Pro</h3>
              <p className="desc">Apple Intelligence</p>
              <p className="price">₩1,550,000부터</p>
            </div>
          </div>

          <div className="product-card">
            <img src="/images/macbookair.jpg" alt="MacBook Air" />
            <div className="info">
              <h3>MacBook Air</h3>
              <p className="desc">Apple Intelligence</p>
              <p className="price">₩1,590,000부터</p>
            </div>
          </div>

          <div className="product-card">
            <img src="/images/ipadair.jpg" alt="iPad Air" />
            <div className="info">
              <h3>iPad Air</h3>
              <p className="desc">바람처럼 빠르게</p>
              <p className="price">₩949,000부터</p>
            </div>
          </div>

          <div className="product-card">
            <img src="/images/watch10.jpg" alt="Apple Watch Series 10" />
            <div className="info">
              <h3>Apple Watch Series 10</h3>
              <p className="desc">얇아진 두께. 더 커진 존재감.</p>
              <p className="price">₩599,000부터</p>
            </div>
          </div>

          <div className="product-card">
            <img src="/images/iphone16e.jpg" alt="iPhone 16e" />
            <div className="info">
              <h3>iPhone 16e</h3>
              <p className="desc">Apple Intelligence</p>
              <p className="price">₩990,000부터</p>
            </div>
          </div>

        </div>
      </section> */}
    </div>
  );
};

export default Home;
