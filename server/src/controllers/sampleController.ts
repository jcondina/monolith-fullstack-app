export class SampleController {
    public async getSamples(req, res) {
        try {
            // Logic to fetch samples from the database
            const samples = await req.app.get('db').query('SELECT * FROM samples');
            res.status(200).json(samples);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching samples', error });
        }
    }

    public async getSampleById(req, res) {
        const { id } = req.params;
        try {
            // Logic to fetch a single sample by ID from the database
            const sample = await req.app.get('db').query('SELECT * FROM samples WHERE id = ?', [id]);
            if (sample.length === 0) {
                return res.status(404).json({ message: 'Sample not found' });
            }
            res.status(200).json(sample[0]);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching sample', error });
        }
    }

    public async createSample(req, res) {
        const { name, description } = req.body;
        try {
            // Logic to create a new sample in the database
            const newSample = await req.app.get('db').query('INSERT INTO samples (name, description) VALUES (?, ?)', [name, description]);
            res.status(201).json({ message: 'Sample created', sampleId: newSample.insertId });
        } catch (error) {
            res.status(500).json({ message: 'Error creating sample', error });
        }
    }

    public async updateSample(req, res) {
        const { id } = req.params;
        const { name, description } = req.body;
        try {
            // Logic to update an existing sample in the database
            await req.app.get('db').query('UPDATE samples SET name = ?, description = ? WHERE id = ?', [name, description, id]);
            res.status(200).json({ message: 'Sample updated' });
        } catch (error) {
            res.status(500).json({ message: 'Error updating sample', error });
        }
    }

    public async deleteSample(req, res) {
        const { id } = req.params;
        try {
            // Logic to delete a sample from the database
            await req.app.get('db').query('DELETE FROM samples WHERE id = ?', [id]);
            res.status(200).json({ message: 'Sample deleted' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting sample', error });
        }
    }
}