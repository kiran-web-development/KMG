document.querySelectorAll('.like-button').forEach(button => {
  button.addEventListener('click', () => {
      const id = button.getAttribute('data-id');
      fetch(`/like/${id}`, { method: 'POST' });
  });
});

document.querySelectorAll('.download-button').forEach(button => {
  button.addEventListener('click', () => {
      const id = button.getAttribute('data-id');
      fetch(`/download/${id}`)
          .then(response => response.blob())
          .then(blob => {
              const url = window.URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.style.display = 'none';
              a.href = url;
              a.download = `image_${id}.jpg`;
              document.body.appendChild(a);
              a.click();
              window.URL.revokeObjectURL(url);
          });
  });
});