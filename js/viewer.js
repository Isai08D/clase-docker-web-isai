// js/viewer.js

let zoom = 1;
let rotation = 0;

function openViewer(src, title) {
    const v = document.getElementById('image-viewer');
    const img = document.getElementById('full-image');
    document.getElementById('viewer-title').innerText = title;
    
    img.src = src;
    v.classList.remove('hidden');
    v.classList.add('flex');
    
    zoom = 1;
    rotation = 0;
    refresh();
}

function closeViewer() {
    document.getElementById('image-viewer').classList.add('hidden');
}

function zoomImage(f) { zoom *= f; refresh(); }
function rotateImage() { rotation += 90; refresh(); }

function refresh() {
    document.getElementById('full-image').style.transform = `scale(${zoom}) rotate(${rotation}deg)`;
}