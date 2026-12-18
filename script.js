/* ===== 1. MOBILE MENU: show or hide the menu on small screens ===== */
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', function () {
  const isOpen = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', isOpen);
});

// Close the menu after a link is clicked
nav.addEventListener('click', function (event) {
  if (event.target.tagName === 'A') {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
});


/* ===== 2. ITEM SORTER: "Which bin does it go in?" ===== */

// The three bins. To change a message, edit the text here.
const bins = {
  wet: {
    title: 'Wet waste bin',
    tip: 'Food and garden waste. It can be turned into compost.'
  },
  dry: {
    title: 'Dry waste bin',
    tip: 'Keep it clean and dry so it can be recycled.'
  },
  special: {
    title: 'Special waste (collection point)',
    tip: 'Do not put this in the normal bin. Give it to a collection point.'
  }
};

// The items. To add a new item, add one more line: { name: '...', bin: 'wet' | 'dry' | 'special' }
const items = [
  { name: 'Banana peel',        bin: 'wet' },
  { name: 'Leftover food',      bin: 'wet' },
  { name: 'Tea leaves',         bin: 'wet' },
  { name: 'Newspaper',          bin: 'dry' },
  { name: 'Cardboard box',      bin: 'dry' },
  { name: 'Plastic bottle',     bin: 'dry' },
  { name: 'Glass jar',          bin: 'dry' },
  { name: 'Metal can',          bin: 'dry' },
  { name: 'Used battery',       bin: 'special' },
  { name: 'Old phone charger',  bin: 'special' },
  { name: 'Tube light',         bin: 'special' },
  { name: 'Expired medicine',   bin: 'special' }
];

const itemsBox = document.getElementById('items');
const resultBox = document.getElementById('result');

// Make one button for every item
items.forEach(function (item) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'item-btn';
  button.textContent = item.name;

  button.addEventListener('click', function () {
    // Remove the highlight from all buttons, then highlight this one
    document.querySelectorAll('.item-btn').forEach(function (b) {
      b.classList.remove('active');
    });
    button.classList.add('active');

    // Show the answer
    const bin = bins[item.bin];
    resultBox.className = 'result ' + item.bin;
    resultBox.innerHTML = '<h3>' + item.name + ' goes in: ' + bin.title + '</h3><p>' + bin.tip + '</p>';
  });

  itemsBox.appendChild(button);
});


/* ===== 3. HABIT CHECKLIST: count the ticked boxes ===== */
const boxes = document.querySelectorAll('#habits-form input[type="checkbox"]');
const score = document.getElementById('habitScore');

function updateScore() {
  let count = 0;
  boxes.forEach(function (box) {
    if (box.checked) count++;
  });

  if (count === boxes.length) {
    score.textContent = 'All 5 habits ticked. Great work!';
  } else {
    score.textContent = count + ' of ' + boxes.length + ' habits ticked.';
  }
}

boxes.forEach(function (box) {
  box.addEventListener('change', updateScore);
});
