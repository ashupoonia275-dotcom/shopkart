import { useContext, useEffect, useState } from "react";
import "./Navbar.css";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ShopKartContext } from "../context/ShopKartContext";

function Navbar() {
    const { cart, userName } = useContext(ShopKartContext);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [accountOpen, setAccountOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 8);
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const closeMenu = () => setIsMenuOpen(false);

    const toggleAccount = () => setAccountOpen((open) => !open);

    const handleSearch = (e) => {
        e.preventDefault();
        navigate("/product");
    };

    const cartCount = cart.reduce(
        (total, item) =>
            total + item.quantity,
        0
    );

    return (
        <>
            {/* Top Shipping Bar */}
            <div className="top-bar">
                <div className="container-fluid">
                    <span className="new-badge">NEW</span>
                    Free shipping on orders above ₹499 | Easy 7-day returns
                </div>
            </div>
            {/* Main Navbar */}
            <nav className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}>
                <div className="container-fluid">
                    {/* Logo */}
                    <Link className="navbar-brand" to="/">
                        <img src="/images/logo.png" alt="ShopKart" className="shopkart-logo" />
                    </Link>
                    {/* Mobile Toggle */}
                    <button className="navbar-toggler" type="button" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle navigation" aria-expanded={isMenuOpen}>
                        <span className="navbar-toggler-icon">{isMenuOpen ? '✕' : '☰'}</span>
                    </button>
                    {/* Navigation */}
                    <div className={`navbar-collapse ${isMenuOpen ? 'active' : ''}`} id="shopKartNavbar">
                        <ul className="navbar-nav main-nav">
                            <li className="nav-item"><NavLink className="nav-link" to="/" onClick={closeMenu}> Home </NavLink></li>
                            <li className="nav-item"><NavLink className="nav-link" to="/product" onClick={closeMenu}> Products </NavLink></li>
                            <li className="nav-item"><NavLink className="nav-link" to="/about" onClick={closeMenu}> About </NavLink></li>
                            <li className="nav-item"><NavLink className="nav-link" to="/contact" onClick={closeMenu}> Contact </NavLink></li>
                            <li className="nav-item"><NavLink className="nav-link" to="/cart" onClick={closeMenu}> Cart </NavLink></li>
                            <li className="nav-item"><a
                                className="nav-link"
                                href="#trending"
                                onClick={(e) => {
                                    e.preventDefault(); //this will stop page relode

                                    if (window.location.pathname === "/") {
                                        document.getElementById("trending")?.scrollIntoView({ behavior: "smooth" });
                                    }
                                    else {
                                        navigate("/");

                                        setTimeout(() => {
                                            document.getElementById("trending")?.scrollIntoView({
                                                behavior: "smooth"
                                            });
                                        }, 100);
                                    }
                                }}
                            >
                                Trending 🔥
                            </a></li>
                        </ul>
                        {/* Search */}
                        <form className="search-box" onSubmit={handleSearch} role="search">
                            <input
                                type="text"
                                placeholder="Search for products..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <button className="search-btn" type="submit" aria-label="Search">🔍</button>
                        </form>
                        {/* Icons */}
                        <div className="nav-actions">
                            <div className="cart-wrapper">
                                <Link to="/cart" className="nav-icon">🛒</Link>
                                <span className="cart-count">
                                    {cartCount}
                                </span>
                            </div>
                            {/* Account / Greeting */}
                            {userName ? (
                                <span className="user-greeting">
                                    <img src="/icons/profile-icon.png" alt="Profile" className="greeting-profile-icon" />
                                    Hello, {userName}
                                </span>
                            ) : (
                                <div className={`dropdown account-dropdown ${accountOpen ? "open" : ""}`}>
                                    <button className="account-btn" type="button" onClick={toggleAccount}
                                        aria-expanded={accountOpen} aria-label="My Account">
                                        <img src="/icons/profile-icon-2.png" alt="My Account" className="profile-icon" />
                                    </button>

                                    <ul className="dropdown-menu account-menu">
                                        <li><Link className="dropdown-item" to="/login" onClick={() => { closeMenu(); setAccountOpen(false); }}> Login </Link> </li>
                                        <li><Link className="dropdown-item" to="/register" onClick={() => { closeMenu(); setAccountOpen(false); }}> Register </Link></li>
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
}

export default Navbar;