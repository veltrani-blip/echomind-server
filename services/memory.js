const db = require("../db");

/*
Função: criar nova sessão
*/
function createSession() {
  return new Promise((resolve, reject) => {
    db.run(
      "INSERT INTO sessions DEFAULT VALUES",
      function (err) {
        if (err) return reject(err);
        resolve(this.lastID);
      }
    );
  });
}

/*
Função: garantir que a sessão exista
*/
async function ensureSession(sessionId) {

  if (sessionId) {
    return sessionId;
  }

  const newSessionId = await createSession();

  return newSessionId;
}

/*
Salvar mensagem
*/
function saveMessage(sessionId, role, content) {

  return new Promise((resolve, reject) => {

    db.run(
      `INSERT INTO messages (session_id, role, content)
       VALUES (?, ?, ?)`,
      [sessionId, role, content],
      (err) => {

        if (err) return reject(err);

        resolve();

      }
    );

  });

}

/*
Buscar histórico
*/
function getMessagesBySession(sessionId, limit = 20) {

  return new Promise((resolve, reject) => {

    db.all(
      `
      SELECT role, content
      FROM messages
      WHERE session_id = ?
      ORDER BY id DESC
      LIMIT ?
      `,
      [sessionId, limit],
      (err, rows) => {

        if (err) return reject(err);

        resolve(rows.reverse());

      }
    );

  });

}

module.exports = {
  ensureSession,
  saveMessage,
  getMessagesBySession
};