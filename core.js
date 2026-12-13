// Shared code. You never need to edit this file.
const LOADED = {};

function GALLERY(data) {
  LOADED[document.currentScript.dataset.id] = data;
}

function addScript(src, id) {
  return new Promise(done => {
    const script = document.createElement("script");
    script.src = src;
    if (id) script.dataset.id = id;
    script.onload = script.onerror = done;
    document.head.append(script);
  });
}

const loadGallery = id => addScript("galleries/" + encodeURIComponent(id) + ".js", id).then(() => LOADED[id]);

function readPhotos(text) {
  const photos = [];
  (text || "").split("\n").map(line => line.trim()).filter(Boolean).forEach(line => {
    if (line.includes("<img")) {                       // pasted HTML embed code
      const doc = new DOMParser().parseFromString(line, "text/html");
      doc.querySelectorAll("img").forEach(img => {
        const link = img.closest("a");
        photos.push({ src: img.getAttribute("src"), page: link ? link.getAttribute("href") : "" });
      });
      return;
    }
    const plain = line.replace(/^["']+|["',]+$/g, "");  // also accepts "link", style
    const parts = plain.match(/^(.*?)(?:\s+(https?:\/\/\S+))?$/);
    const looksRight = /^https?:\/\//i.test(parts[1]) || /\.(jpe?g|png|gif|webp)$/i.test(parts[1]);   // skip stray text
    if (looksRight) photos.push({ src: parts[1], page: parts[2] || "" });
  });
  return photos;
}

// DSC_0212.JPG and DSC-0212.jpg count as the same photo
function nameOf(src) {
  let file = src.split("?")[0].split("/").pop();
  try { file = decodeURIComponent(file); } catch (error) { /* keep as is */ }
  return file.replace(/\.[a-z0-9]+$/i, "").replace(/[_\s]+/g, "-").toLowerCase();
}

// Puts "newLinks" into the tab that already holds a photo with the same file name
function buildGallery(data) {
  const tabs = (data.tabs || []).map(tab => ({ name: tab.name, photos: readPhotos(tab.photos) }));
  const fresh = Array.from(new Map(readPhotos(data.newLinks).map(p => [p.src, p])).values());
  const tally = list => list.reduce((map, p) => map.set(nameOf(p.src), (map.get(nameOf(p.src)) || 0) + 1), new Map());
  const oldNames = tally(tabs.flatMap(tab => tab.photos));
  const newNames = tally(fresh);
  const byName = new Map(fresh.map(p => [nameOf(p.src), p]));
  const used = new Set();

  tabs.forEach(tab => {
    tab.photos = tab.photos.map(photo => {
      const name = nameOf(photo.src);
      // only swap when the name is used exactly once on both sides
      if (oldNames.get(name) !== 1 || newNames.get(name) !== 1) return photo;
      used.add(byName.get(name));
      return byName.get(name);
    });
  });

  const extra = fresh.filter(p => !used.has(p));
  if (extra.length) tabs.push({ name: "More Photos", photos: extra });
  return { tabs, extra: extra.length, all: tabs.flatMap(tab => tab.photos) };
}
