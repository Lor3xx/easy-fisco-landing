import Link from "next/link";
import { Price } from "../../../types";
import Image from "next/image";

type PricingProps = {
  items: Price[];
};

const Pricing = ({ items }: PricingProps) => {
    return (
       <div id="pricing" className="cards-2">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <h2 className="heading">Un piano per ogni esigenza</h2>
                    </div>
                </div>

                <div className="row">
                    <div className="col-lg-12">
                        {
                            items.map((item) => {
                                return (
                                    <div key={item.id.toString()} className="card">
                                        <div className="card-body">
                                            <div className="card-title">
                                                <span>{item.name}</span>
                                            </div>
                                            <ul className="list-unstyled li-space-lg">
                                                {
                                                    item.features.map((feature, index) => {
                                                        return (
                                                            <li key={`${feature}-${index}`}>
                                                                {feature}
                                                            </li>

                                                        )
                                                    })
                                                }

                                            </ul>

                                            <div className="price">
                                                {item.value}<span>/anno</span>
                                            </div>

                                            <Link href="/contact" className="btn-solid-reg page-scroll">
                                                Contattaci
                                            </Link>
                                        </div>
                                    </div>
                                )
                        })
                        }

                    </div>

                </div>
            </div>
        </div>
    )
}

export default Pricing;