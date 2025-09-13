import React, { useEffect, useState } from "react";
import "./Header.css";
import SearchBar from "material-ui-search-bar";
import { Link } from "react-router-dom";

function Header() {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("userData"));
    if (storedUser) {
      setUserData(storedUser);
    }
  }, []);

  function handleLogout() {
    localStorage.removeItem("userData");
    setUserData(null);
    window.location.href = "/login"; // يرجع على صفحة اللوجين
  }

  return (
    <header className="desktop-container" id="desktop-header-cnt">
      <div className="desktop-bound">
        {/* Navbar */}
        <nav className="desktop-navbar">
          <div className="desktop-navLinks">
            <div className="desktop-navContent">
              <div className="desktop-navLink">
                <Link
                  to="/shop/men"
                  style={{ borderBottomColor: "#ee5f73" }}
                  className="desktop-main"
                >
                  Men
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* User / Profile */}
        <div className="desktop-actions">
          <div className="desktop-user">
            <div className="desktop-userIconsContainer">
              <span className="myntraweb-sprite desktop-iconUser sprites-headerUser"></span>
              <span className="desktop-userTitle">
                {userData ? userData.userName : "Profile"}
              </span>
            </div>
            <div className="desktop-userActions">
              <div className="desktop-userActionsContent">
                {!userData ? (
                  <div className="desktop-getUserInLinks desktop-getInLinks">
                    <Link to="/login" className="desktop-linkButton">
                      Login / Signup
                    </Link>
                  </div>
                ) : (
                  <div className="desktop-getInLinks">
                    <p style={{ padding: "8px" }}>
                      Welcome {userData.userName} ({userData.role})
                    </p>

                    {/* لو أدمن → Dashboard */}
                    {userData.role === "admin" && (
                      <Link to="/dashboard" className="desktop-info">
                        <div className="desktop-infoSection">
                          Admin Dashboard
                        </div>
                      </Link>
                    )}

                    {/* لو يوزر → Orders, Wishlist */}
                    {userData.role === "user" && (
                      <>
                        <Link to="/dashboard" className="desktop-info">
                          <div className="desktop-infoSection">
                            My Dashboard
                          </div>
                        </Link>
                        <Link to="/wishlist" className="desktop-info">
                          <div className="desktop-infoSection">Wishlist</div>
                        </Link>
                      </>
                    )}

                    {/* زر خروج */}
                    <button
                      onClick={handleLogout}
                      style={{
                        margin: "10px",
                        padding: "6px 12px",
                        backgroundColor: "#ee5f73",
                        color: "white",
                        border: "none",
                        cursor: "pointer",
                        borderRadius: "4px",
                      }}
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Cart + Wishlist */}
          <Link to="/wishlist" className="desktop-wishlist">
            <span className="myntraweb-sprite desktop-iconWishlist sprites-headerWishlist"></span>
            <span className="desktop-userTitle">Wishlist</span>
          </Link>
          <Link to="/checkout/cart" className="desktop-cart">
            <span className="myntraweb-sprite desktop-iconBag sprites-headerBag"></span>
            <span className="desktop-userTitle">Bag</span>
          </Link>
        </div>

        {/* SearchBar */}
        <div className="desktop-query">
          <SearchBar style={{ height: 45, fontSize: "1rem" }} />
        </div>
      </div>
    </header>
  );
}

export default Header;
