export type FilmCategory =
  | "Commercial"
  | "Music video"
  | "Narrative"
  | "Documentary"
  | "Film"
  | "TV"
  | "Theatre"
  | "Branded";

export type AspectRatio = "2.39:1" | "16:9" | "4:3" | "1:1" | "9:16";

export interface FilmCredit {
  role: string;
  name: string;
}

export interface FilmStill {
  src: string;
  alt: string;
  frame: string;
}

export interface Film {
  slug: string;
  title: string;
  client: string;
  agency: string;
  category: FilmCategory;
  year: number;
  role: string;
  runtime: string;
  aspect: AspectRatio;
  logline: string;
  videoUrl: string;
  previewClip: string;
  poster: string;
  posterAlt: string;
  featured: boolean;
  order: number;
  credits: FilmCredit[];
  stills: FilmStill[];
}

export const FILMS: Film[] = [
  {
    "slug": "every-storm-passes",
    "title": "Every Storm Passes",
    "client": "",
    "agency": "",
    "category": "Narrative",
    "year": 2026,
    "role": "Director",
    "runtime": "2:16",
    "aspect": "2.39:1",
    "logline": "",
    "videoUrl": "https://vimeo.com/1252897424?fl=pl&fe=cm",
    "previewClip": "https://framerusercontent.com/assets/a4VpUZwg9luFOrR7gHhhA35SMCs.mp4",
    "poster": "https://framerusercontent.com/images/KNAl67qGI8D9rk4PxAEReOJUNxk.jpg?width=4096&height=2160",
    "posterAlt": "Every Storm Passes",
    "featured": true,
    "order": 1,
    "credits": [
      {
        "role": "Director",
        "name": "Marco Monaco"
      },
      {
        "role": "Editor",
        "name": "Marco Monaco"
      },
      {
        "role": "Colorist",
        "name": "Marco Monaco"
      }
    ],
    "stills": []
  },
  {
    "slug": "colors-of-moments",
    "title": "Colors of Moments",
    "client": "",
    "agency": "",
    "category": "Narrative",
    "year": 2024,
    "role": "Director",
    "runtime": "1:15",
    "aspect": "16:9",
    "logline": "",
    "videoUrl": "https://vimeo.com/1252897421?fl=pl&fe=cm",
    "previewClip": "https://framerusercontent.com/assets/xQZAfuM2iUxXHRjJv6VIh3Pdkc.mp4",
    "poster": "https://framerusercontent.com/images/kH1O38ZNZF2IvYYtsENDCS4fYhM.png?width=1920&height=1080",
    "posterAlt": "Colors of Moments",
    "featured": true,
    "order": 2,
    "credits": [
      {
        "role": "Director",
        "name": "Marco Monaco"
      },
      {
        "role": "Editor",
        "name": "Marco Monaco"
      },
      {
        "role": "Colourist",
        "name": "Marco Monaco"
      }
    ],
    "stills": []
  },
  {
    "slug": "saltwater",
    "title": "Saltwater",
    "client": "Independent film",
    "agency": "Self-produced",
    "category": "Narrative",
    "year": 2025,
    "role": "Writer / Director",
    "runtime": "14 min",
    "aspect": "2.39:1",
    "logline": "A fisherman's daughter has one night to decide whether to leave the island.",
    "videoUrl": "",
    "previewClip": "https://framerusercontent.com/assets/JqRbMA0LOoAECQhdGW3egLWA1Y.mp4",
    "poster": "https://framerusercontent.com/images/uNUzqg2p5XfcfasVcS99kz3WJM.jpg?width=1376&height=576",
    "posterAlt": "Still from Saltwater, Varga Films, 2025",
    "featured": true,
    "order": 3,
    "credits": [
      {
        "role": "Writer / Director",
        "name": "Marco Monaco"
      },
      {
        "role": "Ilka",
        "name": "Agnes Torma"
      },
      {
        "role": "Father",
        "name": "G\u00e1bor Lenz"
      },
      {
        "role": "Producer",
        "name": "Hana Mori"
      },
      {
        "role": "Director of Photography",
        "name": "Tomasz Wilk"
      },
      {
        "role": "Editor",
        "name": "Leo Grant"
      },
      {
        "role": "Colourist",
        "name": "Ines Duarte"
      },
      {
        "role": "Composer",
        "name": "Sami Lahti"
      },
      {
        "role": "Production Company",
        "name": "Varga Films"
      }
    ],
    "stills": [
      {
        "src": "https://framerusercontent.com/images/HTer6MRSUGkJk8ysQ2pb20qApgc.jpg?width=1365&height=768",
        "alt": "Still 1 from Saltwater, Varga Films, 2025",
        "frame": "FR. 0142"
      },
      {
        "src": "https://framerusercontent.com/images/LBa1RrKHTeqjkZgoTZbq6MMZg0E.jpg?width=1365&height=768",
        "alt": "Still 2 from Saltwater, Varga Films, 2025",
        "frame": "FR. 0388"
      },
      {
        "src": "https://framerusercontent.com/images/oRXuYnTAY65ejeL7qWtJkfDCi4E.jpg?width=1365&height=768",
        "alt": "Still 3 from Saltwater, Varga Films, 2025",
        "frame": "FR. 0517"
      },
      {
        "src": "https://framerusercontent.com/images/viZlLgU2jyOJ46zTnshYt5r3o0.jpg?width=1365&height=768",
        "alt": "Still 4 from Saltwater, Varga Films, 2025",
        "frame": "FR. 0731"
      },
      {
        "src": "https://framerusercontent.com/images/MOS255K9nd1EbUYbkDLG1M4cmvw.jpg?width=1365&height=768",
        "alt": "Still 5 from Saltwater, Varga Films, 2025",
        "frame": "FR. 0904"
      },
      {
        "src": "https://framerusercontent.com/images/8keCd2Ga2A96nUdL2ce1AXjH3E.jpg?width=1365&height=768",
        "alt": "Still 6 from Saltwater, Varga Films, 2025",
        "frame": "FR. 1126"
      },
      {
        "src": "https://framerusercontent.com/images/K2hXzar0qQv0EZD8OU54wQl4I.jpg?width=1365&height=768",
        "alt": "Still 7 from Saltwater, Varga Films, 2025",
        "frame": "FR. 1340"
      },
      {
        "src": "https://framerusercontent.com/images/7xYCEcMWtzfr00ed84EhBHhU83Q.jpg?width=1365&height=768",
        "alt": "Still 8 from Saltwater, Varga Films, 2025",
        "frame": "FR. 1562"
      }
    ]
  },
  {
    "slug": "hear-everything",
    "title": "Hear Everything",
    "client": "Halden Audio",
    "agency": "Parlour & Co.",
    "category": "Commercial",
    "year": 2025,
    "role": "Director",
    "runtime": "0:45",
    "aspect": "16:9",
    "logline": "A deaf drummer hears music for the first time through his hands.",
    "videoUrl": "",
    "previewClip": "https://framerusercontent.com/assets/UoqIrTD18zoAhKdcZ0tAnY2Q.mp4",
    "poster": "https://framerusercontent.com/images/yRbM9Rrd16JOQKu16RCFpFFqrM.jpg?width=1365&height=768",
    "posterAlt": "Still from Hear Everything, Halden Audio, 2025",
    "featured": true,
    "order": 4,
    "credits": [
      {
        "role": "Director",
        "name": "Marco Monaco"
      },
      {
        "role": "Production Company",
        "name": "Northlight Films"
      },
      {
        "role": "Producer",
        "name": "Hana Mori"
      },
      {
        "role": "Director of Photography",
        "name": "Tomasz Wilk"
      },
      {
        "role": "Editor",
        "name": "Leo Grant"
      },
      {
        "role": "Sound Design",
        "name": "Sami Lahti"
      },
      {
        "role": "Colourist",
        "name": "Ines Duarte"
      },
      {
        "role": "Agency",
        "name": "Parlour & Co."
      },
      {
        "role": "Client",
        "name": "Halden Audio"
      }
    ],
    "stills": [
      {
        "src": "https://framerusercontent.com/images/2rfejDprRAp5uHiLCEaz3eq2xjM.jpg?width=1365&height=768",
        "alt": "Still 1 from Hear Everything, Halden Audio, 2025",
        "frame": "FR. 0142"
      },
      {
        "src": "https://framerusercontent.com/images/gxnVybekXrWJ4B7vDsSrALl3bM.jpg?width=1365&height=768",
        "alt": "Still 2 from Hear Everything, Halden Audio, 2025",
        "frame": "FR. 0388"
      },
      {
        "src": "https://framerusercontent.com/images/Tla3nFId7zsUk9etkSOmAY7Qc.jpg?width=1365&height=768",
        "alt": "Still 3 from Hear Everything, Halden Audio, 2025",
        "frame": "FR. 0517"
      },
      {
        "src": "https://framerusercontent.com/images/K782k7I0niQd93HfkTZ7GeT2o.jpg?width=1365&height=768",
        "alt": "Still 4 from Hear Everything, Halden Audio, 2025",
        "frame": "FR. 0731"
      },
      {
        "src": "https://framerusercontent.com/images/u6vAvmjLh7LAoX5hV0D0WErsZMA.jpg?width=1365&height=768",
        "alt": "Still 5 from Hear Everything, Halden Audio, 2025",
        "frame": "FR. 0904"
      },
      {
        "src": "https://framerusercontent.com/images/z6zJq6mzMwALXsmXZ0v749nGxY.jpg?width=1365&height=768",
        "alt": "Still 6 from Hear Everything, Halden Audio, 2025",
        "frame": "FR. 1126"
      },
      {
        "src": "https://framerusercontent.com/images/6XvyiS2IpWsT2Slguj5wzkVyM.jpg?width=1365&height=768",
        "alt": "Still 7 from Hear Everything, Halden Audio, 2025",
        "frame": "FR. 1340"
      },
      {
        "src": "https://framerusercontent.com/images/EhVH531QZ5L7Ckdf7hLSNnrVjKM.jpg?width=1365&height=768",
        "alt": "Still 8 from Hear Everything, Halden Audio, 2025",
        "frame": "FR. 1562"
      }
    ]
  },
  {
    "slug": "the-last-ferryman",
    "title": "The Last Ferryman",
    "client": "Atlantic Docs",
    "agency": "Direct commission",
    "category": "Documentary",
    "year": 2024,
    "role": "Director",
    "runtime": "22 min",
    "aspect": "16:9",
    "logline": "The last ferryman on a Hungarian river crossing, in his final season.",
    "videoUrl": "",
    "previewClip": "https://framerusercontent.com/assets/NRk5SfoiNkRMlS3jzZyqSgIHCQs.mp4",
    "poster": "https://framerusercontent.com/images/lLjmmLtnmyUIxdR2hAx10MniE.jpg?width=1365&height=768",
    "posterAlt": "Still from The Last Ferryman, Atlantic Docs, 2024",
    "featured": true,
    "order": 5,
    "credits": [
      {
        "role": "Director",
        "name": "Marco Monaco"
      },
      {
        "role": "Production Company",
        "name": "Atlantic Docs"
      },
      {
        "role": "Producer",
        "name": "Hana Mori"
      },
      {
        "role": "Director of Photography",
        "name": "Tomasz Wilk"
      },
      {
        "role": "Editor",
        "name": "Leo Grant"
      },
      {
        "role": "Sound",
        "name": "Sami Lahti"
      },
      {
        "role": "Colourist",
        "name": "Ines Duarte"
      }
    ],
    "stills": [
      {
        "src": "https://framerusercontent.com/images/7cV11EJgH4lXRowp4tCsq5haCWc.jpg?width=1365&height=768",
        "alt": "Still 1 from The Last Ferryman, Atlantic Docs, 2024",
        "frame": "FR. 0142"
      },
      {
        "src": "https://framerusercontent.com/images/Rrnq6GLBsmiXw5NYHaRbien9mkI.jpg?width=1365&height=768",
        "alt": "Still 2 from The Last Ferryman, Atlantic Docs, 2024",
        "frame": "FR. 0388"
      },
      {
        "src": "https://framerusercontent.com/images/fMe5DIkv1nENDL4uo2lHDjLJA9k.jpg?width=1365&height=768",
        "alt": "Still 3 from The Last Ferryman, Atlantic Docs, 2024",
        "frame": "FR. 0517"
      },
      {
        "src": "https://framerusercontent.com/images/7ywqpbLn8UOA6wM1PuDn2gdWk.jpg?width=1365&height=768",
        "alt": "Still 4 from The Last Ferryman, Atlantic Docs, 2024",
        "frame": "FR. 0731"
      },
      {
        "src": "https://framerusercontent.com/images/PEZF07OLRYaY9JFryPZKoRgc.jpg?width=1365&height=768",
        "alt": "Still 5 from The Last Ferryman, Atlantic Docs, 2024",
        "frame": "FR. 0904"
      },
      {
        "src": "https://framerusercontent.com/images/8pY3cqWdEodXG5x1OkXpT9EYg.jpg?width=1365&height=768",
        "alt": "Still 6 from The Last Ferryman, Atlantic Docs, 2024",
        "frame": "FR. 1126"
      },
      {
        "src": "https://framerusercontent.com/images/OFnylL6e92r6FwB6E0b5Hb1M.jpg?width=1365&height=768",
        "alt": "Still 7 from The Last Ferryman, Atlantic Docs, 2024",
        "frame": "FR. 1340"
      },
      {
        "src": "https://framerusercontent.com/images/FkehXa5z69aTRC5IxCmIPo89Ak.jpg?width=1365&height=768",
        "alt": "Still 8 from The Last Ferryman, Atlantic Docs, 2024",
        "frame": "FR. 1562"
      }
    ]
  },
  {
    "slug": "slow-motion",
    "title": "Slow Motion",
    "client": "June Ashby",
    "agency": "Pellow Records",
    "category": "Music video",
    "year": 2024,
    "role": "Director",
    "runtime": "4:05",
    "aspect": "4:3",
    "logline": "One continuous take of a dancer moving through a city at half speed.",
    "videoUrl": "",
    "previewClip": "https://framerusercontent.com/assets/xXVWmIFB8qllQJvBPX0OlQ3yw.mp4",
    "poster": "https://framerusercontent.com/images/rjc8BvO928bO3aNnFoVf10togw.jpg?width=1195&height=896",
    "posterAlt": "Still from Slow Motion, June Ashby, 2024",
    "featured": true,
    "order": 6,
    "credits": [
      {
        "role": "Director",
        "name": "Marco Monaco"
      },
      {
        "role": "Artist",
        "name": "June Ashby"
      },
      {
        "role": "Label",
        "name": "Pellow Records"
      },
      {
        "role": "Choreographer",
        "name": "Maya Okafor"
      },
      {
        "role": "Director of Photography",
        "name": "Tomasz Wilk"
      },
      {
        "role": "Steadicam",
        "name": "Rui Matos"
      },
      {
        "role": "Editor",
        "name": "Leo Grant"
      },
      {
        "role": "Colourist",
        "name": "Ines Duarte"
      }
    ],
    "stills": [
      {
        "src": "https://framerusercontent.com/images/4n3bL6L5MSYftQqLvLopICmoGb8.jpg?width=1195&height=896",
        "alt": "Still 1 from Slow Motion, June Ashby, 2024",
        "frame": "FR. 0142"
      },
      {
        "src": "https://framerusercontent.com/images/hQcOJmTpui40aTkqrPgxJvU.jpg?width=1195&height=896",
        "alt": "Still 2 from Slow Motion, June Ashby, 2024",
        "frame": "FR. 0388"
      },
      {
        "src": "https://framerusercontent.com/images/W20dgP8Ywvb2Qgc1gP8h8ZMrgk.jpg?width=1195&height=896",
        "alt": "Still 3 from Slow Motion, June Ashby, 2024",
        "frame": "FR. 0517"
      },
      {
        "src": "https://framerusercontent.com/images/pOmiOhYG9SdSJSRrF2qmcylK3js.jpg?width=1195&height=896",
        "alt": "Still 4 from Slow Motion, June Ashby, 2024",
        "frame": "FR. 0731"
      },
      {
        "src": "https://framerusercontent.com/images/dnNg1Rhd3TBDrqJZaJopsd0XCdk.jpg?width=1195&height=896",
        "alt": "Still 5 from Slow Motion, June Ashby, 2024",
        "frame": "FR. 0904"
      },
      {
        "src": "https://framerusercontent.com/images/Af9LPuW4blnXjeMcAB13TzNC3wc.jpg?width=1195&height=896",
        "alt": "Still 6 from Slow Motion, June Ashby, 2024",
        "frame": "FR. 1126"
      },
      {
        "src": "https://framerusercontent.com/images/3UtHaNqQgrjMldGyP47S4chKWA.jpg?width=1195&height=896",
        "alt": "Still 7 from Slow Motion, June Ashby, 2024",
        "frame": "FR. 1340"
      },
      {
        "src": "https://framerusercontent.com/images/cvkau3lUTGzhY1SHYEovgO5Zg2Q.jpg?width=1195&height=896",
        "alt": "Still 8 from Slow Motion, June Ashby, 2024",
        "frame": "FR. 1562"
      }
    ]
  },
  {
    "slug": "morning-light",
    "title": "Morning Light",
    "client": "Sora Skincare",
    "agency": "In-house",
    "category": "Commercial",
    "year": 2024,
    "role": "Director / DP",
    "runtime": "0:30",
    "aspect": "9:16",
    "logline": "Three women, three cities, the first ten minutes of the day.",
    "videoUrl": "",
    "previewClip": "https://framerusercontent.com/assets/Ttpkb7oNhh5Kua0fCjDCws56mqY.mp4",
    "poster": "https://framerusercontent.com/images/w2YhELOy3l1njAHWOnm4LJXM.jpg?width=768&height=1365",
    "posterAlt": "Still from Morning Light, Sora Skincare, 2024",
    "featured": false,
    "order": 7,
    "credits": [
      {
        "role": "Director / DP",
        "name": "Marco Monaco"
      },
      {
        "role": "Producer",
        "name": "Hana Mori"
      },
      {
        "role": "Editor",
        "name": "Leo Grant"
      },
      {
        "role": "Colourist",
        "name": "Ines Duarte"
      },
      {
        "role": "Music",
        "name": "Sami Lahti"
      },
      {
        "role": "Client",
        "name": "Sora Skincare"
      }
    ],
    "stills": [
      {
        "src": "https://framerusercontent.com/images/JiNhajmfGrHvliuNITaKYXUE.jpg?width=768&height=1365",
        "alt": "Still 1 from Morning Light, Sora Skincare, 2024",
        "frame": "FR. 0142"
      },
      {
        "src": "https://framerusercontent.com/images/3J0gJ4MezSgLSZbUzTVIpShwrE.jpg?width=768&height=1365",
        "alt": "Still 2 from Morning Light, Sora Skincare, 2024",
        "frame": "FR. 0388"
      },
      {
        "src": "https://framerusercontent.com/images/troKKbISEf6sQqAjbcWsTKfA.jpg?width=768&height=1365",
        "alt": "Still 3 from Morning Light, Sora Skincare, 2024",
        "frame": "FR. 0517"
      },
      {
        "src": "https://framerusercontent.com/images/eAtSC8OpgTymTe5gIRcdkFI0Lk.jpg?width=768&height=1365",
        "alt": "Still 4 from Morning Light, Sora Skincare, 2024",
        "frame": "FR. 0731"
      },
      {
        "src": "https://framerusercontent.com/images/EDSk97XlX8IKguadoFbk3cnm0TQ.jpg?width=768&height=1365",
        "alt": "Still 5 from Morning Light, Sora Skincare, 2024",
        "frame": "FR. 0904"
      },
      {
        "src": "https://framerusercontent.com/images/7MnCd1UJIw1QUMiQ0wIK1LFc.jpg?width=768&height=1365",
        "alt": "Still 6 from Morning Light, Sora Skincare, 2024",
        "frame": "FR. 1126"
      },
      {
        "src": "https://framerusercontent.com/images/mscBVUGzqyvOBS8zmmF283Zl92s.jpg?width=768&height=1365",
        "alt": "Still 7 from Morning Light, Sora Skincare, 2024",
        "frame": "FR. 1340"
      },
      {
        "src": "https://framerusercontent.com/images/pV2pbIZ3bVFljwXt0uhMQ4PkfbQ.jpg?width=768&height=1365",
        "alt": "Still 8 from Morning Light, Sora Skincare, 2024",
        "frame": "FR. 1562"
      }
    ]
  },
  {
    "slug": "night-drive",
    "title": "Night Drive",
    "client": "Ferro Motors",
    "agency": "Hartley Grey",
    "category": "Commercial",
    "year": 2023,
    "role": "Director",
    "runtime": "0:90",
    "aspect": "2.39:1",
    "logline": "A city at night, seen only through the reflections on a car.",
    "videoUrl": "",
    "previewClip": "https://framerusercontent.com/assets/kLTEfxOI4KTWZTLcNvzRxzOKnM.mp4",
    "poster": "https://framerusercontent.com/images/4hUvJvmKRfiqM4aCjerDVBFkHQ.jpg?width=1376&height=576",
    "posterAlt": "Still from Night Drive, Ferro Motors, 2023",
    "featured": false,
    "order": 8,
    "credits": [
      {
        "role": "Director",
        "name": "Marco Monaco"
      },
      {
        "role": "Production Company",
        "name": "Northlight Films"
      },
      {
        "role": "Producer",
        "name": "Hana Mori"
      },
      {
        "role": "Director of Photography",
        "name": "Tomasz Wilk"
      },
      {
        "role": "Production Designer",
        "name": "Ruth Abara"
      },
      {
        "role": "Editor",
        "name": "Leo Grant"
      },
      {
        "role": "Colourist",
        "name": "Ines Duarte"
      },
      {
        "role": "Music & Sound",
        "name": "Sami Lahti"
      },
      {
        "role": "Agency",
        "name": "Hartley Grey"
      },
      {
        "role": "Client",
        "name": "Ferro Motors"
      }
    ],
    "stills": [
      {
        "src": "https://framerusercontent.com/images/de8wZoEBrFpihTuBlJuvAOThiQ.jpg?width=1365&height=768",
        "alt": "Still 1 from Night Drive, Ferro Motors, 2023",
        "frame": "FR. 0142"
      },
      {
        "src": "https://framerusercontent.com/images/2dFGQ5lP1EJyePXPyGySx2kOxs.jpg?width=1365&height=768",
        "alt": "Still 2 from Night Drive, Ferro Motors, 2023",
        "frame": "FR. 0388"
      },
      {
        "src": "https://framerusercontent.com/images/ZFfJf0szqIrpfkNOOWicWO30tSg.jpg?width=1365&height=768",
        "alt": "Still 3 from Night Drive, Ferro Motors, 2023",
        "frame": "FR. 0517"
      },
      {
        "src": "https://framerusercontent.com/images/f4h5wSVRII7qr5ys8nJ33OUcCg.jpg?width=1365&height=768",
        "alt": "Still 4 from Night Drive, Ferro Motors, 2023",
        "frame": "FR. 0731"
      },
      {
        "src": "https://framerusercontent.com/images/tcO3sGuVqrw8Fl5F2QrhOKu0GTw.jpg?width=1365&height=768",
        "alt": "Still 5 from Night Drive, Ferro Motors, 2023",
        "frame": "FR. 0904"
      },
      {
        "src": "https://framerusercontent.com/images/cOsVfrAMkf23InHm0nv30JStM.jpg?width=1365&height=768",
        "alt": "Still 6 from Night Drive, Ferro Motors, 2023",
        "frame": "FR. 1126"
      },
      {
        "src": "https://framerusercontent.com/images/rUaERkT9uZ4BZNpAEhjQDCrLi4.jpg?width=1365&height=768",
        "alt": "Still 7 from Night Drive, Ferro Motors, 2023",
        "frame": "FR. 1340"
      },
      {
        "src": "https://framerusercontent.com/images/6Vm991XprGAWggaHEnPIC0mWtGE.jpg?width=1365&height=768",
        "alt": "Still 8 from Night Drive, Ferro Motors, 2023",
        "frame": "FR. 1562"
      }
    ]
  }
];

export const WORK_CATEGORIES: ("All" | FilmCategory)[] = [
  "All",
  "Commercial",
  "Music video",
  "Narrative",
  "Documentary",
];

export function getFilmBySlug(slug: string): Film | undefined {
  return FILMS.find((f) => f.slug === slug);
}

export function getNextFilm(slug: string): Film {
  const idx = FILMS.findIndex((f) => f.slug === slug);
  if (idx === -1) return FILMS[0];
  return FILMS[(idx + 1) % FILMS.length];
}
