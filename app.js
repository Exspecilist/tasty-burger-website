const { useState } = React;

const TastyBurgerApp = () => {
    const [activeSection, setActiveSection] = useState('home');

    const Navigation = () => (
        <nav className="navbar navbar-expand-lg navbar-dark fixed-top custom-navbar">
            <div className="container">
                <a className="navbar-brand d-flex align-items-center" href="#">
                    <div className="logo-container">
                        <i className="fas fa-hamburger logo-icon"></i>
                        <span className="logo-text">TASTY<br/>BURGER</span>
                    </div>
                </a>

                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <a className="nav-link active" href="#home">HOME</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#about">ABOUT</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#menu">OUR MENU</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#shop">SHOP</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#blog">BLOG</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link contact-link" href="#contact">CONTACT</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link cart-icon" href="#cart">
                                <i className="fas fa-shopping-cart"></i>
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );

    const HeroSection = () => (
        <section className="hero-section">
            <div className="container">
                <div className="row align-items-center min-vh-100">
                    <div className="col-lg-6 order-lg-2">
                        <div className="burger-container">
                            <div className="price-badge">
                                <span>ONLY</span>
                                <strong>$6.99</strong>
                            </div>
                            <div className="burger-image">
                                <img src="./assets/burger.jpg" alt="Delicious Burger" className="img-fluid" />
                            </div>
                            <div className="floating-hearts">
                                <i className="fas fa-heart heart-1"></i>
                                <i className="fas fa-heart heart-2"></i>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-6 order-lg-1">
                        <div className="hero-content">
                            <h1 className="hero-title">
                                NEW<br/>
                                <span className="text-outline">BURGER</span>
                            </h1>
                            <h2 className="hero-subtitle">WITH ONION</h2>
                            <p className="hero-description">
                                Fugiat primis ligula risus auctor laoreet augue egestas mauris 
                                viverra tortor in iaculis pretium at magna mauris ipsum primis 
                                rhoncus feugiat
                            </p>
                            <button className="btn btn-warning btn-lg order-btn">
                                ORDER NOW
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="floating-number">4</div>

            <div className="project-banner">
                <div className="container-fluid">
                    <div className="banner-content">
                        <span>JAVASCRIPT PROJECT - LINK IN DESCRIPTION BOX</span>
                    </div>
                </div>
            </div>
        </section>
    );

    return (
        <div className="App">
            <Navigation />
            <HeroSection />
        </div>
    );
};

ReactDOM.render(<TastyBurgerApp />, document.getElementById('root'));