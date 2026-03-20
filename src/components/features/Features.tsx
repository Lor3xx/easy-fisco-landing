import { Feature } from "../../../types";

type FeaturesProps = {
  items: Feature[];
};

const Features = ({ items }: FeaturesProps) => {
  return (
    <div id="features" className="cards-1">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <h2 className="h2-heading">
                        Easy Fisco ha tutte le caratteristiche di cui <span>hai bisogno</span>
                    </h2>
                </div>
            </div>
            <div className="row">
                <div className="col-lg-12">
                    {
                        items.map((feature) => {
                            return (
                                <div key={feature.id.toString()} className="card">
                                    <div className={`card-icon ${feature.iconColor}`}>
                                       <span className={`${feature.icon}`}></span>
                                    </div>
                                    <div className="card-body">
                                        <h5 className="card-title">{feature.name}</h5>
                                        <p>{feature.description}</p>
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

export default Features;