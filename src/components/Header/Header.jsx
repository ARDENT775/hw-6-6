import './header.scss';
import { Link } from 'react-router-dom';
import { useCategoryStore, useCartStore } from '../../store/store';
import Loader from '../Loader/Loader';

const Header = () => {
    const categories = useCategoryStore(s => s.categories);
    const products = useCartStore(s => s.products);
    const loading = useCategoryStore(s => s.loading);

    const totalCount = products.reduce((sum, item) => sum + item.count, 0);
    const displayCount = totalCount > 9 ? "9+" : totalCount;

    if (loading) return <Loader />;

    return (
        <header className="header">
            <div className="container header-container">

                <h1 className="header-logo">
                    <Link to="/">Shop<span>Zone</span></Link>
                </h1>

                <nav className="header-nav">
                    <Link to="/">Home</Link>

                    {categories.map(item => (
                        <Link key={item} to={`/category/${item}`}>
                            {item}
                        </Link>
                    ))}

                    <Link className="cart-btn" to="/cart">
                        Cart
                        {totalCount > 0 && (
                            <span className="cart-count">{displayCount}</span>
                        )}
                    </Link>
                </nav>

            </div>
        </header>
    );
}

export default Header;