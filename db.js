import mysql from 'mysql2/promise';
import { config } from './config.js';

const pool = mysql.createPool({
  host: config.database.host,
  user: config.database.user,
  password: config.database.password,
  database: config.database.database,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Crear la tabla si no existe
export async function initializeDatabase() {
  try {
    const connection = await pool.getConnection();
    
    // Crear tabla de personajes
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS characters (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        image LONGTEXT,
        race VARCHAR(255),
        gender VARCHAR(50),
        ki VARCHAR(255),
        description LONGTEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    
    console.log('✓ Tabla de personajes verificada/creada');
    
    // Insertar personajes por defecto si la tabla está vacía
    const [characters] = await connection.execute('SELECT COUNT(*) as count FROM characters');
    
    if (characters[0].count === 0) {
      const defaultCharacters = [
        ['Goku', 'https://dragonball-api.com/characters/goku_normal.webp', 'Saiyan', 'Male', 'Unlimited', 'The main protagonist of the Dragon Ball franchise. A Saiyan warrior on a quest to become stronger.'],
        ['Vegeta', 'https://dragonball-api.com/characters/vegeta_normal.webp', 'Saiyan', 'Male', '120,000,000', 'Prince of all Saiyans. A powerful warrior who constantly pursues strength and power.'],
        ['Piccolo', 'https://dragonball-api.com/characters/picolo_normal.webp', 'Namekian', 'Male', '200,000', 'A Namekian warrior and important ally. Former enemy turned trusted friend.'],
        ['Gohan', 'https://dragonball-api.com/characters/gohan.webp', 'Saiyan', 'Male', '110,000,000', 'Goku\'s son. A Saiyan with incredible potential who becomes a scholar and protector of Earth.'],
        ['Frieza', 'https://dragonball-api.com/characters/Freezer.webp', 'Frieza Race', 'Male', '120,000,000', 'The main antagonist of the Namek Saga. An intergalactic tyrant seeking immortality.']
      ];
      
      for (const character of defaultCharacters) {
        await connection.execute(
          'INSERT INTO characters (name, image, race, gender, ki, description) VALUES (?, ?, ?, ?, ?, ?)',
          character
        );
      }
      
      console.log('✓ Personajes por defecto insertados');
    }
    
    connection.release();
  } catch (error) {
    console.error('Error inicializando base de datos:', error);
    throw error;
  }
}

export default pool;
