# Galaxy Atlas

Galaxy Atlas is an interactive scientific-popular space atlas built with Next.js App Router, TypeScript, Tailwind CSS, and local TypeScript data files.

The project includes pages for the main landing view, object atlas, detailed object pages, comparison, space events, quiz, and about section. Data is local for now and can later be replaced with NASA/API-backed records.

## Install

```bash
npm install
```

## Run only on this device

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

`localhost` means "this current device". If you open `localhost` on your phone, it will point to the phone itself, not to the computer running the Next.js server.

## Run for other devices in the same Wi-Fi network

Use:

```bash
npm run dev:host
```

This starts Next.js with:

```bash
next dev --hostname 0.0.0.0
```

Then open the site from another device with:

```text
http://LOCAL_IP:3000
```

Example:

```text
http://192.168.1.25:3000
```

Your phone and computer must be connected to the same Wi-Fi network. Some public or guest Wi-Fi networks block device-to-device access, so a normal home network works best.

## How to find LOCAL_IP on Windows

1. Open Command Prompt or PowerShell.
2. Run:

```bash
ipconfig
```

3. Find your active Wi-Fi adapter.
4. Copy the `IPv4 Address`, for example:

```text
192.168.1.25
```

5. On your phone or another computer connected to the same Wi-Fi, open:

```text
http://192.168.1.25:3000
```

If it does not open, check that the development server is still running and that Windows Firewall allows Node.js/Next.js network access.

## Build

```bash
npm run build
```

## Recommended order

The recommended deployment flow is:

1. Create the local project.
2. Push it to GitHub.
3. Import the GitHub repository into Vercel.
4. Vercel will automatically deploy new versions after every push.

This is the cleanest workflow because GitHub becomes the source of truth and Vercel can rebuild the public site whenever the `main` branch changes.

## Deploy to Vercel from GitHub

Running with `dev:host` only makes the site available inside the same local Wi-Fi network. To make Galaxy Atlas available from anywhere, deploy it to the internet.

Steps:

1. Create a GitHub repository named `galaxy-atlas`.
2. Push this project to GitHub.
3. Open Vercel.
4. Click `Add New Project`.
5. Import the GitHub repository.
5. Keep the default Next.js settings.
6. Click `Deploy`.
7. Get the public URL from Vercel.

The production URL will look similar to:

```text
https://galaxy-atlas.vercel.app
```

After deployment, the site is no longer limited to your Wi-Fi network and can be opened from anywhere with internet access.

## Deploy to Vercel directly from local computer

This works even before the project is pushed to GitHub.

PowerShell on Windows:

```powershell
./deploy-vercel.ps1
```

Or run the deployment script manually:

```bash
npm run deploy:vercel
```

Vercel may ask you to log in, choose an account, confirm project settings, and select whether this should be a production deployment. Do not add Vercel tokens or secret values to this repository.

On macOS or Linux, you can also run:

```bash
chmod +x deploy-vercel.sh
./deploy-vercel.sh
```

## Push existing project to GitHub

Create an empty GitHub repository named `galaxy-atlas`, then run these commands from the project folder:

```bash
git init
git add .
git commit -m "Initial Galaxy Atlas"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/galaxy-atlas.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your real GitHub username.

Important deployment hygiene:

- Do not add secret tokens to the repository.
- Do not hardcode Vercel tokens.
- Do not commit `.env.local`.
- Keep generated folders such as `node_modules`, `.next`, and `.vercel` out of Git.

## Notes

- All internal links use relative app routes such as `/atlas`, `/compare`, and `/objects/earth`.
- There are no paid APIs and no required API keys.
- The current object and event data is approximate/demonstrational in places and is structured for easy replacement with more precise sources later.
