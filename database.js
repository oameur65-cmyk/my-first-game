/*
  database.js - connects the game to a free Firebase Realtime Database.
  Paste your database URL between the quotes below, then upload this file
  next to index.html on GitHub.
*/
var DB_URL = "https://perfecto-trivia-default-rtdb.firebaseio.com";

var GameDB = (function () {
  function ready() {
    return /^https:\/\/[^\s]+$/.test(DB_URL);
  }
  function request(path, method, body) {
    return fetch(DB_URL.replace(/\/+$/, "") + path, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body)
    }).then(function (r) {
      if (!r.ok) throw new Error("Database error " + r.status);
      return r.json();
    });
  }
  return {
    ready: ready,
    /* Saves one finished game. rec = {name, category, correct, total, playedAt, answers} */
    saveGame: function (rec) {
      var summary = {
        name: rec.name,
        category: rec.category,
        correct: rec.correct,
        total: rec.total,
        points: rec.points,
        maxPoints: rec.maxPoints,
        playedAt: rec.playedAt
      };
      return request("/games.json", "POST", summary).then(function (res) {
        var id = res.name;
        /* the detailed answers are kept in a separate, private list */
        return request("/answers/" + id + ".json", "PUT", rec.answers).then(
          function () { return id; },
          function () { return id; }
        );
      });
    },
    /* Returns every saved game as an array of {id, name, category, correct, total, playedAt} */
    loadGames: function () {
      return request("/games.json", "GET").then(function (data) {
        return Object.keys(data || {}).map(function (k) {
          var g = data[k];
          g.id = k;
          return g;
        });
      });
    }
  };
})();
