const pool = require('../config/db');

const createApplication = async (req, res) => {
  try {
    const { job_id, cover_letter } = req.body;
    if (!job_id) return res.status(400).json({ message: 'Job ID is required' });
    if (!req.file) return res.status(400).json({ message: 'Resume is required' });

    // Check if job exists and not expired
    const jobRes = await pool.query('SELECT * FROM jobs WHERE id = $1', [job_id]);
    if (jobRes.rows.length === 0) return res.status(404).json({ message: 'Job not found' });
    if (new Date(jobRes.rows[0].deadline) < new Date()) {
      return res.status(400).json({ message: 'Job deadline has passed' });
    }

    // Check duplicate
    const duplicateRes = await pool.query('SELECT id FROM applications WHERE applicant_id = $1 AND job_id = $2', [req.user.id, job_id]);
    if (duplicateRes.rows.length > 0) return res.status(400).json({ message: 'You have already applied for this job' });

    const result = await pool.query(
      'INSERT INTO applications (applicant_id, job_id, resume, cover_letter) VALUES ($1, $2, $3, $4) RETURNING *',
      [req.user.id, job_id, req.file.filename, cover_letter]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getMyApplications = async (req, res) => {
  try {
    const query = `
      SELECT a.*, j.title as job_title, j.company as job_company 
      FROM applications a 
      JOIN jobs j ON a.job_id = j.id 
      WHERE a.applicant_id = $1 
      ORDER BY a.applied_at DESC
    `;
    const applications = await pool.query(query, [req.user.id]);
    res.json(applications.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getApplications = async (req, res) => {
  try {
    const query = `
      SELECT a.*, j.title as job_title, j.company as job_company, u.name as applicant_name, u.email as applicant_email 
      FROM applications a 
      JOIN jobs j ON a.job_id = j.id 
      JOIN users u ON a.applicant_id = u.id 
      ORDER BY a.applied_at DESC
    `;
    const applications = await pool.query(query);
    res.json(applications.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getApplication = async (req, res) => {
  try {
    const query = `
      SELECT a.*, j.title as job_title, j.company as job_company, u.name as applicant_name, u.email as applicant_email 
      FROM applications a 
      JOIN jobs j ON a.job_id = j.id 
      JOIN users u ON a.applicant_id = u.id 
      WHERE a.id = $1
    `;
    const application = await pool.query(query, [req.params.id]);
    if (application.rows.length === 0) return res.status(404).json({ message: 'Application not found' });
    
    // Check ownership if not admin
    if (req.user.role !== 'admin' && application.rows[0].applicant_id !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(application.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['Pending', 'Shortlisted', 'Rejected', 'Selected'];
    if (!validStatuses.includes(status)) return res.status(400).json({ message: 'Invalid status' });

    const result = await pool.query(
      'UPDATE applications SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [status, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: 'Application not found' });
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { createApplication, getMyApplications, getApplications, getApplication, updateApplicationStatus };
