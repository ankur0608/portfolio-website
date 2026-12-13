# Spatial WebGL & Full-Stack Portfolio (Dual Edition)

Deploy this whole folder as one static Vercel project. Run `vercel login` and then
`vercel --prod` in this directory. Use the Other framework preset with no build
command and the project root as the output directory.

Share the root URL. A fresh visit opens the new UI. The header and footer
switches load the other HTML document and restore the root address. The old
edition is remembered in browser history for refresh. To send someone directly
to the old edition, append `/old-ui.html` to the domain.

Two self-contained main HTML editions sharing `assets/` and powered by **HTML5, CSS3, vanilla JavaScript, Three.js, GLSL shaders, GSAP ScrollTrigger, and Lenis**:

- **`index.html` (New UI — Kaelen Vey)**: Crystalline Arctic Monolith hero, local looping WebM backdrop video (`assets/video/arctic-monolith-loop.webm`) + GLSL shader overlay, Apple-style 72-frame scroll sequence, interactive 3D Studio Workstation with live `KaelenOS` monitor + terminal, and a Bruno Simon-inspired 3D Physics Stack Sandbox (`css/`, `js/`).
- **`old-ui.html` (Old UI — Alexander Vance)**: Liquid-chrome morphing core hero, GLSL ambient backdrop, Apple-style 72-frame scroll sequence, interactive 3D Orbital Skills Universe, and 3D Laptop/Desktop/Phone horizontal project showcase (`old-ui/css/`, `old-ui/js/`).

Both HTMLs include header & footer edition switch links (`OLD UI ↗` / `NEW UI ↗`) and run locally via:

```powershell
npx serve .
```
