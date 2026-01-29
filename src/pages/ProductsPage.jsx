import ProductGrid from '../components/ProductGrid';
import { products } from '../data/products';

const ProductsPage = () => {
    return (
        <div style={{ paddingTop: 'var(--space-xl)' }}>
            <ProductGrid products={products} />
        </div>
    );
};

export default ProductsPage;
