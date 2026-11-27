(function () {
  'use strict';

  var WORDS = [
    'planet', 'garden', 'bridge', 'window', 'pencil', 'rocket', 'jungle', 'market',
    'basket', 'camera', 'doctor', 'engine', 'flower', 'guitar', 'island', 'ladder',
    'mirror', 'orange', 'pillow', 'river', 'school', 'temple', 'umbrella', 'violin'
  ];

  var MAX_WRONG = 6;

  var wordDisplay = document.getElementById('wordDisplay');
  var wrongCountEl = document.getElementById('wrongCount');
  var missedEl = document.getElementById('missedLetters');
  var messageEl = document.getElementById('message');
  var lettersEl = document.getElementById('letters');
  var newGameBtn = document.getElementById('newGameBtn');

  var word = '';
  var guessed = [];
  var wrong = 0;
  var over = false;

  function overrideWord() {
    try {
      var w = new URLSearchParams(window.location.search).get('word');
      if (w && /^[A-Za-z]{3,12}$/.test(w)) { return w.toLowerCase(); }
    } catch (e) { /* ignore */ }
    return null;
  }

  function pickWord() {
    var fixed = overrideWord();
    if (fixed) { return fixed; }
    return WORDS[Math.floor(Math.random() * WORDS.length)];
  }

  function renderWord() {
    var out = [];
    for (var i = 0; i < word.length; i++) {
      out.push(guessed.indexOf(word[i]) !== -1 ? word[i].toUpperCase() : '_');
    }
    wordDisplay.textContent = out.join(' ');
  }

  function renderStatus() {
    wrongCountEl.textContent = wrong + ' / ' + MAX_WRONG;
    var missed = guessed.filter(function (l) { return word.indexOf(l) === -1; });
    missedEl.textContent = missed.length ? missed.map(function (l) { return l.toUpperCase(); }).join(' ') : 'none';
  }

  function renderButtons() {
    var buttons = lettersEl.querySelectorAll('.letter-btn');
    for (var i = 0; i < buttons.length; i++) {
      var l = buttons[i].getAttribute('data-letter');
      buttons[i].disabled = over || guessed.indexOf(l) !== -1;
    }
  }

  function isWon() {
    for (var i = 0; i < word.length; i++) {
      if (guessed.indexOf(word[i]) === -1) { return false; }
    }
    return true;
  }

  function render() {
    renderWord();
    renderStatus();
    renderButtons();
  }

  function guess(letter) {
    if (over) { return; }
    if (guessed.indexOf(letter) !== -1) { return; }
    guessed.push(letter);

    if (word.indexOf(letter) === -1) {
      wrong++;
    }

    if (isWon()) {
      over = true;
      messageEl.textContent = 'You won! The word was ' + word.toUpperCase() + '.';
      messageEl.className = 'message win';
    } else if (wrong >= MAX_WRONG) {
      over = true;
      guessed = guessed.concat(word.split('').filter(function (l) {
        return guessed.indexOf(l) === -1;
      }));
      messageEl.textContent = 'Game over. The word was ' + word.toUpperCase() + '.';
      messageEl.className = 'message lose';
    }

    render();
  }

  function newGame() {
    word = pickWord();
    guessed = [];
    wrong = 0;
    over = false;
    messageEl.textContent = '';
    messageEl.className = 'message';
    render();
  }

  var alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');
  alphabet.forEach(function (letter) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'letter-btn';
    btn.textContent = letter.toUpperCase();
    btn.setAttribute('data-letter', letter);
    btn.addEventListener('click', function () { guess(letter); });
    lettersEl.appendChild(btn);
  });

  document.addEventListener('keydown', function (event) {
    var k = event.key.toLowerCase();
    if (/^[a-z]$/.test(k)) { guess(k); }
  });

  newGameBtn.addEventListener('click', newGame);

  newGame();
})();
