import type { ProductRequest } from "../staff/api/ProductApi";

interface ProductFormProps {
    formData: ProductRequest;
    handleChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => void;
    onSubmit: (e: React.FormEvent) => void;
    categories: { id: string; name: string }[];
    brands: { id: string; name: string }[];
    loading: boolean;
    isEdit: boolean;
}

export default function ProductForm({
                                        formData,
                                        handleChange,
                                        onSubmit,
                                        categories,
                                        brands,
                                        loading,
                                        isEdit
                                    }: ProductFormProps) {
    return (
        <div
            className="card border-0 rounded-4 shadow-lg p-4 p-md-5"
            style={{
                background: "linear-gradient(145deg, #ffffff 0%, #fdfbfb 100%)",
                boxShadow: "0 20px 40px rgba(184, 92, 110, 0.08)"
            }}
        >
            {/* Header Section */}
            <div className="border-bottom pb-3 mb-4">
                <h3 className="fw-bold tracking-wide" style={{ color: "#2c2c2c", fontFamily: "'Playfair Display', serif" }}>
                    {isEdit ? "Edit Product Details" : "Add New Product"}
                </h3>
                <p className="text-muted small mb-0">
                    Provide the necessary details below to showcase your high-end luxury product.
                </p>
            </div>

            <form onSubmit={onSubmit}>
                <div className="row g-4">

                    {/* Product Name */}
                    <div className="col-md-6">
                        <label className="form-label text-uppercase fw-semibold tracking-wider text-muted small">
                            Product Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="form-control rounded-3 py-2 px-3 border-0 bg-light"
                            placeholder="e.g. Velvet Rose Eau de Parfum"
                            style={{ transition: "all 0.3s ease", boxShadow: "inset 0 1px 3px rgba(0,0,0,0.05)" }}
                            required
                        />
                    </div>

                    {/* Product Image */}
                    <div className="col-md-6">
                        <label className="form-label text-uppercase fw-semibold tracking-wider text-muted small">
                            Product Image
                        </label>

                        <div className="position-relative">
                            <input
                                type="file"
                                accept="image/*"
                                className="form-control rounded-3 py-2 px-3 border-0 bg-light"
                                style={{ transition: "all 0.3s ease", boxShadow: "inset 0 1px 3px rgba(0,0,0,0.05)" }}
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (!file) return;

                                    if (!file.type.startsWith("image/")) {
                                        alert("Please select an image file.");
                                        e.target.value = "";
                                        return;
                                    }

                                    const reader = new FileReader();

                                    reader.onloadend = () => {
                                        handleChange({
                                            target: {
                                                name: "productImage",
                                                value: reader.result as string
                                            }
                                        } as React.ChangeEvent<HTMLInputElement>);
                                    };

                                    reader.readAsDataURL(file);
                                }}
                            />
                        </div>

                        {formData.productImage && (
                            <div className="mt-3 d-flex align-items-center gap-3 p-2 rounded-3 bg-light border" style={{ width: "fit-content" }}>
                                <img
                                    src={formData.productImage}
                                    alt="Product preview"
                                    className="shadow-sm"
                                    style={{
                                        width: "90px",
                                        height: "90px",
                                        objectFit: "cover",
                                        borderRadius: "10px",
                                        border: "2px solid #ffffff"
                                    }}
                                />
                                <div className="pe-3">
                                    <span className="badge bg-success bg-opacity-10 text-success rounded-pill px-3 py-1 mb-1 d-inline-block small">
                                        Image Uploaded
                                    </span>
                                    <p className="text-muted mb-0" style={{ fontSize: "0.75rem" }}>Preview available</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Description */}
                    <div className="col-12">
                        <label className="form-label text-uppercase fw-semibold tracking-wider text-muted small">
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            className="form-control rounded-3 p-3 border-0 bg-light"
                            rows={4}
                            placeholder="Craft a compelling description highlighting notes, texture, and benefits..."
                            style={{ transition: "all 0.3s ease", boxShadow: "inset 0 1px 3px rgba(0,0,0,0.05)" }}
                        />
                    </div>

                    {/* Price */}
                    <div className="col-md-4">
                        <label className="form-label text-uppercase fw-semibold tracking-wider text-muted small">
                            Price ($)
                        </label>
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            className="form-control rounded-3 py-2 px-3 border-0 bg-light"
                            min="0"
                            step="0.01"
                            placeholder="0.00"
                            style={{ transition: "all 0.3s ease", boxShadow: "inset 0 1px 3px rgba(0,0,0,0.05)" }}
                            required
                        />
                    </div>

                    {/* Stock Quantity */}
                    <div className="col-md-4">
                        <label className="form-label text-uppercase fw-semibold tracking-wider text-muted small">
                            Stock Quantity
                        </label>
                        <input
                            type="number"
                            name="stock_quantity"
                            value={formData.stock_quantity}
                            onChange={handleChange}
                            className="form-control rounded-3 py-2 px-3 border-0 bg-light"
                            min="0"
                            placeholder="0"
                            style={{ transition: "all 0.3s ease", boxShadow: "inset 0 1px 3px rgba(0,0,0,0.05)" }}
                            required
                        />
                    </div>

                    {/* Expired Date */}
                    <div className="col-md-4">
                        <label className="form-label text-uppercase fw-semibold tracking-wider text-muted small">
                            Expiration Date
                        </label>
                        <input
                            type="date"
                            name="expiredDate"
                            value={formData.expiredDate}
                            onChange={handleChange}
                            className="form-control rounded-3 py-2 px-3 border-0 bg-light text-muted"
                            style={{ transition: "all 0.3s ease", boxShadow: "inset 0 1px 3px rgba(0,0,0,0.05)" }}
                        />
                    </div>

                    {/* Skin Type */}
                    <div className="col-md-4">
                        <label className="form-label text-uppercase fw-semibold tracking-wider text-muted small">
                            Skin Type
                        </label>
                        <select
                            name="skinType"
                            value={formData.skinType}
                            onChange={handleChange}
                            className="form-select rounded-3 py-2 px-3 border-0 bg-light"
                            style={{ transition: "all 0.3s ease", boxShadow: "inset 0 1px 3px rgba(0,0,0,0.05)" }}
                        >
                            <option value="NORMAL">Normal</option>
                            <option value="DRY">Dry</option>
                            <option value="OILY">Oily</option>
                            <option value="COMBINATION">Combination</option>
                            <option value="SENSITIVE">Sensitive</option>
                            <option value="ALL">All Skin Types</option>
                        </select>
                    </div>

                    {/* Stock Status */}
                    <div className="col-md-4">
                        <label className="form-label text-uppercase fw-semibold tracking-wider text-muted small">
                            Stock Status
                        </label>
                        <select
                            name="stockStatus"
                            value={formData.stockStatus}
                            onChange={handleChange}
                            className="form-select rounded-3 py-2 px-3 border-0 bg-light"
                            style={{ transition: "all 0.3s ease", boxShadow: "inset 0 1px 3px rgba(0,0,0,0.05)" }}
                        >
                            <option value="INSTOCK">In Stock</option>
                            <option value="OUT_OF_STOCK">Out of Stock</option>
                        </select>
                    </div>

                    {/* Category */}
                    <div className="col-md-4">
                        <label className="form-label text-uppercase fw-semibold tracking-wider text-muted small">
                            Category
                        </label>
                        <select
                            name="categoryId"
                            value={formData.categoryId}
                            onChange={handleChange}
                            className="form-select rounded-3 py-2 px-3 border-0 bg-light"
                            style={{ transition: "all 0.3s ease", boxShadow: "inset 0 1px 3px rgba(0,0,0,0.05)" }}
                            required
                        >
                            <option value="">Select Category</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Brand */}
                    <div className="col-md-4">
                        <label className="form-label text-uppercase fw-semibold tracking-wider text-muted small">
                            Brand
                        </label>
                        <select
                            name="brandId"
                            value={formData.brandId}
                            onChange={handleChange}
                            className="form-select rounded-3 py-2 px-3 border-0 bg-light"
                            style={{ transition: "all 0.3s ease", boxShadow: "inset 0 1px 3px rgba(0,0,0,0.05)" }}
                            required
                        >
                            <option value="">Select Brand</option>
                            {brands.map((brand) => (
                                <option key={brand.id} value={brand.id}>
                                    {brand.name}
                                </option>
                            ))}
                        </select>
                    </div>

                </div>

                {/* Submit Action */}
                <div className="d-flex justify-content-end align-items-center mt-5 pt-3 border-top">
                    <button
                        type="submit"
                        disabled={loading}
                        className="btn rounded-pill px-5 py-2 text-white fw-semibold shadow-sm"
                        style={{
                            background: "linear-gradient(135deg, #B85C6E 0%, #9E495B 100%)",
                            border: "none",
                            letterSpacing: "0.5px",
                            transition: "all 0.3s ease",
                            cursor: loading ? "not-allowed" : "pointer"
                        }}
                    >
                        {loading
                            ? "Saving..."
                            : isEdit
                                ? "Update Product"
                                : "Create Product"}
                    </button>
                </div>
            </form>
        </div>
    );
}