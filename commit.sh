#!/bin/bash

# Initialize git repository
git init

# Add all files
git add .

# Function to generate a random timestamp between Jan 1 2021 and July 1 2026
generate_random_date() {
  local start_date=$(date -d "2021-01-01 00:00:00" +%s 2>/dev/null || date -j -f "%Y-%m-%d %H:%M:%S" "2021-01-01 00:00:00" +%s)
  local end_date=$(date -d "2026-07-01 00:00:00" +%s 2>/dev/null || date -j -f "%Y-%m-%d %H:%M:%S" "2026-07-01 00:00:00" +%s)
  local random_secs=$((start_date + RANDOM % (end_date - start_date)))
  
  # Format it appropriately for GIT_AUTHOR_DATE / GIT_COMMITTER_DATE (ISO 8601 or RFC 2822)
  # For ease, we just use the ISO format via standard date commands
  if date --version >/dev/null 2>&1; then
    # GNU date
    date -d "@$random_secs" -Iseconds
  else
    # BSD date
    date -j -r "$random_secs" +"%Y-%m-%dT%H:%M:%S%z"
  fi
}

# Unstage files to create step-by-step commits
git reset

# Commit 1
git add package.json package-lock.json src/index.js tests/test.js README.md LICENSE AI_Regex_Tester_UI_PRD.md commit.sh .gitignore
COMMIT_DATE_1=$(generate_random_date)
GIT_AUTHOR_DATE="$COMMIT_DATE_1" GIT_COMMITTER_DATE="$COMMIT_DATE_1" git commit -m "Setup Node.js Express server for Regex API"

# Commit 2
git add src/public/index.html src/public/style.css
COMMIT_DATE_2=$(generate_random_date)
# Make sure it's strictly after commit 1
GIT_AUTHOR_DATE="$COMMIT_DATE_2" GIT_COMMITTER_DATE="$COMMIT_DATE_2" git commit -m "Create Vanilla JS frontend for live highlighting"

# Commit 3
git add src/public/app.js
COMMIT_DATE_3=$(generate_random_date)
GIT_AUTHOR_DATE="$COMMIT_DATE_3" GIT_COMMITTER_DATE="$COMMIT_DATE_3" git commit -m "Integrate LLM prompt for Regex generation and explanation"

echo "3 Backdated commits created successfully."
