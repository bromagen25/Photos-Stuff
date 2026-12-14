// Shared code. You never need to edit this file.
const GALLERIES = {};
const GALLERY_LIST = [];   // gallery names, in the order they appear in galleries.js
const problems = [];

function GALLERY(id, data) {
  if (GALLERIES[id]) { problems.push("Two galleries are both named " + id + " in galleries.js."); return; }
  GALLERIES[id] = data;
  GALLERY_LIST.push(id);
}

// A typo in galleries.js stops the whole file, so say where it is
window.addEventListener("error", event => {
  if ((event.filename || "").includes("galleries.js")) {
    problems.push("galleries.js has a mistake near line " + event.lineno + ". Look at that line and the one just above it for a missing ` mark or comma.");
  }
});

function showProblems(box) {
  if (!problems.length && !GALLERY_LIST.length) problems.push("galleries.js could not be read.");
  if (problems.length) { box.textContent = problems[0]; box.hidden = false; }
}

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

// Pulls photo links out of anything pasted: plain links, HTML or forum embed codes, one per line or all on one line
function extractLinks(text) {
  const found = (text || "").match(/https?:\/\/[^\s"'<>`\[\]]+/g) || [];
  const wanted = found
    .map(link => link.replace(/[),;.]+$/, "").split("#")[0])
    .filter(link => /^https?:\/\/i\.postimg\.cc\//i.test(link) || /\.(jpe?g|png|gif|webp)(\?.*)?$/i.test(link));
  return Array.from(new Set(wanted));
}

// ---- Tabs made from photo names: "Game1 (1)", "Game1-2", "Team (1)" ... ----
const tabKey = text => String(text).toLowerCase().replace(/[^a-z0-9]+/g, "");   // "Game 1", "game-1", "Game1" are one tab

// "Game1 (3)", "Game1-3", "Game 1_3.jpg"  ->  the word "Game1" and the number 3
function splitName(src) {
  let file = src.split("?")[0].split("/").pop();
  try { file = decodeURIComponent(file); } catch (error) { /* keep as is */ }
  file = file.replace(/\.[a-z0-9]{2,5}$/i, "").trim();
  const match = file.match(/^(.*?)[\s._-]*\(?\s*(\d+)\s*\)?$/);
  if (match && match[1].trim()) return { word: match[1].trim(), number: Number(match[2]) };
  return { word: file || "Photos", number: 0 };
}

function prettyName(word) {   // "Game1" -> "Game 1", "team-photos" -> "Team photos"
  const text = word.replace(/[_-]+/g, " ").replace(/([A-Za-z])(\d)/g, "$1 $2").replace(/\s+/g, " ").trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// data.photos = every link in one box; data.tabNames = optional names and order for the tabs
function groupByName(data) {
  const named = new Map(Object.entries(data.tabNames || {}).map(([key, name]) => [tabKey(key), name]));
  const groups = new Map();
  const seen = new Set();
  readPhotos(data.photos).forEach(photo => {
    if (seen.has(photo.src)) return;
    seen.add(photo.src);
    const { word, number } = splitName(photo.src);
    const key = tabKey(word) || "photos";
    if (!groups.has(key)) groups.set(key, { label: prettyName(word), items: [] });
    groups.get(key).items.push({ photo, number });
  });
  // tabs you named come first, in the order you wrote them; the rest follow
  const keys = [...named.keys(), ...[...groups.keys()].filter(key => !named.has(key))];
  return keys.map(key => {
    const group = groups.get(key);
    return {
      key,
      name: named.get(key) || (group && group.label) || key,
      photos: group ? group.items.sort((a, b) => a.number - b.number).map(item => item.photo) : [],
    };
  });
}

// Puts "newLinks" into the tab that already holds a photo with the same file name
function buildGallery(data) {
  const tabs = (data.tabs || []).map(tab => ({ name: tab.name, photos: readPhotos(tab.photos) }));
  if (typeof data.photos === "string") tabs.push(...groupByName(data));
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
  const home = tabs.find(tab => tab.name === data.extraTab);
  if (extra.length && home) {
    // slot each new photo in by file name so the tab stays in order
    const collator = new Intl.Collator(undefined, { numeric: true });
    const names = home.photos.map(photo => nameOf(photo.src));
    extra.slice().sort((a, b) => collator.compare(nameOf(a.src), nameOf(b.src))).forEach(photo => {
      const name = nameOf(photo.src);
      let at = 0;
      names.forEach((other, i) => { if (collator.compare(other, name) <= 0) at = i + 1; });
      home.photos.splice(at, 0, photo);
      names.splice(at, 0, name);
    });
  } else if (extra.length) {
    tabs.push({ name: "More Photos", photos: extra });
  }
  return { tabs, extra: extra.length, all: tabs.flatMap(tab => tab.photos) };
}
