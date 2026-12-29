
(function () {
  function getYouTubeEmbedUrl(url) {
    if (!url) return "";
    let videoId = "";
    const liveMatch = url.match(/youtube\.com\/live\/([a-zA-Z0-9_-]{11})/);
    const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
    const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
    if (liveMatch) videoId = liveMatch[1];
    else if (watchMatch) videoId = watchMatch[1];
    else if (shortMatch) videoId = shortMatch[1];
    return videoId ? `https://www.youtube.com/embed/${videoId}?rel=0` : "";
  }

  // index.html કે pages/melavada.html બંને માટે સાચો પાથ
  const isInPages = window.location.pathname.includes("/pages/");
  const dataPath = isInPages ? "../data/events.json" : "data/events.json";
  const imgPrefix = isInPages ? "../" : "";

  fetch(dataPath + "?v=" + Date.now())
    .then((res) => res.json())
    .then((data) => {
      // ૧. YouTube લાઈવ / સત્સંગ વિડિયો બતાવો
      const embedUrl = getYouTubeEmbedUrl(data.youtubeLiveUrl);
      const liveSection = document.getElementById("liveSatsangSection");
      if (embedUrl && liveSection) {
        document.getElementById("liveSatsangFrame").src = embedUrl;
        if (data.youtubeLiveTitle) {
          document.getElementById("liveSatsangTitle").textContent = data.youtubeLiveTitle;
        }
        liveSection.style.display = "block";
      }

      // ૨. આજની તારીખ પ્રમાણે આગામી મેળાવડો શોધો
      const events = Array.isArray(data.events) ? data.events : [];
      if (!events.length) return;

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const upcomingList = events.filter((ev) => {
        const d = new Date(ev.date + "T00:00:00");
        return d >= today;
      });

      const nextEvent = upcomingList.length ? upcomingList[0] : events[events.length - 1];

      // હોમ પેજનું ઉપરનું આગામી મેળાવડા બોક્સ અપડેટ કરો
      const upTitle = document.getElementById("upEventTitle");
      if (upTitle && nextEvent) {
        upTitle.textContent = nextEvent.title;
        document.getElementById("upEventDate").textContent = nextEvent.displayDate;
        document.getElementById("upEventTime").textContent = nextEvent.time;
        document.getElementById("upEventPlace").textContent =
          `મુ. ${nextEvent.village}, તા. ${nextEvent.taluka}, જિ. ${nextEvent.district}`;
        document.getElementById("upEventDesc").textContent = nextEvent.desc;
        if (nextEvent.poster) {
          document.getElementById("upEventImg").src = imgPrefix + nextEvent.poster;
        }
      }

      // ૩. ઇવેન્ટ ટેબલ (tbody) ડાયનેમિક ભરો
      const tbody = document.querySelector(".event-table tbody");
      if (tbody) {
        tbody.innerHTML = "";
        events.forEach((ev) => {
          const evDate = new Date(ev.date + "T00:00:00");
          const isUpcoming = evDate >= today;
          const tr = document.createElement("tr");
          tr.innerHTML = `
            <td><strong>${ev.title}</strong></td>
            <td>${ev.village}, તા. ${ev.taluka} (${ev.district})</td>
            <td>${ev.displayDate}</td>
            <td><span class="badge ${isUpcoming ? "badge-up" : "badge-done"}">${isUpcoming ? "આગામી" : "પૂર્ણ"}</span></td>
            <td><a href="${isInPages ? "melavada.html" : "pages/melavada.html"}" style="color:#5D1426; font-weight:700;">જુઓ →</a></td>
          `;
          tbody.appendChild(tr);
        });
      }
    })
    .catch((err) => console.error("Events load error:", err));
})();
