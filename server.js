import express from 'express';
import pool, { initializeDatabase } from './db.js';

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());

// Habilitar CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  next();
});

// GET all characters
app.get('/api/characters', async (req, res) => {
  try {
    const limit = req.query.limit || null;
    const connection = await pool.getConnection();
    
    let query = 'SELECT * FROM characters';
    let params = [];
    
    if (limit) {
      query += ' LIMIT ?';
      params.push(parseInt(limit));
    }
    
    const [characters] = await connection.execute(query, params);
    connection.release();
    
    res.json({
      items: characters
    });
  } catch (error) {
    console.error('Error fetching characters:', error);
    res.status(500).json({ error: 'Failed to fetch characters' });
  }
});

// GET single character by ID
app.get('/api/characters/:id', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [characters] = await connection.execute(
      'SELECT * FROM characters WHERE id = ?',
      [parseInt(req.params.id)]
    );
    connection.release();
    
    if (characters.length === 0) {
      return res.status(404).json({ error: 'Character not found' });
    }
    
    res.json(characters[0]);
  } catch (error) {
    console.error('Error fetching character:', error);
    res.status(500).json({ error: 'Failed to fetch character' });
  }
});

// POST create new character
app.post('/api/characters', async (req, res) => {
  try {
    const { name, image, race, gender, ki, description } = req.body;
    
    if (!name) {
      return res.status(400).json({ error: 'Name is required' });
    }
    
    const connection = await pool.getConnection();
    const [result] = await connection.execute(
      'INSERT INTO characters (name, image, race, gender, ki, description) VALUES (?, ?, ?, ?, ?, ?)',
      [name, image || '', race || '', gender || '', ki || '', description || '']
    );
    connection.release();
    
    const newCharacter = {
      id: result.insertId,
      name,
      image: image || '',
      race: race || '',
      gender: gender || '',
      ki: ki || '',
      description: description || ''
    };
    
    res.status(201).json(newCharacter);
  } catch (error) {
    console.error('Error creating character:', error);
    res.status(500).json({ error: 'Failed to create character' });
  }
});

// PUT update character
app.put('/api/characters/:id', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    
    // Verificar que el personaje existe
    const [existing] = await connection.execute(
      'SELECT * FROM characters WHERE id = ?',
      [parseInt(req.params.id)]
    );
    
    if (existing.length === 0) {
      connection.release();
      return res.status(404).json({ error: 'Character not found' });
    }
    
    const character = existing[0];
    const { name, image, race, gender, ki, description } = req.body;
    
    await connection.execute(
      'UPDATE characters SET name = ?, image = ?, race = ?, gender = ?, ki = ?, description = ? WHERE id = ?',
      [
        name !== undefined ? name : character.name,
        image !== undefined ? image : character.image,
        race !== undefined ? race : character.race,
        gender !== undefined ? gender : character.gender,
        ki !== undefined ? ki : character.ki,
        description !== undefined ? description : character.description,
        parseInt(req.params.id)
      ]
    );
    
    connection.release();
    
    const updatedCharacter = {
      id: character.id,
      name: name !== undefined ? name : character.name,
      image: image !== undefined ? image : character.image,
      race: race !== undefined ? race : character.race,
      gender: gender !== undefined ? gender : character.gender,
      ki: ki !== undefined ? ki : character.ki,
      description: description !== undefined ? description : character.description
    };
    
    res.json(updatedCharacter);
  } catch (error) {
    console.error('Error updating character:', error);
    res.status(500).json({ error: 'Failed to update character' });
  }
});

// DELETE character
app.delete('/api/characters/:id', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    
    // Obtener el personaje antes de eliminar
    const [existing] = await connection.execute(
      'SELECT * FROM characters WHERE id = ?',
      [parseInt(req.params.id)]
    );
    
    if (existing.length === 0) {
      connection.release();
      return res.status(404).json({ error: 'Character not found' });
    }
    
    const deletedCharacter = existing[0];
    
    await connection.execute(
      'DELETE FROM characters WHERE id = ?',
      [parseInt(req.params.id)]
    );
    
    connection.release();
    
    res.json({ 
      message: 'Character deleted successfully', 
      character: deletedCharacter 
    });
  } catch (error) {
    console.error('Error deleting character:', error);
    res.status(500).json({ error: 'Failed to delete character' });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'API running' });
});

// Iniciar servidor
const startServer = async () => {
  try {
    console.log('Conectando a MySQL...');
    await initializeDatabase();
    
    app.listen(PORT, () => {
      console.log(`\n✓ Dragon Ball API running on http://localhost:${PORT}`);
      console.log('\nEndpoints disponibles:');
      console.log(`  GET    /api/characters - Get all characters`);
      console.log(`  GET    /api/characters/:id - Get single character`);
      console.log(`  POST   /api/characters - Create new character`);
      console.log(`  PUT    /api/characters/:id - Update character`);
      console.log(`  DELETE /api/characters/:id - Delete character`);
      console.log(`  GET    /health - Health check\n`);
    });
  } catch (error) {
    console.error('Error iniciando servidor:', error);
    process.exit(1);
  }
};

startServer();
