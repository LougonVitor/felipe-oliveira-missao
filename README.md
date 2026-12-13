# 🏛️ Felipe Oliveira — Campaign Website

Official campaign website for **Felipe Oliveira (Bombeiro Oliveira)**, a firefighter and federal deputy candidate for Espírito Santo, Brazil. A single-page site that presents his background, his six policy proposals, the party's mission and ways to support the campaign.

> 🔗 Live at [felipeoliveira14.com.br](https://felipeoliveira14.com.br)

---

## 📷 Preview

![Home](docs/images/home.jpg)

| Proposals | Mobile |
| --- | --- |
| ![Proposals](docs/images/proposals.jpg) | <img src="docs/images/mobile.jpg" alt="Mobile" width="280" /> |

---

## ✨ Features

- **Hero** with campaign slogan, key stats and calls to action.
- **About / Career** section with the candidate's background.
- **Proposals:** six policy fronts presented as numbered cards.
- **Party mission** section and **contact** links to social media.
- Animated entrances with **Framer Motion**, custom cursor and a fixed "vote" banner.
- Fully responsive layout with a mobile menu.
- Open Graph meta tags for rich link previews on WhatsApp and social networks.
- All campaign content is centralized in `src/lib/content.ts`, so texts can be updated without touching the components.

## 📂 Project Structure

```
front-end/
├── public/              # Static files and link preview image
├── src/
│   ├── assets/          # Candidate and supporter photos
│   ├── components/      # Navbar, Hero, About, Proposals, PartyMission, Contact, Footer…
│   ├── lib/
│   │   ├── content.ts   # All campaign texts and data
│   │   └── cn.ts        # className helper (clsx + tailwind-merge)
│   ├── App.tsx
│   └── styles.css       # Tailwind and theme variables
└── index.html           # SEO and Open Graph tags
```

## 🛠️ Tech Stack

- **React** ⚛️
- **TypeScript** 🔷
- **Vite** ⚡
- **Tailwind CSS** 💨
- **Framer Motion** 🎞️
- **Lucide / React Icons** 🎨

## 🚀 Running Locally

```sh
cd front-end
npm install
npm run dev
```

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the dev server at http://localhost:5173 |
| `npm run build` | Type-checks and builds for production |
| `npm run preview` | Serves the production build |

---

## 📜 License

This project is licensed under the **MIT License**.

Made with ❤️ by [VitorLougon](https://github.com/LougonVitor)! 🚀
