# Files to Send - Source Code Package

## ✅ Essential Files to Include

### Root Directory Files
- `package.json` - **REQUIRED** (contains all dependencies)
- `package-lock.json` - **REQUIRED** (ensures exact dependency versions)
- `vite.config.js` - **REQUIRED** (build configuration)
- `eslint.config.js` - **REQUIRED** (linting configuration)
- `index.html` - **REQUIRED** (HTML entry point)
- `README.md` - Documentation
- `BUILD_GUIDE.md` - Build instructions

### Source Code Directory (`src/`)
**Include the ENTIRE `src/` folder with all subdirectories:**
- `src/App.jsx`
- `src/App.css`
- `src/main.jsx`
- `src/index.css`
- `src/components/` - **ALL files** (all .jsx and .css files)
- `src/pages/` - **ALL files** (all .jsx and .css files)
- `src/assets/` - **ALL folders and images**
- `src/hooks/` - **ALL files**

### Public Directory (`public/`)
- `public/` - **ALL files** (logos, static assets)

## ❌ Files to EXCLUDE (Don't Send)

- `node_modules/` - **DO NOT SEND** (too large, will be recreated with `npm install`)
- `dist/` - **DO NOT SEND** (build output, will be recreated)
- `.git/` - **DO NOT SEND** (version control, optional)
- `.vscode/` - **DO NOT SEND** (editor settings, optional)
- `.idea/` - **DO NOT SEND** (IDE settings, optional)
- `*.log` - **DO NOT SEND** (log files)
- `.DS_Store` - **DO NOT SEND** (Mac system files)

## 📦 Recommended Package Structure

When sending the source code, create a zip file with this structure:

```
creaa-source-code.zip
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
├── index.html
├── README.md
├── BUILD_GUIDE.md
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   ├── index.css
│   ├── components/
│   │   ├── (all component files)
│   ├── pages/
│   │   ├── (all page files)
│   ├── assets/
│   │   ├── (all image folders)
│   └── hooks/
│       └── useScrollReveal.js
└── public/
    └── (all public files)
```

## 🚀 Quick Checklist

Before sending, verify you have:
- [ ] `package.json` file
- [ ] `package-lock.json` file
- [ ] `vite.config.js` file
- [ ] `index.html` file
- [ ] Complete `src/` folder with all subfolders
- [ ] Complete `public/` folder
- [ ] Documentation files (README.md, BUILD_GUIDE.md)
- [ ] NO `node_modules/` folder
- [ ] NO `dist/` folder

## 📝 Instructions for Recipient

The person receiving the code should:
1. Extract the zip file
2. Open terminal in the project folder
3. Run `npm install` (this will create `node_modules/`)
4. Run `npm run dev` to start development server

## 💡 Alternative: Use Git

If both parties have Git, you can:
1. Create a repository
2. Add `.gitignore` file (to exclude node_modules, dist, etc.)
3. Push to GitHub/GitLab
4. Share the repository link

This is the cleanest way to share code!

