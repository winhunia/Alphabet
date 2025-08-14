
/**
 * Alphabet Slides
 * Route letters with hash: #a, #e, #i, #o, #u, #wh, etc.
 * Configure your content in LETTERS below.
 */
const LETTERS = [
  {
    id: "a",
    label: "A",
    letterAudio: "assets/audio/letters/a.mp3",
    image: "assets/img/letters/a.jpg",
    word: "aroha",
    wordDesc: "love, compassion",
    wordAudio: "assets/audio/words/aroha.mp3"
  },
  {
    id: "e",
    label: "E",
    letterAudio: "assets/audio/letters/e.mp3",
    image: "assets/img/letters/e.jpg",
    word: "ewa",
    wordDesc: "nine (loan/alt. usage)",
    wordAudio: "assets/audio/words/ewa.mp3"
  },
  {
    id: "i",
    label: "I",
    letterAudio: "assets/audio/letters/i.mp3",
    image: "assets/img/letters/i.jpg",
    word: "ika",
    wordDesc: "fish",
    wordAudio: "assets/audio/words/ika.mp3"
  },
  {
    id: "o",
    label: "O",
    letterAudio: "assets/audio/letters/o.mp3",
    image: "assets/img/letters/o.jpg",
    word: "one",
    wordDesc: "sand / earth",
    wordAudio: "assets/audio/words/one.mp3"
  },
  {
    id: "u",
    label: "U",
    letterAudio: "assets/audio/letters/u.mp3",
    image: "assets/img/letters/u.jpg",
    word: "umo",
    wordDesc: "oven (traditional)",
    wordAudio: "assets/audio/words/umo.mp3"
  }
  // add more: { id:"wh", label:"Wh", ... }
];

(function(){
  const $ = sel => document.querySelector(sel);
  const player = new Audio(); player.preload = "metadata";

  function getIndexFromHash(){
    const h = (location.hash || '').replace('#','').toLowerCase();
    const idx = LETTERS.findIndex(x => x.id.toLowerCase() === h);
    return idx >= 0 ? idx : 0;
  }
  function setHashByIndex(i){
    location.hash = LETTERS[i].id;
  }

  function render(i){
    const item = LETTERS[i];
    $('.big-letter').textContent = item.label;
    $('.tile-letter .play').onclick = async () => {
      try { await play(item.letterAudio); } catch(e){ alert('Letter audio failed'); }
    };

    const img = $('.tile-image img');
    img.alt = item.label;
    img.src = item.image || 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><rect fill="%23e9f2f2" width="600" height="600"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="56" fill="%2300686b">${item.label}</text></svg>`);

    $('.word').textContent = item.word || '';
    $('.desc').textContent = item.wordDesc || '';
    $('.tile-word .play').onclick = async () => {
      try { await play(item.wordAudio); } catch(e){ alert('Word audio failed'); }
    };

    // header title
    $('.title .cur').textContent = item.label;
    $('.title .total').textContent = LETTERS.length;
    $('.title .num').textContent = (i+1);

    // prev/next availability
    $('.prev').disabled = (i === 0);
    $('.next').disabled = (i === LETTERS.length - 1);
  }

  async function play(src){
    if (!src) throw new Error("No src");
    player.src = src;
    await player.play();
  }

  // navigation
  let index = getIndexFromHash();
  render(index);

  window.addEventListener('hashchange', () => {
    index = getIndexFromHash();
    render(index);
  });

  $('.prev').addEventListener('click', () => {
    if (index > 0){ index--; setHashByIndex(index); render(index); }
  });
  $('.next').addEventListener('click', () => {
    if (index < LETTERS.length-1){ index++; setHashByIndex(index); render(index); }
  });

  // keyboard arrows
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') $('.prev').click();
    if (e.key === 'ArrowRight') $('.next').click();
    if (e.key.toLowerCase() === 'l') $('.tile-letter .play').click();
    if (e.key.toLowerCase() === 'w') $('.tile-word .play').click();
  });
})();
