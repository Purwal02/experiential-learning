const uploadBtn = document.getElementById("uploadBtn");
const convertBtn = document.getElementById("convertBtn");
const clearBtn = document.getElementById("clearBtn");

const progressFill = document.getElementById("progressFill");
const statusText = document.getElementById("statusText");

const fileInput = document.getElementById("fileInput");
const filesContainer = document.getElementById("filesContainer");

/* Upload Files */
uploadBtn.addEventListener("click", () => {

  const files = fileInput.files;

  if (files.length === 0) {
    alert("Please select files first!");
    return;
  }

  filesContainer.innerHTML = "";

  for (let i = 0; i < files.length; i++) {

    const div = document.createElement("div");

    div.className = "alert alert-success";

    div.textContent = `${files[i].name} - Uploaded`;

    filesContainer.appendChild(div);
  }

  statusText.textContent = "Files uploaded successfully!";
});

style.css
