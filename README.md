# Maheen Portfolio

## Folder structure
```
maheen-portfolio/
├── index.html
├── css/
│   ├── style.css        (main styles)
│   └── extras.css       (cursor, hero, burger menu, panel links)
├── js/
│   ├── main.js          (3D scene, UI, music, contact form)
│   ├── data.js          (portfolio text + project image paths)
│   ├── effects.js       (heading scramble + cursor trail)
│   └── menu.js          (mobile menu)
└── assets/
    ├── images/          (background + project screenshots)
    ├── models/maheen.glb
    └── audio/voice.mp3
```

## Run karne ka tareeqa
index.html ko double-click se (file://) kholne par browser 3D model/modules block kar deta hai.
Local server se chalao:

    python3 -m http.server 8000
    # phir browser mein: http://localhost:8000

Ya VS Code ka "Live Server" use karo. GitHub Pages / Netlify par seedha upload bhi kar sakti ho.
