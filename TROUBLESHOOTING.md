# 🔧 TROUBLESHOOTING GUIDE - postData Error Fix

## Error You Saw:
```
Error: TypeError: Cannot read properties of undefined (reading 'postData')
```

---

## ✅ What Was Wrong (FIXED):

The original Google Apps Script was trying to read `e.postData.contents` but the `e` object wasn't properly structured. This happens when:
- The script endpoint wasn't properly deployed
- The content-type headers weren't set correctly
- The fetch request didn't include proper CORS handling

---

## ✅ What We Fixed:

### 1. **Updated Google Apps Script** (`GoogleAppsScript.js`)
   - Added error handling for undefined postData
   - Added fallback for alternative data formats
   - Added proper logging for debugging
   - Includes a test function

### 2. **Updated Website** (`index.html`)
   - Changed fetch to use `mode: 'no-cors'` for CORS compliance
   - Added Content-Type headers
   - Improved error handling
   - Added validation that Script URL is configured

---

## 🚀 FRESH SETUP (Follow This Exactly):

### Step 1: Create Google Sheet
```
1. Go to https://sheets.google.com
2. Create new sheet: "Web Social Pro Leads"
3. Add headers in Row 1:
   A1: Timestamp
   B1: First Name
   C1: Last Name
   D1: Email
   E1: Phone
   F1: Service
   G1: Message
4. SAVE the sheet
```

### Step 2: Delete Old Script (Important!)
```
If you had a previous script:
1. Go to Extensions > Apps Script
2. Click the trash/delete icon
3. Start fresh with the new script
```

### Step 3: Add New Google Apps Script
```
1. In Google Sheet: Extensions > Apps Script
2. Delete ALL existing code
3. Copy ENTIRE code from: GoogleAppsScript.js
4. Press Ctrl+S to save
5. Name the project: "Web Social Pro Lead Capture"
```

### Step 4: Test the Script (Very Important!)
```
1. In Apps Script editor, find function: testDoPost()
2. Click on it to select it
3. Click the "▶️ Run" button (top)
4. First time: Authorize the app with your Google account
5. Wait for execution to complete
6. Click "Executions" tab on left
7. Look for your test run - should show "COMPLETED"
```

If test failed:
- Check the Execution log for exact error
- Make sure all headers are in Row 1 of the sheet
- Try again

### Step 5: Deploy as Web App (Correctly!)
```
1. Click "Deploy" button (top right)
2. Click "New Deployment"
3. Select deployment type: "Web app"
4. Execute as: Your email address
5. Who has access: "Anyone"
6. Click "Deploy"
7. When it shows the deployment ID, COPY THE FULL URL

Example URL:
https://script.google.com/macros/s/AKfycbyAbcD123xyz/usercopy
           ↑ Important: use /s/ not /d/
```

### Step 6: Update Website HTML
```
1. Open: index.html (in text editor)
2. Find line 915-917:
   const SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/usercopy';
3. Replace YOUR_SCRIPT_ID with the actual ID from Step 5
4. Example:
   const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyAbcD123xyz/usercopy';
5. SAVE the file
```

### Step 7: Test the Form
```
1. Open index.html in your browser (double-click it)
2. Click "Get Started"
3. Fill out ALL fields:
   - First Name: Test
   - Last Name: User
   - Email: test@youremail.com
   - Phone: +91 1234567890
   - Service: HR & Recruitment
   - Message: Testing the form
4. Click "Send Message"
5. You should see: "✓ Thank you! Your information has been received"
6. Check your Google Sheet - the data should be there!
```

---

## 🎯 Key Differences in Fixed Version:

### Before (Broken):
```javascript
const data = JSON.parse(e.postData.contents);
```

### After (Fixed):
```javascript
let data;

if (e.postData && e.postData.contents) {
  data = JSON.parse(e.postData.contents);
} else if (e.parameter) {
  data = e.parameter;
} else {
  throw new Error('No data received');
}
```

---

## ✅ Checklist for Success:

- [ ] Google Sheet created with correct headers
- [ ] Old script deleted (if you had one)
- [ ] New Google Apps Script pasted correctly
- [ ] Script was tested with testDoPost() - COMPLETED status
- [ ] Script deployed as Web app with "Anyone" access
- [ ] Deployment URL copied correctly
- [ ] Website HTML updated with your Script ID
- [ ] Script URL does NOT contain YOUR_SCRIPT_ID (it's replaced with real ID)
- [ ] Form tested and data appears in Google Sheet

---

## 🚨 If It Still Doesn't Work:

### Check 1: Script URL Format
```
WRONG:  https://script.google.com/macros/d/YOUR_SCRIPT_ID/usercopy
RIGHT:  https://script.google.com/macros/s/YOUR_SCRIPT_ID/usercopy
                                            ↑ important: /s/ not /d/
```

### Check 2: Google Apps Script Execution Log
```
1. Go to Google Apps Script editor
2. Click "Executions" on left sidebar
3. Look for recent runs
4. Click on them to see errors
5. Common errors:
   - "Script must have authorization scope"
   - "Cannot access spreadsheet"
   - "Invalid sheet name"
```

### Check 3: Browser Console
```
1. Press F12 in your browser
2. Go to "Console" tab
3. Look for any JavaScript errors
4. Check if fetch request was sent (Network tab)
```

### Check 4: Sheet Permissions
```
1. Make sure you can edit the Google Sheet
2. Try accessing it in a new tab
3. Verify headers are exactly:
   Timestamp | First Name | Last Name | Email | Phone | Service | Message
```

---

## 📝 Script URL Location in Code:

**In index.html, around line 915:**
```javascript
// ⚠️ IMPORTANT: Replace YOUR_SCRIPT_ID with your actual Google Apps Script deployment ID
// Format: https://script.google.com/macros/s/{YOUR_SCRIPT_ID}/usercopy
const SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/usercopy';
```

---

## 💡 Advanced: Debugging Steps

If you want to see exactly what's happening:

### 1. Enable logging in Apps Script:
```javascript
Logger.log('Received: ' + JSON.stringify(data));
```

### 2. View logs:
- In Google Apps Script, click "Executions" tab
- Click on a recent execution
- Logs appear on the right

### 3. Check what data arrived:
```javascript
// In doPost function
Logger.log('Entire event object: ' + JSON.stringify(e));
Logger.log('postData: ' + e.postData);
Logger.log('Contents: ' + e.postData.contents);
```

---

## 📞 Still Having Issues?

1. **Check the SETUP_GUIDE.md** - it has detailed step-by-step instructions
2. **Review QUICK_CHECKLIST.txt** - verify you completed every step
3. **Contact support**:
   - Email: websocialproindia@gmail.com
   - WhatsApp: +91 8900401186
   - Include: Script URL (with ID masked), error message, screenshot of console

---

## 🎉 Success Signs:

✅ Form submits without error  
✅ Success message appears  
✅ Modal closes after 3 seconds  
✅ Data appears in Google Sheet  
✅ Timestamp auto-populated  
✅ All fields captured correctly

---

**Version:** 2.0 - Fixed Edition  
**Date:** April 6, 2024  
**Status:** Ready to Deploy
