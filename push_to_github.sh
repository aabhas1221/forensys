#!/usr/bin/env bash
set -e
if ! command -v gh >/dev/null 2>&1; then
  echo "Please install GitHub CLI (gh) and authenticate first: https://cli.github.com/"
  exit 1
fi
read -p "GitHub username: " GITHUB_USER
REPO_NAME="forensys"
echo "Creating private repo $GITHUB_USER/$REPO_NAME ..."
gh repo create "$GITHUB_USER/$REPO_NAME" --private --confirm
git init
git add .
git commit -m "Initial ForenSys commit"
git branch -M main
git remote add origin "https://github.com/$GITHUB_USER/$REPO_NAME.git"
git push -u origin main
echo "✅ Pushed to https://github.com/$GITHUB_USER/$REPO_NAME"
