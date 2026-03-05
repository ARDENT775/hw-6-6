import { Link } from "react-router-dom";
import "./card.scss";
import { useCartStore } from "../../store/store";
import Loader from "../Loader/Loader";

const Card = ({ item }) => {
    const addCart = useCartStore((s) => s.addCart);
    const loading = useCartStore((s) => s.loading);

    if (loading) return <Loader />;

    return (
        <div className="card">
            <Link className="card-link" to={`/product/${item.id}`}>
                <div className="card-imgWrap">
                    <img className="card-img" src={item.image} alt={item.title} />
                </div>

                <h3 className="card-title">{item.title}</h3>

                <p className="card-desc">
                    {item.description.length > 80
                        ? item.description.slice(0, 77).trim() + "..."
                        : item.description}
                </p>
            </Link>

            <div className="card-bottom">
                <p className="card-price">${item.price}</p>

                <button
                    className="card-btn"
                    onClick={() => addCart(item)}
                    type="button">Buy</button>
            </div>
        </div>
    );
};

export default Card;