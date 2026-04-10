# Daily Quote API Setup for Windows Task Scheduler

## Automatic Startup on Login (Windows)

Follow these steps to run the Daily Quote API automatically whenever you log in:

### Step 1: Create a Batch File
A batch file (start.bat) is already included in the project. This file:
- Checks if Node.js is installed
- Installs dependencies if needed
- Starts the server

### Step 2: Open Task Scheduler

1. Press `Win + R` and type `taskschd.msc`
2. Click "Create Basic Task" on the right panel

### Step 3: Configure Task

1. **Name:** Daily Quote API
2. **Description:** Start Daily Quote API on user login
3. **Trigger:** "At log on"
4. **Action:** "Start a program"
   - Program: `C:\Windows\System32\cmd.exe`
   - Add arguments: `/c start cmd /k "cd /d C:\Users\Tricia\OneDrive\Documents\GitHub\Daily-Quote-API && npm start"`
   - Start in: `C:\Users\Tricia\OneDrive\Documents\GitHub\Daily-Quote-API`

5. **Conditions:** Check "Run whether user is logged in or not"
6. **Finish**

### Step 4: Test

1. Restart your computer
2. The API should start automatically
3. Visit http://localhost:3000 in your browser

## Alternative: Using Startup Folder

1. Press `Win + R` and type `shell:startup`
2. Create a shortcut to start.bat
3. This will run the API whenever you log in

## Troubleshooting

- **Port 3000 already in use?** Change PORT in .env file
- **Node.js not found?** Ensure Node.js is installed and added to PATH
- **Command window closes?** Remove `start` from the command to keep window open

