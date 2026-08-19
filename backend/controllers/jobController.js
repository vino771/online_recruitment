const pool = require('../config/db');

const getJobs = async (req, res) => {
  try {
    const { search, location, employment_type } = req.query;
    let query = 'SELECT * FROM jobs WHERE 1=1';
    const params = [];
    
    if (search) {
      params.push(`%${search}%`);
      query += ` AND (title ILIKE $${params.length} OR company ILIKE $${params.length})`;
    }
    if (location) {
      params.push(`%${location}%`);
      query += ` AND location ILIKE $${params.length}`;
    }
    if (employment_type) {
      params.push(employment_type);
      query += ` AND employment_type = $${params.length}`;
    }
    
    query += ' ORDER BY created_at DESC';
    const jobs = await pool.query(query, params);
    res.json(jobs.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getJob = async (req, res) => {
  try {
    const job = await pool.query('SELECT * FROM jobs WHERE id = $1', [req.params.id]);
    if (job.rows.length === 0) return res.status(404).json({ message: 'Job not found' });
    res.json(job.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const createJob = async (req, res) => {
  try {
    const { title, company, location, employment_type, description, requirements, salary, deadline } = req.body;
    const result = await pool.query(
      'INSERT INTO jobs (title, company, location, employment_type, description, requirements, salary, deadline) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [title, company, location, employment_type, description, requirements, salary, deadline]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const updateJob = async (req, res) => {
  try {
    const { title, company, location, employment_type, description, requirements, salary, deadline } = req.body;
    const result = await pool.query(
      `UPDATE jobs SET title=$1, company=$2, location=$3, employment_type=$4, description=$5, requirements=$6, salary=$7, deadline=$8, updated_at=CURRENT_TIMESTAMP WHERE id=$9 RETURNING *`,
      [title, company, location, employment_type, description, requirements, salary, deadline, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: 'Job not found' });
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteJob = async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM jobs WHERE id = $1 RETURNING *', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ message: 'Job not found' });
    res.json({ message: 'Job deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getJobs, getJob, createJob, updateJob, deleteJob };
