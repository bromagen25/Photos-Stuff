// =====================================================================
//  THIS IS THE ONLY FILE YOU NEED TO EDIT
//
//  Add photos : one per line between the ` ` marks. A line can be
//                 - an image link        https://i.ibb.co/xxxx/photo.jpg
//                 - image link, space, its ImgBB page (for full size)
//                 - a file in your repo  photos/game1/photo.jpg
//  Add a tab  : copy a { name: "...", photos: `` }, block and rename it.
//  Add event  : copy everything from { id: ... to its closing },
//               paste it above or below, and give it a new id.
// =====================================================================

const SITE_TITLE = "Photo Gallery";

const EVENTS = [
  {
    id: "knoxville-santa-7s-2026",
    title: "Knoxville Santa 7s (12/05/2026)",
    cover: "https://i.ibb.co/WWJDjNsJ/DSC-0212.jpg",   // home page thumbnail
    albumLink: "https://ibb.co/album/2ZNkZ5",          // team album button
    tabs: [
      { name: "Game 1", photos: `
      ` },
      { name: "Game 2", photos: `
      ` },
      { name: "Game 3", photos: `
      ` },
      { name: "Team Photos", photos: `
        https://i.ibb.co/trf4L3M/DSC-0175.jpg https://ibb.co/yjTX4Vn
        https://i.ibb.co/NfDJ8wc/DSC-0176.jpg https://ibb.co/fZ6yhmj
        https://i.ibb.co/dw8VsNmy/DSC-0177.jpg https://ibb.co/gLkfb04C
        https://i.ibb.co/NgMpDGfj/DSC-0179.jpg https://ibb.co/dsR6CHX2
        https://i.ibb.co/LdrdX8JC/DSC-0180.jpg https://ibb.co/8gbgL0dj
        https://i.ibb.co/dsP04gqJ/DSC-0181.jpg https://ibb.co/Y4c7BZMT
        https://i.ibb.co/cWCmDQD/DSC-0182.jpg https://ibb.co/JYyh5H5
        https://i.ibb.co/93bHFTgj/DSC-0183.jpg https://ibb.co/x81qpjLQ
        https://i.ibb.co/Zzm4jdpX/DSC-0185.jpg https://ibb.co/r2s8jkR0
        https://i.ibb.co/zhrYdDhw/DSC-0186.jpg https://ibb.co/xSD0ZdSQ
        https://i.ibb.co/ks7TF38W/DSC-0187.jpg https://ibb.co/LXFyfQt2
        https://i.ibb.co/wNZVkz3h/DSC-0188.jpg https://ibb.co/pv6c7LGj
        https://i.ibb.co/M5hp1yWr/DSC-0189.jpg https://ibb.co/dJc6ps1F
        https://i.ibb.co/b5Rz7KVR/DSC-0190.jpg https://ibb.co/PGzwt6yz
        https://i.ibb.co/GQYp9rTs/DSC-0191.jpg https://ibb.co/TMj21NLK
        https://i.ibb.co/gMNTgXzJ/DSC-0192.jpg https://ibb.co/27xtKLgd
        https://i.ibb.co/9mBBJLHB/DSC-0193.jpg https://ibb.co/4wCCcGRC
        https://i.ibb.co/4ZYC00s1/DSC-0194.jpg https://ibb.co/C5M4SSJP
        https://i.ibb.co/pvFDm1s2/DSC-0195.jpg https://ibb.co/JRJLhcbn
        https://i.ibb.co/sd8QbB2Z/DSC-0196.jpg https://ibb.co/mVftbxG3
        https://i.ibb.co/V06fXkHJ/DSC-0197.jpg https://ibb.co/xKZxVrmX
        https://i.ibb.co/d3tdy1S/DSC-0198.jpg https://ibb.co/6p835V2
        https://i.ibb.co/FkBKHQKn/DSC-0200.jpg https://ibb.co/9mqNZxNG
        https://i.ibb.co/4RtvLS1w/DSC-0201.jpg https://ibb.co/ch3f98YK
        https://i.ibb.co/s0c6NGJ/DSC-0202.jpg https://ibb.co/2DRsCQY
        https://i.ibb.co/hJDtSFkW/DSC-0203.jpg https://ibb.co/Vc2PsYdS
        https://i.ibb.co/1YGqMMYD/DSC-0204.jpg https://ibb.co/9mHThhmF
        https://i.ibb.co/cXJ3r5rL/DSC-0205.jpg https://ibb.co/vv1qj5jY
        https://i.ibb.co/PGSF42mn/DSC-0206.jpg https://ibb.co/LdGY6TkW
        https://i.ibb.co/ynkvsSBM/DSC-0207.jpg https://ibb.co/JRp6kQFb
        https://i.ibb.co/1Y7fcJ2S/DSC-0208.jpg https://ibb.co/4wKZkgNQ
        https://i.ibb.co/WY42ZpW/DSC-0209.jpg https://ibb.co/dzw5FJ0
        https://i.ibb.co/Kcd6T4rx/DSC-0210.jpg https://ibb.co/cK0J4frh
        https://i.ibb.co/zH2xQ9qT/DSC-0211.jpg https://ibb.co/6Jtwr9j7
        https://i.ibb.co/WWJDjNsJ/DSC-0212.jpg https://ibb.co/995wSmG5
      ` },
    ],
  },
];

// ---- Helper used by both pages (no need to change) -------------------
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
    const parts = line.match(/^(.*?)(?:\s+(https?:\/\/\S+))?$/);
    photos.push({ src: parts[1], page: parts[2] || "" });
  });
  return photos;
}
