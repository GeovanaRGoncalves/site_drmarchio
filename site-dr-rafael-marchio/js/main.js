// Mantém todos os vídeos sempre mutados e permite pausar/retomar ao clicar
document.querySelectorAll('.video-box video').forEach((video) => {
  video.muted = true;
  video.volume = 0;

  // Bloqueia qualquer tentativa de ativar som ou alterar o volume
  video.addEventListener('volumechange', () => {
    if (!video.muted || video.volume > 0) {
      video.muted = true;
      video.volume = 0;
    }
  });

  // Garante o início automático assim que possível
  video.play().catch(() => {});

  // Alterna entre pausar e retomar ao clicar no vídeo
  video.style.cursor = 'pointer';
  video.addEventListener('click', () => {
    if (video.paused) {
      video.muted = true;
      video.volume = 0;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  });
});