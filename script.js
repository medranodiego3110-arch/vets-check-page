document.getElementById('foto-perro').addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      document.getElementById('preview').src = e.target.result;
      document.getElementById('preview').style.display = 'block';
      document.getElementById('placeholder').style.display = 'none';
    }
    reader.readAsDataURL(file);
  }
});