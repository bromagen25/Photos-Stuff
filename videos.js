// =====================================================================
//  VIDEOS - this is the only file to edit for videos
//
//  Add a video : paste its YouTube link on a new line between the ` ` marks.
//                Words after the link become its caption, like:  Q1
//  Add a tab   : copy a whole block (from { to }, ) and change the name.
//  gallery     : which photo gallery "Back to Photo Gallery" opens.
//                Leave it "" for no back link.
// =====================================================================

const VIDEO_PAGE_TITLE = "Lexington Black Widows Videos";

const VIDEO_TABS = [

  // ==================== Clarksville Huntress (11-08-2025) ====================
  {
    name: "Clarksville Huntress (11-08-2025)",
    gallery: "vs-clarksville-huntress",
    subTabs: [
      { name: "Game", videos: `
        https://youtu.be/Z91RaVcby9U Q1
        https://youtu.be/NEuJu0xXS_I Q2
        https://youtu.be/M1LIL6hEETw Q3
        https://youtu.be/RJdWkTCOqmU Q4
      ` },
      { name: "Social", videos: `
        https://youtu.be/1YGSxDeneZE
        https://youtu.be/5d4_kGd-KR8
        https://youtu.be/tOaX-_Q5cdE
        https://youtu.be/j88t2V1Xi3g
      ` },
    ],
  },

  // ==================== Louisville Sharks (10-04-2025) ====================
  {
    name: "Louisville Sharks (10-04-2025)",
    gallery: "vs-louisville-sharks",
    videos: `
      https://youtu.be/WkVNfh1JfZc
      https://youtu.be/hjUPQQbILIo
      https://youtu.be/oH1oSUphgLQ
    `,
  },

  // ==================== Knoxville Minx (09-06-2025) ====================
  {
    name: "Knoxville Minx (09-06-2025)",
    gallery: "vs-knoxville-minx",
    videos: `
      https://youtu.be/DXFKpuqe7sI
      https://youtu.be/NkCNHmjueVI
      https://youtu.be/Wx_E58EulEg
    `,
  },

  // ==================== Knoxville TNS 7 (06/12/2025) ====================
  {
    name: "Knoxville TNS 7 (06/12/2025)",
    gallery: "vs-knoxville-tns-7",
    videos: `
      https://youtu.be/v5zr_DUQ0Vo
      https://youtu.be/SJaY9MiKXmU
      https://youtu.be/cJnXSQx3wR8
      https://youtu.be/2qzRA2jnmOY
    `,
  },

  // ==================== Nash Bash 03 - 2026 ====================
  {
    name: "Nash Bash 03 - 2026",
    gallery: "nash-bash-2026",
    videos: `
      https://youtu.be/tw09k0LygRw
      https://youtu.be/Dco8nG1zlRI
      https://youtu.be/wGjZIl5zlCw
      https://youtu.be/Up0wmmFDtmM
      https://youtu.be/9n1lLT9Sy_c
      https://youtu.be/j7S5TTARMhM
      https://youtu.be/vWANfxEUIyo
    `,
  },

  // ==================== Bourbon 10s - 2026 ====================
  {
    name: "Bourbon 10s - 2026",
    gallery: "bourbon-10s-2026",
    videos: `
      https://youtu.be/IbKahnXR-s0
      https://youtu.be/nHuXnQDZFZM
    `,
  },

  // ==================== Knoxville Santa 7s (12/05/2026) ====================
  {
    name: "Knoxville Santa 7s (12/05/2026)",
    gallery: "knoxville-santa-7s-2026",
    videos: `
      https://youtu.be/192X4RUydfk
      https://youtu.be/GiI76nJBCX0
      https://youtu.be/cjyvLn2dLao
      https://youtu.be/9gnxgB3YuyU
      https://youtube.com/shorts/4cP2Wsug5vw?feature=share
    `,
  },

  // ==================== Full YouTube playlist ====================
  {
    name: "YouTube Playlist",
    gallery: "",
    videos: `
      https://www.youtube.com/playlist?list=PLyN7rEj167lycY3oc5zwo64QjJ92IHrjk
    `,
  },
];
