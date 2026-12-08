// Fills the two smaller players with different videos from the podcast channel.
// The big player holds the channel's upload list; we read the video IDs from it.
window.onYouTubeIframeAPIReady = () => {
  const player = new YT.Player('featured-video', {
    events: {
      onReady: () => {
        let tries = 0;
        const timer = setInterval(() => {
          const ids = player.getPlaylist() || [];
          if (!ids.length && ++tries < 20) return;
          clearInterval(timer);
          const others = [...new Set(ids.slice(1))].filter(id => id !== ids[0]);
          const frames = document.querySelectorAll('[data-more-video]');
          frames.forEach((frame, i) => {
            if (!others[i]) return;
            frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(others[i]);
            frame.hidden = false;
          });
        }, 500);
      },
    },
  });
};
const api = document.createElement('script');
api.src = 'https://www.youtube.com/iframe_api';
document.head.appendChild(api);
