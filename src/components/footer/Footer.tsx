import Link from "next/link";

const AppFooter = () => {
  return (
    <footer className="footer">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="footer-col first">
                        <h6> Easy Fisco</h6>
                        <p>Inizia da subito a risparmiare sul tuo tempo.</p>
                    </div>
                    <div className="footer-col second">
                        <h6>Link</h6>
                        <ul className="list-unstyled li-space-lg p-small">
                            <li>Importanti: Termini e condizioni, Privacy policy</li>
                            <li>Guide: Regime dei minimi, Cos'è uma Partita IVA, Fatturazione Elettronica</li>
                            <li>Supporto: <Link href="/contact">Contatti</Link></li>
                        </ul>
                    </div>
                    <div className="footer-col third">
                        <span className="fa-stack">
                            <Link href="/">
                                <i className="fas fa-circle fa-stack-2x"></i>
                                <i className="fab fa-facebook fa-stack-1x"></i>
                            </Link>
                        </span>
                        <span className="fa-stack">
                            <Link href="/">
                                <i className="fas fa-circle fa-stack-2x"></i>
                                <i className="fab fa-twitter fa-stack-1x"></i>
                            </Link>
                        </span>
                        <span className="fa-stack">
                            <Link href="/">
                                <i className="fas fa-circle fa-stack-2x"></i>
                                <i className="fab fa-pinterest fa-stack-1x"></i>
                            </Link>
                        </span>
                        <span className="fa-stack">
                            <Link href="/">
                                <i className="fas fa-circle fa-stack-2x"></i>
                                <i className="fab fa-instagram fa-stack-1x"></i>
                            </Link>
                        </span>
                    </div>
                </div>
            </div>
        </div>
    </footer>
   );
}

export default AppFooter;