import Image from "next/image";

const AppHeader = () => {
    return (
        <header className="header">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6">
                        <div className="text-container mt-5">
                            <h1 className="h1-large">
                                La moneta più importante che abbiamo
                                <span> è il tempo</span>
                            </h1>
                            <p className="p-large">
                                Scopri come gestire al meglio il tuo tempo e le tue finanze con Easy Fisco, la piattaforma che ti aiuta a risparmiare tempo e denaro.
                            </p>
                            <button className="btn-solid-lg">Scopri di più</button>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <Image src="/images/header.jpg" alt="Header Image" width={400} height={500} className="img-fluid" priority />
                    </div>
                </div>
            </div>
        </header>
    )
}

export default AppHeader;