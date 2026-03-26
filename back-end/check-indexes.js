const mysql = require('mysql2/promise');

async function checkIndexes() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Umang#7i74H8',
    database: 'expenses_management_db'
  });

  const [projects] = await connection.execute("SHOW INDEX FROM projects");
  console.log("--- PROJECTS ---", projects.map(i => ({ key: i.Key_name, col: i.Column_name, unique: i.Non_unique === 0 })));

  const [categories] = await connection.execute("SHOW INDEX FROM Categories");
  console.log("\n--- CATEGORIES ---", categories.map(i => ({ key: i.Key_name, col: i.Column_name, unique: i.Non_unique === 0 })));

  const [peoples] = await connection.execute("SHOW INDEX FROM peoples");
  console.log("\n--- PEOPLES ---", peoples.map(i => ({ key: i.Key_name, col: i.Column_name, unique: i.Non_unique === 0 })));

  const [subcategories] = await connection.execute("SHOW INDEX FROM Sub_Categories");
  console.log("\n--- SUBCATEGORIES ---", subcategories.map(i => ({ key: i.Key_name, col: i.Column_name, unique: i.Non_unique === 0 })));

  await connection.end();
}

checkIndexes().catch(console.error);
