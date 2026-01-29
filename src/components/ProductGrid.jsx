import ProductCard from './ProductCard';
import { useProductFilter } from '../hooks/useProductFilter';
import { categories } from '../data/products';
import './ProductGrid.css';

const ProductGrid = ({ products }) => {
    const {
        filteredProducts,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy
    } = useProductFilter(products);

    return (
        <section className="product-section" id="products">
            <div className="container">
                {/* Section Header */}
                <div className="section-header">
                    <h2 className="section-title">
                        Discover Our <span className="text-gradient">Collection</span>
                    </h2>
                    <p className="section-subtitle">
                        Curated products for the modern lifestyle
                    </p>
                </div>

                {/* Filters */}
                <div className="filters-container">
                    {/* Search */}
                    <div className="search-box">
                        <svg className="search-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM18 18l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        {searchQuery && (
                            <button
                                className="search-clear"
                                onClick={() => setSearchQuery('')}
                                aria-label="Clear search"
                            >
                                ×
                            </button>
                        )}
                    </div>

                    {/* Category Filter */}
                    <div className="filter-group">
                        <label className="filter-label">Category:</label>
                        <div className="category-pills">
                            {categories.map((category) => (
                                <button
                                    key={category.id}
                                    className={`category-pill ${selectedCategory === category.id ? 'active' : ''}`}
                                    onClick={() => setSelectedCategory(category.id)}
                                >
                                    {category.name}
                                    <span className="pill-count">{category.count}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Sort */}
                    <div className="filter-group">
                        <label className="filter-label" htmlFor="sort-select">Sort by:</label>
                        <select
                            id="sort-select"
                            className="sort-select"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="featured">Featured</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="rating">Highest Rated</option>
                            <option value="name">Name: A-Z</option>
                        </select>
                    </div>
                </div>

                {/* Results Count */}
                <div className="results-info">
                    <p className="results-text">
                        Showing <strong>{filteredProducts.length}</strong> of <strong>{products.length}</strong> products
                    </p>
                </div>

                {/* Product Grid */}
                {filteredProducts.length > 0 ? (
                    <div className="product-grid">
                        {filteredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="no-results">
                        <div className="no-results-icon">🔍</div>
                        <h3>No products found</h3>
                        <p>Try adjusting your filters or search query</p>
                        <button
                            className="btn btn-primary"
                            onClick={() => {
                                setSearchQuery('');
                                setSelectedCategory('all');
                            }}
                        >
                            Clear Filters
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default ProductGrid;
