// seed.js
const bcrypt = require('bcryptjs');
const db = require('./db');

const insertOrIgnore = (email, hashed, role) => {
  db.get('SELECT id FROM users WHERE email = ?', [email], (err, row) => {
    if (err) return console.error(err);
    if (!row) {
      db.run('INSERT INTO users (email, password, role) VALUES (?, ?, ?)', [email, hashed, role], (e) => {
        if (e) console.error('Insert error:', e.message);
        else console.log(`Inserted ${role}: ${email}`);
      });
    } else {
      console.log(`User already exists: ${email}`);
    }
  });
};

const run = async () => {
  const techPass = bcrypt.hashSync('Password123', 10);
  const dentPass = bcrypt.hashSync('Password123', 10);

  insertOrIgnore('technician@example.com', techPass, 'Technician');
  insertOrIgnore('dentist@example.com', dentPass, 'Dentist');

  console.log('Seeding done (if users were not present).');
  // keep process alive briefly so inserts flush
  setTimeout(() => process.exit(0), 500);
};

run();
