"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ContactForm } from "../../../types";
import { send } from "../../../services/emailjs.service";

const ContactPage = () => {

    const [form, setForm] = useState<ContactForm>({
            fullName: "",
            email: "",
            phoneNumber: "",
            coupon: "",
            hasPartitaIVA: "",
            privacy: false,
    });

    const [privacy, setPrivacy] = useState<boolean>(false);	

    function handleSubmit(event: React.SubmitEvent<HTMLFormElement>): void {
        event.preventDefault();

        send('EasyFisco', form.fullName, form.email, form.phoneNumber, form.coupon || "nessuno", form.hasPartitaIVA)
        .then(() => {
            console.log("Email inviata con successo");
        })
        .catch((error) => {
            console.error("Errore nell'invio dell'email:", error);
        });
    }

    function handleChange(event: React.ChangeEvent<HTMLInputElement>): void {
        setForm({
            ...form,
            [event.currentTarget.name]: event.currentTarget.value,
        })
    }

    return (
        <>
            <header id="header" className="header">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <div className="text-container">
                                <h1 className="h1-large">Vuoi saperne di più? <span className="replace-me">Contattaci</span></h1>
                                <p className="p-large">Siamo disponibili 24/7 per rispondere a tutte le tue domande.</p>
                                <Link className="btn-solid-lg" href="#contact-form">Vai al modulo di contatto</Link>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="image-container">
                                <Image
                                className="img-fluid"
                                src="/images/contact.png"
                                width={400}
                                height={500}
                                alt="contattaci"
                                priority
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </header>


            <div id="contact-form" className="contact">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <h2 className="heading">Compila il form <span>per essere contattato</span></h2>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-12">
                            <form onSubmit={handleSubmit}>
                                <div className="row">
                                    <div className="col mb-4 text-start">
                                        <label htmlFor="fullName" className="form-label">Nome e Cognome *</label>
                                        <input type="text" className="form-control" id="fullName" name="fullName" placeholder="Es. Mario Rossi" required value={form.fullName} onChange={handleChange} />
                                    </div>
                                    <div className="col mb-4 text-start">
                                        <label htmlFor="email" className="form-label">Email *</label>
                                        <input type="email" className="form-control" id="email" name="email" placeholder="Es. mario.rossi@example.com" required value={form.email} onChange={handleChange} />
                                    </div>

                                </div>
                                <div className="row">
                                    <div className="col mb-4 text-start">
                                        <label htmlFor="phoneNumber" className="form-label">Numero di telefono *</label>
                                        <input type="tel" className="form-control" id="phoneNumber" name="phoneNumber" placeholder="Es. +39 123 456 7890" required value={form.phoneNumber} onChange={handleChange} />
                                    </div>
                                    <div className="col mb-4 text-start">
                                        <label htmlFor="coupon" className="form-label">Coupon</label>
                                        <input type="text" className="form-control" id="coupon" name="coupon" placeholder="Coupon" value={form.coupon} onChange={handleChange} />
                                    </div>
                                </div>
                                <div className="form-check text-start">
                                    <input className="form-check-input" type="radio" id="nopartitaIVA" name="hasPartitaIVA" value="no" checked={form.hasPartitaIVA === "no"} onChange={handleChange} />
                                    <label className="form-check-label" htmlFor="nopartitaIVA">
                                        Non ho una partita IVA e vorrei aprirne una
                                    </label>
                                </div>
                                <div className="form-check text-start">
                                    <input className="form-check-input" type="radio" id="sipartitaIVA" name="hasPartitaIVA" value="si" checked={form.hasPartitaIVA === "si"} onChange={handleChange} />
                                    <label className="form-check-label" htmlFor="sipartitaIVA">
                                        Ho già una partita IVA e vorrei passare a EasyFisco
                                    </label>
                                </div>

                                <div className="mt-4 form-check text-start">
                                    <input className="form-check-input" type="checkbox" id="privacy" name="privacy" value="privacy" required onChange={() => setPrivacy(!privacy)} checked={privacy} />
                                    <label className="form-check-label" htmlFor="privacy">
                                        Ho letto e accetto l'informativa sulla privacy *
                                    </label>
                                </div>

                                <button type="submit" className="btn-solid-lg">INVIA</button>
                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </>
    )

}

export default ContactPage; 