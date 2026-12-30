document.getElementById("year").textContent = new Date().getFullYear();

// YouTube refuses to play inside a page opened straight from your computer
// (file://, error 153). In that case show the cover image, linked to YouTube.
if (location.protocol === "file:") {
  document.querySelectorAll('iframe[src*="youtube.com/embed/"]').forEach((frame) => {
    const id = new URL(frame.src).pathname.split("/").pop();
    const link = document.createElement("a");
    link.className = "video-cover";
    link.href = `https://www.youtube.com/shorts/${id}`;
    link.target = "_blank";
    link.rel = "noopener";
    link.setAttribute("aria-label", `${frame.title}: watch on YouTube`);
    link.innerHTML = `<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt=""><span>▶ Watch on YouTube</span>`;
    frame.replaceWith(link);
  });
}
