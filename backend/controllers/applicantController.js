const pool = require('../config/db');

const getProfile = async (req, res) => {
  try {
    const userRes = await pool.query('SELECT id, name, email, phone, created_at FROM users WHERE id = $1', [req.user.id]);
    if (userRes.rows.length === 0) return res.status(404).json({ message: 'User not found' });
    res.json(userRes.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, phone } = req.body;
    const result = await pool.query(
      'UPDATE users SET name = $1, phone = $2 WHERE id = $3 RETURNING id, name, email, phone',
      [name, phone, req.user.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: 'User not found' });
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getAllApplicants = async (req, res) => {
  try {
    const query = `
      SELECT u.id, u.name, u.email, u.phone, u.created_at, COUNT(a.id) as applications_count 
      FROM users u 
      LEFT JOIN applications a ON u.id = a.applicant_id 
      WHERE u.role = 'applicant' 
      GROUP BY u.id 
      ORDER BY u.created_at DESC
    `;
    const applicants = await pool.query(query);
    res.json(applicants.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getProfile, updateProfile, getAllApplicants };
