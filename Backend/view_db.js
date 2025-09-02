const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./oralvis.db');

console.log('Connected to the SQLite database.');

// Function to list all tables
function listTables() {
  db.all("SELECT name FROM sqlite_master WHERE type='table'", [], (err, rows) => {
    if (err) {
      console.error('Error listing tables:', err.message);
    } else {
      console.log('Tables in the database:');
      rows.forEach((row) => {
        console.log('- ' + row.name);
      });
    }
  });
}

// Function to view data from a specific table
function viewTableData(tableName) {
  db.all(`SELECT * FROM ${tableName}`, [], (err, rows) => {
    if (err) {
      console.error(`Error querying table ${tableName}:`, err.message);
    } else {
      console.log(`Data from table '${tableName}':`);
      if (rows.length === 0) {
        console.log('No data found in this table.');
      } else {
        console.log(rows);
      }
    }
  });
}

// Function to get table schema
function getTableSchema(tableName) {
  db.all(`PRAGMA table_info(${tableName})`, [], (err, rows) => {
    if (err) {
      console.error(`Error getting schema for table ${tableName}:`, err.message);
    } else {
      console.log(`Schema for table '${tableName}':`);
      rows.forEach((row) => {
        console.log(`- ${row.name} (${row.type})`);
      });
    }
  });
}

// Example usage
listTables();

// Uncomment and modify these lines to view specific table data or schema
// viewTableData('your_table_name');
// getTableSchema('your_table_name');

// Close the database connection
db.close((err) => {
  if (err) {
    console.error('Error closing database:', err.message);
  } else {
    console.log('Database connection closed.');
  }
});
