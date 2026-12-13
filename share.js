// Share button: opens the phone's share menu, otherwise copies the page link
(() => {
  const button = document.getElementById("share");
  let timer;
  const say = text => {
    button.textContent = text;
    clearTimeout(timer);
    timer = setTimeout(() => { button.textContent = "Share"; }, 2000);
  };
  button.onclick = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url: location.href });
        return;
      } catch (error) {
        if (error.name === "AbortError") return;   // person closed the menu
      }
    }
    try {
      await navigator.clipboard.writeText(location.href);
      say("Link copied!");
    } catch (error) {
      prompt("Copy this link:", location.href);
    }
  };
})();
