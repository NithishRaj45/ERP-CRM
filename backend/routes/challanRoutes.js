const express = require("express");
const router = express.Router();

const {
    createChallan,
    getChallans,
    getChallanById,
    deleteChallan
} = require("../controllers/challanController");

router.post("/", createChallan);
router.get("/", getChallans);
router.get("/:id", getChallanById);
router.delete("/:id", deleteChallan);

module.exports = router;