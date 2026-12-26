const battleLog = document.getElementById('battle-log');
const mentorBox = document.getElementById('mentor-box');

let aiMemory = JSON.parse(localStorage.getItem('cyber_arena_mem')) || {
  astreusScore: 0,
  nyxarScore: 0,
  patchedVulns: new Array(),
  learnedTricks: new Array()
};

const scenarios = new Array(
  {
    id: 'xss_text',
    name: 'XSS-інʼєкція через текстове поле',
    attackDesc: 'Ніксар пробує вставити прихований <script> у пост сайту.',
    defenseDesc: 'Астрей вмикає санітизацію HTML (екранування тегів < та >).',
    mentorLesson: 'УРОК XSS: Ніколи не вставляй текст користувача через innerHTML. Використовуй textContent, щоб браузер сприймав код як звичайні літери.'
  },
  {
    id: 'file_spoof',
    name: 'Підміна розширення файлу (Double Extension)',
    attackDesc: 'Ніксар завантажує файл payload.jpg.js під виглядом фото.',
    defenseDesc: 'Астрей впроваджує перевірку MIME-типу та білий список форматів.',
    mentorLesson: 'УРОК ФАЙЛІВ: Перевіряти лише назву файлу небезпечно. Завжди звіряй реальний file.type (MIME) та обмежуй розмір завантаження.'
  },
  {
    id: 'flood_spam',
    name: 'DDoS / Флуд-атака на форму публікації',
    attackDesc: 'Ніксар відправляє 500 запитів за секунду, щоб покласти сайт.',
    defenseDesc: 'Астрей активує Rate Limiting (затримка 3 секунди між постами).',
    mentorLesson: 'УРОК RATE LIMIT: Без ліміту запитів бот може перевантажити сервер. Додавай таймер кулдауну або капчу на форми.'
  }
);
function saveMemory() {
  localStorage.setItem('cyber_arena_mem', JSON.stringify(aiMemory));
  document.querySelector('.blue-score').textContent = '🛡️ ' + aiMemory.astreusScore;
  document.querySelector('.red-score').textContent = '⚔️ ' + aiMemory.nyxarScore;
}

function logEvent(htmlText, targetBox) {
  const line = document.createElement('div');
  line.style.marginBottom = '8px';
  line.innerHTML = htmlText;
  targetBox.prepend(line);
}

document.getElementById('btn-defend').addEventListener('click', function() {
  const unpatched = scenarios.filter(function(s) {
    return aiMemory.patchedVulns.indexOf(s.id) === -1;
  });

  if (unpatched.length === 0) {
    logEvent('<span style="color:#00f0ff">🛡️ АСТРЕЙ:</span> Усі відомі вектори закриті! Периметр під 100% контролем.', battleLog);
    return;
  }

  const target = unpatched.at(0);
  aiMemory.patchedVulns.push(target.id);
  aiMemory.astreusScore += 1;
  document.getElementById('astreus-status').textContent = 'Патч: ' + target.id;

  logEvent('<span style="color:#00f0ff">🛡️ АСТРЕЙ:</span> ' + target.defenseDesc, battleLog);
  logEvent('<span style="color:#38bdf8">📘 НАСТАВНИК (Захист):</span> ' + target.mentorLesson, mentorBox);
  saveMemory();
});
document.getElementById('btn-attack').addEventListener('click', function() {
  const target = scenarios.find(function(s) {
    return aiMemory.patchedVulns.indexOf(s.id) === -1;
  });

  if (!target) {
    document.getElementById('nyxar-status').textContent = 'Пошук 0-day...';
    logEvent('<span style="color:#ff2a6d">⚔️ НІКСАР:</span> Астрей закрив усі базові діри. Готую складний обхід...', battleLog);
    return;
  }

  aiMemory.nyxarScore += 1;
  if (aiMemory.learnedTricks.indexOf(target.id) === -1) {
    aiMemory.learnedTricks.push(target.id);
  }
  document.getElementById('nyxar-status').textContent = 'Пробито: ' + target.id;

  logEvent('<span style="color:#ff2a6d">⚔️ НІКСАР:</span> ' + target.attackDesc + ' <b>[ПРОБИТО!]</b>', battleLog);
  logEvent('<span style="color:#f43f5e">📕 НАСТАВНИК (Атака):</span> Ніксар знайшов діру: ' + target.name + '. Натисни «Хід Астрея», щоб закрити її!', mentorBox);
  saveMemory();
});

document.getElementById('btn-clear-mem').addEventListener('click', function() {
  localStorage.removeItem('cyber_arena_mem');
  location.reload();
});

saveMemory();
