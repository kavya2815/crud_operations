const recordModel = require("../models/recordModel");

// ======================================
// GET ALL RECORDS
// ======================================

const getAllRecords = (req, res) => {

    const filters = {

        id: req.query.id || "",

        search: req.query.search || "",

        status: req.query.status || "",

        category: req.query.category || ""

    };

    recordModel.getAllRecords(filters, (err, results) => {

        if (err) {

            return res.status(500).json({

                success: false,

                message: "Failed to fetch records",

                error: err.message

            });

        }

        return res.status(200).json({

            success: true,

            total: results.length,

            data: results

        });

    });

};

// ======================================
// GET RECORD BY ID
// ======================================

const getRecordById = (req, res) => {

    recordModel.getRecordById(

        req.params.id,

        (err, results) => {

            if (err) {

                return res.status(500).json({

                    success: false,

                    message: err.message

                });

            }

            if (results.length === 0) {

                return res.status(404).json({

                    success: false,

                    message: "Record not found"

                });

            }

            return res.json({

                success: true,

                data: results[0]

            });

        }

    );

};

// ======================================
// CREATE RECORD
// ======================================

const createRecord = (req, res) => {

    recordModel.createRecord(

        req.body,

        (err, result) => {

            if (err) {

                return res.status(500).json({

                    success: false,

                    message: err.message

                });

            }

            return res.status(201).json({

                success: true,

                message: "Record Created Successfully",

                id: result.insertId

            });

        }

    );

};

// ======================================
// UPDATE RECORD
// ======================================

const updateRecord = (req, res) => {

    recordModel.updateRecord(

        req.params.id,

        req.body,

        (err) => {

            if (err) {

                return res.status(500).json({

                    success: false,

                    message: err.message

                });

            }

            return res.json({

                success: true,

                message: "Record Updated Successfully"

            });

        }

    );

};

// ======================================
// DELETE RECORD
// ======================================

const deleteRecord = (req, res) => {

    recordModel.deleteRecord(

        req.params.id,

        (err) => {

            if (err) {

                return res.status(500).json({

                    success: false,

                    message: err.message

                });

            }

            return res.json({

                success: true,

                message: "Record Deleted Successfully"

            });

        }

    );

};

module.exports = {

    getAllRecords,

    getRecordById,

    createRecord,

    updateRecord,

    deleteRecord

};