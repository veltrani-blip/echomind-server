const db = require("../db");

function run(query, params = []) {
  return new Promise((resolve, reject) => {

    db.run(query, params, function (err) {

      if (err) {
        reject(err);
        return;
      }

      resolve(this);
    });

  });
}

function all(query, params = []) {
  return new Promise((resolve, reject) => {

    db.all(query, params, (err, rows) => {

      if (err) {
        reject(err);
        return;
      }

      resolve(rows);
    });

  });
}

async function ensureSession(sessionId) {

  if (sessionId) {
    return sessionId;
  }

  const result = await run(
    "INSERT INTO sessions DEFAULT VALUES"
  );

  return result.lastID;
}

async function saveMessage(sessionId, role, content) {

  await run(
    `
    INSERT INTO messages (session_id, role, content)
    VALUES (?, ?, ?)
    `,
    [sessionId, role, content]
  );

}

async function getMessagesBySession(sessionId, limit = 20) {

  const rows = await all(
    `
    SELECT role, content
    FROM messages
    WHERE session_id = ?
    ORDER BY id ASC
    LIMIT ?
    `,
    [sessionId, limit]
  );

  return rows;
}

module.exports = {
  ensureSession,
  saveMessage,
  getMessagesBySession
};