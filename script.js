
const uploadBtn = document.getElementById("uploadBtn");
const convertBtn = document.getElementById("convertBtn");
const clearBtn = document.getElementById("clearBtn");
const progressFill = document.getElementById("progressFill");
const statusText = document.getElementById("statusText");
const fileInput = document.getElementById("fileInput");
const filesContainer = document.getElementById("filesContainer");
const dropArea = document.getElementById("dropArea");
let uploadedFiles = [];
let conversionRunning = false;
   DRAG & DROP EVENTS
dropArea.addEventListener("dragover", (event) => {
  event.preventDefault();
  dropArea.style.borderColor = "#00ff99";
  dropArea.style.background = "#222";
});
dropArea.addEventListener("dragleave", () => {
  dropArea.style.borderColor = "#0d6efd";
  dropArea.style.background = "#1a1a1a";
});
dropArea.addEventListener("drop", (event) => {
  event.preventDefault();
  dropArea.style.borderColor = "#0d6efd";
  dropArea.style.background = "#1a1a1a";

  const files = event.dataTransfer.files;

  handleFiles(files);

});
fileInput.addEventListener("change", () => {

  const files = fileInput.files;

  handleFiles(files);

});
function handleFiles(files) {

  for (let i = 0; i < files.length; i++) {

    uploadedFiles.push(files[i]);

  }

  renderFiles();

  showStatus("Files Added Successfully!", "success");

}


function renderFiles() {

  filesContainer.innerHTML = "";

  if (uploadedFiles.length === 0) {

    filesContainer.innerHTML = `
      <div class="alert alert-secondary">
        No files uploaded yet.
      </div>
    `;

    return;
  }

  uploadedFiles.forEach((file, index) => {

    const fileSize = formatFileSize(file.size);

    const extension = getFileExtension(file.name);

    const fileCard = document.createElement("div");

    fileCard.className =
      "alert alert-dark border border-secondary d-flex justify-content-between align-items-center";

    fileCard.innerHTML = `
      <div>
        <strong>${file.name}</strong><br>
        <small>
          Type: ${extension.toUpperCase()} |
          Size: ${fileSize}
        </small>
      </div>

      <div>
        <button class="btn btn-sm btn-danger"
          onclick="removeFile(${index})">
          Remove
        </button>
      </div>
    `;

    filesContainer.appendChild(fileCard);

  });

}


function removeFile(index) {

  uploadedFiles.splice(index, 1);

  renderFiles();

  showStatus("File Removed", "warning");

}
uploadBtn.addEventListener("click", () => {

  if (uploadedFiles.length === 0) {

    alert("Please select files first!");

    return;
  }
  showStatus("Uploading Files...", "info");

  fakeUploadAnimation();

});
function fakeUploadAnimation() {

  let progress = 0;

  progressFill.style.width = "0%";
  progressFill.innerText = "0%";

  const uploadInterval = setInterval(() => {

    progress += 5;

    progressFill.style.width = progress + "%";
    progressFill.innerText = progress + "%";

    if (progress >= 100) {

      clearInterval(uploadInterval);

      showStatus(
        "All Files Uploaded Successfully!",
        "success"
      );

      progressFill.classList.add("bg-success");

    }

  }, 150);

}



convertBtn.addEventListener("click", () => {

  if (uploadedFiles.length === 0) {

    alert("No files available for conversion!");

    return;
  }

  if (conversionRunning) {

    alert("Conversion already running!");

    return;
  }

  conversionRunning = true;

  simulateConversion();

});


function simulateConversion() {

  let progress = 0;

  progressFill.style.width = "0%";
  progressFill.innerText = "0%";

  progressFill.classList.remove("bg-success");
  progressFill.classList.add("bg-primary");

  showStatus("Conversion Started...", "primary");

  const convertInterval = setInterval(() => {

    progress += 10;

    progressFill.style.width = progress + "%";
    progressFill.innerText = progress + "%";

    updateConversionMessage(progress);

    if (progress >= 100) {

      clearInterval(convertInterval);

      conversionRunning = false;

      progressFill.classList.remove("bg-primary");
      progressFill.classList.add("bg-success");

      showStatus(
        "Conversion Completed Successfully!",
        "success"
      );

      playSuccessEffect();

    }

  }, 300);

}


function updateConversionMessage(progress) {

  if (progress <= 20) {

    statusText.innerText =
      "Initializing conversion engine...";

  }
  else if (progress <= 40) {

    statusText.innerText =
      "Reading uploaded files...";
  }

  else if (progress <= 60) {

    statusText.innerText =
      "Processing data structures...";
  }

  else if (progress <= 80) {

    statusText.innerText =
      "Optimizing output quality...";

  }

  else {

    statusText.innerText =
      "Finalizing conversion...";
  }
}
clearBtn.addEventListener("click", () => {

  uploadedFiles = [];

  filesContainer.innerHTML = "";

  fileInput.value = "";

  progressFill.style.width = "0%";
  progressFill.innerText = "0%";

  progressFill.classList.remove("bg-success");

  statusText.innerText =
    "All data cleared successfully.";

  showStatus("Workspace Reset Complete", "danger");

});
function showStatus(message, type) {

  statusText.innerHTML = `
    <span class="text-${type}">
      ${message}
    </span>
  `;

}
function formatFileSize(bytes) {

  if (bytes < 1024) {

    return bytes + " Bytes";

  }
  else if (bytes < 1048576) {

    return (bytes / 1024).toFixed(2) + " KB";

  }

  else {

    return (bytes / 1048576).toFixed(2) + " MB";

  }

}
function getFileExtension(filename) {

  return filename.split(".").pop();

}
function playSuccessEffect() {

  document.body.style.boxShadow =
    "0 0 50px #00ff99 inset";

  setTimeout(() => {

    document.body.style.boxShadow = "none";

  }, 800);

}
setInterval(() => {

  console.log(
    "System Active : " +
    new Date().toLocaleTimeString()
  );

}, 5000);


window.addEventListener("load", () => {

  console.log(
    "Blackout Upload System Initialized..."
  );

  showStatus(
    "System Ready For Uploads",
    "success"
  );

});
