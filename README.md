# Campus Coffee Shop

A small JavaScript coffee shop application for Software Construction Lab 10 (Version Control).

## Features
- Display coffee and sandwich prices.
- Select coffee, sandwich, or both.
- Calculate the order total.
- Process a demo payment.
- Update menu prices.

## Run the application
1. Open this folder in Visual Studio Code.
2. Open `index.html` in a browser (or use the VS Code Live Server extension).
3. Select items and click **Calculate Total**.
4. Click **Process Payment** to display the demo payment confirmation.
5. Change prices and click **Update Prices**.

No backend or real payment is used. Payment is only simulated for the lab demonstration.

## Run tests
Install Node.js, open a terminal in this folder, and run:

```bash
node --test
```

## Git and GitHub workflow
Replace the example name/email with your own:

```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
git init
git status
git add .
git commit -m "Initial coffee shop application"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/coffee-shop-version-control.git
git remote -v
git push -u origin main
```

Create an empty GitHub repository named `coffee-shop-version-control` first. Do not initialize it with a README if you are pushing this existing local project.

## Demonstrate a branch and merge (optional but useful)
```bash
git switch -c update-menu
```
Make a small change in the project, save it, then run:

```bash
git status
git add .
git commit -m "Update coffee shop menu"
git switch main
git merge update-menu
git push
git branch
```

## Suggested screenshots for the lab record
1. Project files open in VS Code.
2. Coffee Shop application running in browser.
3. Terminal showing `git init` and `git status`.
4. Terminal showing successful `git commit`.
5. GitHub repository page showing uploaded files.
6. Terminal showing successful `git push`.
7. (Optional) Branch and merge commands.
