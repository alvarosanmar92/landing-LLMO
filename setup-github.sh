#!/bin/bash

# GitHub Repository Setup Script
# This script helps you connect your local repository to GitHub

echo "🚀 GitHub Repository Setup"
echo "=========================="
echo ""

# Check if git is available
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Xcode Command Line Tools first:"
    echo "   xcode-select --install"
    exit 1
fi

echo "✅ Git is installed"
echo ""

# Get GitHub username
read -p "Enter your GitHub username: " GITHUB_USERNAME
if [ -z "$GITHUB_USERNAME" ]; then
    echo "❌ Username is required"
    exit 1
fi

# Get repository name
read -p "Enter your repository name (default: landing-LLMO): " REPO_NAME
REPO_NAME=${REPO_NAME:-landing-LLMO}

echo ""
echo "📝 Repository details:"
echo "   GitHub username: $GITHUB_USERNAME"
echo "   Repository name: $REPO_NAME"
echo ""

# Initialize git if not already done
if [ ! -d ".git" ]; then
    echo "📦 Initializing git repository..."
    git init
fi

# Check if there are changes to commit
if [ -n "$(git status --porcelain)" ]; then
    echo "📝 Adding files and creating initial commit..."
    git add .
    git commit -m "Initial commit: Landing page from Figma design"
    echo "✅ Initial commit created"
else
    echo "ℹ️  No changes to commit (repository might already be initialized)"
fi

# Set branch to main
git branch -M main

# Check if remote already exists
if git remote get-url origin &> /dev/null; then
    echo "⚠️  Remote 'origin' already exists"
    read -p "Do you want to update it? (y/n): " UPDATE_REMOTE
    if [ "$UPDATE_REMOTE" = "y" ] || [ "$UPDATE_REMOTE" = "Y" ]; then
        git remote set-url origin "https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"
        echo "✅ Remote URL updated"
    fi
else
    echo "🔗 Adding remote repository..."
    git remote add origin "https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"
    echo "✅ Remote added"
fi

echo ""
echo "=========================================="
echo "✅ Local repository is ready!"
echo ""
echo "📋 Next steps:"
echo "   1. Create the repository on GitHub:"
echo "      👉 https://github.com/new"
echo "      Name: $REPO_NAME"
echo "      (Do NOT initialize with README, .gitignore, or license)"
echo ""
echo "   2. After creating the repository, run:"
echo "      git push -u origin main"
echo ""
echo "   3. If you need authentication, create a Personal Access Token:"
echo "      https://github.com/settings/tokens"
echo "=========================================="
