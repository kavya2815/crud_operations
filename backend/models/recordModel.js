const db = require("../config/db");

// =====================================================
// GET ALL RECORDS
// =====================================================

const getAllRecords = (filters, callback) => {

    let query = `
        SELECT
            records.id,
            users.name AS full_name,
            users.email,
            categories.category_name,
            records.title,
            records.description,
            records.status,
            records.created_at
        FROM records
        INNER JOIN users
            ON records.user_id = users.id
        INNER JOIN categories
            ON records.category_id = categories.id
        WHERE 1=1
    `;

    const values = [];

    // ===========================
    // Search by ID
    // ===========================

    if (filters.id) {
        query += " AND records.id = ? ";
        values.push(filters.id);
    }

    // ===========================
    // Search by Name
    // ===========================

    if (filters.search) {
        query += " AND users.name LIKE ? ";
        values.push(`%${filters.search}%`);
    }

    // ===========================
    // Filter Status
    // ===========================

    if (filters.status) {
        query += " AND records.status = ? ";
        values.push(filters.status);
    }

    // ===========================
    // Filter Category
    // ===========================

    if (filters.category) {
        query += " AND categories.category_name = ? ";
        values.push(filters.category);
    }

    query += " ORDER BY records.id DESC ";

    db.query(query, values, callback);
};

// =====================================================
// GET RECORD BY ID
// =====================================================

const getRecordById = (id, callback) => {

    db.query(
        "SELECT * FROM records WHERE id=?",
        [id],
        callback
    );

};

// =====================================================
// CREATE RECORD
// =====================================================

const createRecord = (data, callback) => {

    db.query(
        `
        INSERT INTO records
        (
            user_id,
            category_id,
            title,
            description,
            status
        )
        VALUES
        (
            ?,?,?,?,?
        )
        `,
        [
            data.user_id,
            data.category_id,
            data.title,
            data.description,
            data.status
        ],
        callback
    );

};

// =====================================================
// UPDATE RECORD
// =====================================================

const updateRecord = (id, data, callback) => {

    db.query(
        `
        UPDATE records
        SET
            user_id=?,
            category_id=?,
            title=?,
            description=?,
            status=?
        WHERE id=?
        `,
        [
            data.user_id,
            data.category_id,
            data.title,
            data.description,
            data.status,
            id
        ],
        callback
    );

};

// =====================================================
// DELETE RECORD
// =====================================================

const deleteRecord = (id, callback) => {

    db.query(
        "DELETE FROM records WHERE id=?",
        [id],
        callback
    );

};

// =====================================================

module.exports = {
    getAllRecords,
    getRecordById,
    createRecord,
    updateRecord,
    deleteRecord
};