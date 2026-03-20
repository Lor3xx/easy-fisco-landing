import Image from "next/image";

const Details = () => {
    return (
        <>
            <div id="details" className="basic-1">
                <div className="container">
                    <div className="row align-item-center">
                        <div className="col-lg-6 col-xl-5">
                            <div className="text-container">
                                <h2>Consulente Fiscale</h2>
                                <p>Il nostro consulente fiscale è sempre a tua disposizione per rispondere a tutte le tue domande e fornirti assistenza personalizzata. Non esitare a contattarci per qualsiasi dubbio o richiesta di supporto!"</p>
                                <a className="btn-solid-reg" href="#pricing">Prezzo</a>
                            </div>
                        </div>

                        <div className="col-lg-6 col-xl-7">
                            <div className="image-container">
                                <Image className="img-fluid" src="/images/consulente.jpg" alt="Consulente Fiscale" width={400} height={500} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        
            <div className="basic-2">
                <div className="container">
                    <div className="row align-item-center">
                        <div className="col-lg-6 col-xl-5">
                            <div className="image-container">
                                <Image className="img-fluid" src="/images/appweb.png" alt="Applicazione Web e Mobile" width={400} height={500} />
                            </div>
                        </div>

                        <div className="col-lg-6 col-xl-7">
                            <div className="text-container">
                                <h2>Applicazione Web e Mobile</h2>
                                <p>La nostra applicazione web ti permette di gestire facilmente la tua situazione fiscale da qualsiasi dispositivo. Con un'interfaccia intuitiva e funzionalità avanzate, potrai accedere ai tuoi dati fiscali, monitorare le tue obbligazioni e ottenere informazioni dettagliate in tempo reale.</p>
                                
                                <ul className="list-unstyled li-space-lg">
                                    <li className="d-flex">
                                        <i className="fas fa-square"></i>
                                        <div className="grow">Organizza i tuoi clienti e fornitori</div>
                                    </li>
                                    <li className="d-flex">
                                        <i className="fas fa-square"></i>
                                        <div className="grow">Gestisci le tue fatture elettroniche</div>
                                    </li>
                                    <li className="d-flex">
                                        <i className="fas fa-square"></i>
                                        <div className="grow">Ottieni una previsione di tassi</div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Details;