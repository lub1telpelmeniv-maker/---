const navButtons = document.querySelectorAll('.nav-btn');
const screens = document.querySelectorAll('.screen');

navButtons.forEach(function(btn) {
  btn.addEventListener('click', function() {
    navButtons.forEach(function(b) { b.classList.remove('active'); });
    screens.forEach(function(s) { s.classList.remove('active'); });
    btn.classList.add('active');
    const targetId = btn.getAttribute('data-target');
    document.getElementById(targetId).classList.add('active');
  });
});

window.siteState = {
  shields: new Array('Базова перевірка тексту'),
  posts: new Array(),
  compromised: false
};
const btnPost = document.getElementById('btn-post');
const siteFeed = document.getElementById('site-feed');

btnPost.addEventListener('click', function() {
  const textInput = document.getElementById('site-text');
  const fileInput = document.getElementById('site-media');
  const textVal = textInput.value.trim();
  const file = fileInput.files.item(0);

  if (!textVal && !file) return;

  const postDiv = document.createElement('div');
  postDiv.style.borderBottom = '1px solid #1e293b';
  postDiv.style.padding = '8px 0';

  if (textVal) {
    const p = document.createElement('p');
    p.textContent = '💬 ' + textVal;
    postDiv.appendChild(p);
  }

  if (file) {
    const url = URL.createObjectURL(file);
    if (file.type.startsWith('image/')) {
      const img = document.createElement('img');
      img.src = url;
      img.style.maxWidth = '100%';
      img.style.borderRadius = '8px';
      postDiv.appendChild(img);
    } else if (file.type.startsWith('video/')) {
      const vid = document.createElement('video');
      vid.src = url;
      vid.controls = true;
      vid.style.maxWidth = '100%';
      postDiv.appendChild(vid);
    } else {
      const fTag = document.createElement('p');
      fTag.textContent = '📎 Файл: ' + file.name;
      postDiv.appendChild(fTag);
    }
  }

  siteFeed.prepend(postDiv);
  window.siteState.posts.push({ text: textVal, fileName: file ? file.name : '' });
  textInput.value = '';
  fileInput.value = '';
});
