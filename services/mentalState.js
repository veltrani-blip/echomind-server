const stateMemory = {};

function updateMentalState(sessionId, emotion) {

  if (!stateMemory[sessionId]) {
    stateMemory[sessionId] = {
      anxiety: 0,
      sadness: 0,
      loneliness: 0,
      exhaustion: 0
    };
  }

  if (emotion !== "neutral") {
    stateMemory[sessionId][emotion] += 1;
  }

  return stateMemory[sessionId];
}

function getMentalState(sessionId) {
  return stateMemory[sessionId] || {};
}

module.exports = {
  updateMentalState,
  getMentalState
};