import express from 'express';
import { SampleController } from '../controllers/sampleController.ts';

const router = express.Router();
const sampleController = new SampleController();

// Endpoint to get all samples
router.get('/samples', sampleController.getSamples);

// Endpoint to get a sample by ID
router.get('/samples/:id', sampleController.getSampleById);

// Endpoint to create a new sample
router.post('/samples', sampleController.createSample);

// Endpoint to update a sample by ID
router.put('/samples/:id', sampleController.updateSample);

// Endpoint to delete a sample by ID
router.delete('/samples/:id', sampleController.deleteSample);

export default router;