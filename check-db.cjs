const Database = require('better-sqlite3');
const db = new Database('./sqlite.db');
const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all();
tables.forEach(t => {
  const cols = db.prepare("PRAGMA table_info(" + t.name + ")").all();
  console.log(t.name + ':', cols.map(c => c.name).join(', '));
});
const count = db.prepare("SELECT COUNT(*) as c FROM testimonials").get();
console.log("\nTestimonials count:", count.c);
const count2 = db.prepare("SELECT COUNT(*) as c FROM admin_users").get();
console.log("Admin users count:", count2.c);
const count3 = db.prepare("SELECT COUNT(*) as c FROM contact_inquiries").get();
console.log("Inquiries count:", count3.c);
