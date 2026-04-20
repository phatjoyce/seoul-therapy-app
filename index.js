const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// GET all therapists
app.get('/therapists', async (req, res) => {
  const { data, error } = await supabase
    .from('therapists')
    .select('*');
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// GET single therapist by ID
app.get('/therapists/:id', async (req, res) => {
  const { data, error } = await supabase
    .from('therapists')
    .select('*')
    .eq('id', req.params.id)
    .single();
  if (error) return res.status(404).json({ error: 'Therapist not found' });
  res.json(data);
});

// POST book an appointment
app.post('/appointments', async (req, res) => {
  const { patient_name, patient_email, therapist_id, date, time, notes } = req.body;
  const { data, error } = await supabase
    .from('appointments')
    .insert([{ patient_name, patient_email, therapist_id, date, time, notes, status: 'confirmed' }])
    .select();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data[0]);
});

// GET all appointments for a patient by email
app.get('/appointments/:email', async (req, res) => {
  const { data, error } = await supabase
    .from('appointments')
    .select('*')
    .eq('patient_email', req.params.email);
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Seoul Therapy API running on port ${PORT}`));