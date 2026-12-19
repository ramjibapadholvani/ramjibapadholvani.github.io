document.addEventListener("DOMContentLoaded", () => {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".gallery-card");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const closeBtn = document.getElementById("lightboxClose");
  const btnDownload = document.getElementById("btnDownload");
  const btnShareFB = document.getElementById("btnShareFB");
  const btnShareWA = document.getElementById("btnShareWA");
  const btnShareIG = document.getElementById("btnShareIG");

  let currentImgUrl = "";
  let currentTitle = "";

  // Category Filter
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;

      cards.forEach(card => {
        if (filter === "all" || card.dataset.category === filter) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // Open HD Lightbox
  cards.forEach(card => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      currentImgUrl = img.src;
      currentTitle = card.dataset.title || "Shree Mad Ramjibapa Dholvani";

      lightboxImg.src = currentImgUrl;
      lightboxTitle.textContent = currentTitle;
      btnDownload.href = currentImgUrl;
      btnDownload.setAttribute("download", `${currentTitle.replace(/\s+/g, "-")}.jpg`);

      lightbox.classList.add("open");
    });
  });

  // Close Lightbox
  const closeLightbox = () => lightbox.classList.remove("open");
  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Facebook Share
  btnShareFB.addEventListener("click", () => {
    const shareUrl = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`, "_blank", "noopener,noreferrer");
  });

  // WhatsApp Share
  btnShareWA.addEventListener("click", () => {
    const text = encodeURIComponent(`${currentTitle} — પરમ પૂજ્યશ્રી રામજીબાપા ધોલવાણી\n${window.location.href}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank", "noopener,noreferrer");
  });

  // Instagram Share (Web Share API for mobile + fallback alert)
  btnShareIG.addEventListener("click", async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: currentTitle,
          text: `${currentTitle} — શ્રી રામજીબાપા ધોલવાણી`,
          url: window.location.href
        });
      } catch (err) {
        console.log("Share cancelled");
      }
    } else {
      alert("Instagram પર શેર કરવા માટે પહેલા 'HD ડાઉનલોડ' બટન દબાવી ફોટો સેવ કરો, પછી Instagram માં અપલોડ કરો.");
    }
  });
});
