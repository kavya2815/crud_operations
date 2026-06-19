const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
    getAllRecords,
    getRecordById,
    createRecord,
    updateRecord,
    deleteRecord
} = require("../controllers/recordController");

// ===================================
// PROTECT ALL RECORD ROUTES
// ===================================

router.use(protect);

// ===================================
// GET ALL RECORDS
// ===================================

router.get("/", getAllRecords);

// ===================================
// GET RECORD BY ID
// ===================================

router.get("/:id", getRecordById);

// ===================================
// CREATE RECORD
// ===================================

router.post("/", createRecord);

// ===================================
// UPDATE RECORD
// ===================================

router.put("/:id", updateRecord);

// ===================================
// DELETE RECORD
// ===================================

router.delete("/:id", deleteRecord);

module.exports = router;