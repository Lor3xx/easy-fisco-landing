import Link from "next/link";

const Navbar: React.FC = () => {
    return (
        <nav id = "myNavbar" className="navbar navbar-expand-lg fixed-top navbar-light" aria-label="Main navigation">
            <div className="container">
            <Link className="navbar-brand logo-text" href="/">Easy Fisco</Link>

                <button className="navbar-toggler p-0 border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarMain" id="navbarSideCollapse" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="navbar-collapse offcanvas-collapse" id="navbarMain">
                    <ul className="navbar-nav ms-auto navbar-nav-scroll">
                        <li className="nav-item">
                            <Link href="/" className="nav-link">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link href="/#features" className="nav-link">Funzionalità</Link>
                        </li>
                        <li className="nav-item">
                            <Link href="/#details" className="nav-link">Dettagli</Link>
                        </li>
                        <li className="nav-item">
                            <Link href="/#pricing" className="nav-link ">Prezzi</Link>
                        </li>
                        <li className="nav-item">
                            <Link href="/contact" className="nav-link">Contattaci</Link>
                        </li>
                    </ul>

                    <span className="nav-item">
                        <a className="btn-outline-sm" href="#">Accedi</a>
                    </span>
                </div>
            </div>

        </nav>
    )
}

export default Navbar;