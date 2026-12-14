import mongoose from "mongoose";

const variantSchema = new mongoose.Schema(
    {
        color: { type: String, required: true, trim: true },
        size: { type: String, required: true, trim: true },
        price: { type: Number, default: null },
        discountedPrice: { type: Number, default: null },
        stock: { type: Number, default: 0 },
    },
    { _id: true }
);

const reviewSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        userName: {
            type: String,
            required: true,
            trim: true,
        },
        rating: {
            type: Number,
            required: true,
            min: 1,
            max: 5,
        },
        comment: {
            type: String,
            required: true,
            trim: true,
            maxlength: 1000,
        },
    },
    { timestamps: true }
);

const productSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        },
        productName: { type: String, required: true },
        productDescription: { type: String, required: true },

        productImg: [
            {
                url: { type: String, required: true },
                public_id: { type: String, required: true }
            }
        ],
        productPrice: { type: Number },
        discountedPrice: { type: Number, default: null },
        variants: { type: [variantSchema], default: [] },
        reviews: { type: [reviewSchema], default: [] },
        averageRating: { type: Number, default: 0 },
        numReviews: { type: Number, default: 0 },
        category: { type: String },
        brand: { type: String },
    },
    { timestamps: true }
);

export const Product = mongoose.model("Product", productSchema);