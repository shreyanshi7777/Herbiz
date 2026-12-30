# HerBiz

HerBiz is a front-end prototype for a women-focused entrepreneurship and networking platform. It brings business discovery, practical learning resources, confidence-building prompts, a personal achievement portfolio and a community feed into one place.

## What's included

- Responsive landing page with a bold editorial visual style.
- Explore section with sample women-led businesses, search and category filtering.
- Her Daily Boost: rotating encouragement messages.
- Resource hub linking to external information portals.
- Portfolio builder for recording achievements and milestones (saved in the current browser using localStorage).
- HerBiz Circle: sample posts, likes, comments, connect actions and a local photo/video post composer.
- English, Hindi and Telugu language selector.
- Local image assets, including community, handmade-product and pottery-making photos.

## Run locally

No build step or package installation is required.

1. Download or clone this repository.
2. Open the `HerBiz` folder.
3. Open `index.html` in a browser.

For a smoother development workflow, open the folder in VS Code and use the **Live Server** extension, then choose **Open with Live Server** on `index.html`.

## Git setup

From the project folder:

```bash
git init
git add .
git commit -m "Add HerBiz front-end prototype"
```

Then connect your team's Git remote and push using the repository URL supplied by your team:

```bash
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

If the repository already exists and is cloned, simply copy these project files into the repository, then run `git add`, `git commit` and `git push`.

## Important prototype notes

This is a front-end demo for hackathon testing and evaluation, not a production multi-user service.

- Business profiles and community posts are sample/demo content.
- Portfolio entries and basic feed interactions are stored locally in the browser; they are not shared between users or devices.
- Selected photo/video previews are local browser previews and are not uploaded to a server. They may not remain available after refresh.
- There is no real account authentication, database, investor verification, messaging backend or moderation service yet.
- External resource links open third-party websites. HerBiz is not presented as an official government portal or government-affiliated service.

For a production release, add a secure backend, user authentication, database, media storage, reporting/moderation, privacy controls and verified organisation/investor profiles.

## Project structure

```text
HerBiz/
├── index.html
├── styles.css
├── app.js
├── README.md
├── .gitignore
└── assets/
    ├── women-collaboration.webp
    ├── women-business-market.webp
    ├── handmade-textile.webp
    └── pottery-maker.webp
```
