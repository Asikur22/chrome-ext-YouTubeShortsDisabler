// Function to redirect Shorts to Watch URL
function checkAndRedirect() {
  if (location.pathname.startsWith('/shorts/')) {
    const videoId = location.pathname.split('/shorts/')[1];
    if (videoId) {
      const newUrl = location.protocol + '//' + location.host + '/watch?v=' + videoId;
      location.replace(newUrl);
    }
  }
}

// Initial check
checkAndRedirect();

// Observer to handle SPA navigation (YouTube is a Single Page App)
const observer = new MutationObserver(() => {
    checkAndRedirect();
    
    // Explicitly removing elements if CSS misses them dynamic loads (optional extra safety)
    const elementsToRemove = document.querySelectorAll('ytd-rich-shelf-renderer[is-shorts], ytd-reel-shelf-renderer, a[title="Shorts"]');
    elementsToRemove.forEach(el => el.style.setProperty('display', 'none', 'important'));
});

observer.observe(document, {
  subtree: true,
  childList: true
});

// Also listen to specific YouTube navigation events if possible, or popstate
window.addEventListener('yt-navigate-start', checkAndRedirect);
window.addEventListener('popstate', checkAndRedirect);
