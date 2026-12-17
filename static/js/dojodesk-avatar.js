/* Edit profile photo: the original app's preview, click and drag-and-drop (profile_edit.html),
   ported 2026-12-17 without inline handlers. Keyboard: Enter or Space on the drop zone opens the picker. */
(function () {
  'use strict';
  var zone = document.getElementById('avatar-drop-zone');
  var input = document.getElementById('avatar-file-input');
  var preview = document.getElementById('avatar-preview');
  var label = document.getElementById('avatar-drop-label');
  if (!zone || !input) { return; }

  function showPreview(file) {
    var reader = new FileReader();
    reader.onload = function (e) {
      preview.src = e.target.result;
      preview.style.display = 'block';
      if (label) { label.textContent = file.name; }
    };
    reader.readAsDataURL(file);
  }

  zone.addEventListener('click', function () { input.click(); });
  zone.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.click(); }
  });
  zone.addEventListener('dragover', function (e) { e.preventDefault(); zone.classList.add('avatar-dz-hover'); });
  zone.addEventListener('dragleave', function () { zone.classList.remove('avatar-dz-hover'); });
  zone.addEventListener('drop', function (e) {
    e.preventDefault();
    zone.classList.remove('avatar-dz-hover');
    var file = e.dataTransfer.files[0];
    if (!file) { return; }
    var dt = new DataTransfer();
    dt.items.add(file);
    input.files = dt.files;
    showPreview(file);
  });
  input.addEventListener('change', function () {
    if (input.files && input.files[0]) { showPreview(input.files[0]); }
  });
}());
