import React, { useState, useEffect } from "react";
import "./MenuBar.css";
import {
  FaGift,
  FaBars,
  FaTimes,
  FaChevronDown,
  FaChevronRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import FestivalGiftOffers from "../FestivalGiftOffers/FestivalGiftOffers";

const MenuBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [showCategory, setShowCategory] = useState(false);

  // 👇 Scroll Show/Hide
  const [showMenuBar, setShowMenuBar] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        // Scroll Down
        setShowMenuBar(false);
      } else {
        // Scroll Up
        setShowMenuBar(true);
      }

      lastScrollY = window.scrollY;
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleSubmenu = (menu) => {
    setActiveSubmenu(activeSubmenu === menu ? null : menu);
  };

  return (
    <>
      <nav className={`menu-bar ${showMenuBar ? "show" : "hide"}`}>
        {/* Left */}
        <div className="menu-left">
          {/* Hamburger */}
          <div
            className="hamburger"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </div>

          {/* Categories */}
          <div className="category-wrapper">
            <button
              className="category-btn1"
              onClick={() => setShowCategory(!showCategory)}
            >
              All Categories <FaChevronDown />
            </button>

            {showCategory && (
              <div className="category-dropdown">
                <Link to="/productpage">
                  Vegetables & Fruits
                </Link>

                <Link to="/">Breads & Bakery</Link>

                {/* Breakfast */}
                <div className="submenu-box">
                  <button
                    onClick={() => toggleSubmenu("breakfast")}
                  >
                    Breakfast & Dairy
                    <FaChevronRight />
                  </button>

                  {activeSubmenu === "breakfast" && (
                    <div className="submenu">
                      <Link to="/">Milk</Link>
                      <Link to="/">Butter</Link>
                      <Link to="/">Cheese</Link>
                    </div>
                  )}
                </div>

                {/* Juice */}
                <div className="submenu-box">
                  <button
                    onClick={() => toggleSubmenu("juice")}
                  >
                    Fruits & Juice
                    <FaChevronRight />
                  </button>

                  {activeSubmenu === "juice" && (
                    <div className="submenu">
                      <Link to="/">Apple Juice</Link>
                      <Link to="/">Mango Juice</Link>
                      <Link to="/">Fresh Fruits</Link>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Nav Links */}
          <ul className={`menu-links ${isOpen ? "active" : ""}`}>
            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <Link to="/special">Specials</Link>
            </li>

            <li>
              <Link to="/contact">Contact</Link>
            </li>

            <li>
              <Link to="/siteMap">Sitemap</Link>
            </li>

            <li>
              <Link to="/brandPage">Brands</Link>
            </li>
          </ul>
        </div>

        {/* Right */}
        <div className="menu-right">
          {/* Selects */}
          <div className="product-options">
            <select>
              <option>Buyers</option>
              <option>Sellers</option>
            </select>

            <select>
              <option>Language</option>
              <option>English</option>
              <option>Hindi</option>
              <option>Gujarati</option>
            </select>
          </div>

          {/* Gift Button */}
          <button
            className="gift-btn"
            onClick={() => setIsPopupOpen(true)}
          >
            <FaGift className="gift-icon" />
            Festival Offers
          </button>
        </div>
      </nav>

      {/* Popup */}
      <FestivalGiftOffers
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </>
  );
};

export default MenuBar;