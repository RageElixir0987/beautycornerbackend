import express from "express";
import { isAuthenticated, isAdmin } from "../middleware/isAuthenicated.js";
import { multipleUpload } from "../middleware/multer.js";
import {
    addProduct,
    getAllProduct,
    deleteProduct,
    updateProduct,
    addOrUpdateProductReview,
    deleteProductReview,
} from "../controllers/productContoller.js";

const router = express.Router();

router.post("/add", isAuthenticated, isAdmin, multipleUpload, addProduct);
router.get("/getallproducts", getAllProduct);
router.delete("/delete/:productId", isAuthenticated, isAdmin, deleteProduct);
router.put("/update/:productId", isAuthenticated, isAdmin, multipleUpload, updateProduct);

router.post("/:productId/review", isAuthenticated, addOrUpdateProductReview);
router.delete("/:productId/review", isAuthenticated, deleteProductReview);

export default router;