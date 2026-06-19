const db = require("../config/db");

const getDashboardAnalytics = (req, res) => {

  const analyticsSql = `
    SELECT
      COUNT(*) AS total,
      SUM(CASE WHEN status='Active' THEN 1 ELSE 0 END) AS active,
      SUM(CASE WHEN status='Completed' THEN 1 ELSE 0 END) AS completed,
      SUM(CASE WHEN status='Pending' THEN 1 ELSE 0 END) AS pending
    FROM records
  `;

  const categorySql = `
    SELECT
      c.category_name,
      COUNT(r.id) AS count
    FROM records r
    INNER JOIN categories c
      ON r.category_id = c.id
    GROUP BY c.category_name
    ORDER BY count DESC
  `;

  db.query(analyticsSql, (err, analyticsResult) => {

    if (err) {
      return res.status(500).json({
        success: false,
        message: err.message
      });
    }

    db.query(categorySql, (err2, categoryResult) => {

      if (err2) {
        return res.status(500).json({
          success: false,
          message: err2.message
        });
      }

      const row = analyticsResult[0];

      const categories = {};

      categoryResult.forEach(item => {
        categories[item.category_name] = Number(item.count);
      });

      res.json({
        success: true,
        data: {
          total: Number(row.total || 0),
          active: Number(row.active || 0),
          completed: Number(row.completed || 0),
          pending: Number(row.pending || 0),
          categories
        }
      });

    });

  });

};

module.exports = {
  getDashboardAnalytics
};