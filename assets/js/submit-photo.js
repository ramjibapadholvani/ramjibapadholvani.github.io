document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("submitPhotoForm");
  const photoFile = document.getElementById("photoFile");
  const previewBox = document.getElementById("previewBox");
  const previewImg = document.getElementById("previewImg");
  const statusMsg = document.getElementById("statusMsg");
  const submitBtn = document.getElementById("submitBtn");

  const MAX_SIZE_MB = 5;
  const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

  // Image Preview & Validation
  photoFile.addEventListener("change", () => {
    const file = photoFile.files[0];
    statusMsg.className = "status-msg";
    statusMsg.textContent = "";

    if (!file) {
      previewBox.style.display = "none";
      return;
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      showStatus("કૃપા કરીને માત્ર JPG, PNG અથવા WEBP ફોટો જ પસંદ કરો.", "error");
      photoFile.value = "";
      previewBox.style.display = "none";
      return;
    }

    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      showStatus(`ફોટાની સાઇઝ ${MAX_SIZE_MB} MB થી ઓછી હોવી જોઈએ.`, "error");
      photoFile.value = "";
      previewBox.style.display = "none";
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      previewImg.src = e.target.result;
      previewBox.style.display = "block";
    };
    reader.readAsDataURL(file);
  });

  // Form Submit
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = "મોકલી રહ્યા છીએ...";

    // Firebase Storage + Firestore કનેક્શન સ્ટેપ ૫ માં અહીં ઉમેરાશે
    setTimeout(() => {
      showStatus("તમારો ફોટો સફળતાપૂર્વક મળી ગયો છે! એડમિન અપ્રુવ કર્યા પછી તે વેબસાઇટ પર દેખાશે.", "success");
      form.reset();
      previewBox.style.display = "none";
      submitBtn.disabled = false;
      submitBtn.textContent = "ફોટો અપલોડ કરો";
    }, 800);
  });

  function showStatus(msg, type) {
    statusMsg.textContent = msg;
    statusMsg.className = `status-msg ${type}`;
  }
});
