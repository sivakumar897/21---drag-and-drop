const dropArea = document.getElementById("dropArea");
const fileInput = document.getElementById("fileInput");
const fileList = document.getElementById("fileList");

dropArea.addEventListener("click", () => fileInput.click());

dropArea.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropArea.style.background = "rgba(255,255,255,0.6)";
});

dropArea.addEventListener("dragleave", () => {
    dropArea.style.background = "rgba(255,255,255,0.3)";
});

dropArea.addEventListener("drop", (e) => {
    e.preventDefault();
    dropArea.style.background = "rgba(255,255,255,0.3)";
    handleFiles(e.dataTransfer.files);
});

fileInput.addEventListener("change", () => {
    handleFiles(fileInput.files);
});

function handleFiles(files) {
    fileList.innerHTML = "";
    [...files].forEach(file => {
        const p = document.createElement("p");
        p.textContent = `📄 ${file.name}`;
        fileList.appendChild(p);
    });
}
