# 🚀 Web Social Pro - Google Sheets Integration Setup Guide

## Overview
This guide walks you through connecting your website form to Google Sheets, so every lead is automatically captured in a spreadsheet.

---

## Step 1: Create a Google Sheet for Leads

1. **Go to Google Sheets**: https://sheets.google.com
2. **Click "Create"** (or + button)
3. **Name it**: "Web Social Pro Leads"
4. **In cell A1**, add these headers (each in its own column):
   - A1: `Timestamp`
   - B1: `First Name`
   - C1: `Last Name`
   - D1: `Email`
   - E1: `Phone`
   - F1: `Service`
   - G1: `Message`

Your sheet should look like this:
```
Timestamp | First Name | Last Name | Email | Phone | Service | Message
----------|------------|-----------|-------|-------|---------|----------
(data will appear here)
```

---

## Step 2: Set Up Google Apps Script

1. **In your Google Sheet**, go to: **Extensions** > **Apps Script**
2. **Delete any existing code** in the editor
3. **Copy and paste this code**:

```javascript
/**
 * Google Apps Script - Web Social Pro Lead Capture
 */

function doPost(e) {
  try {
    // Get the active sheet
    const sheet = SpreadsheetApp.getActiveSheet();
    
    // Parse the incoming data
    const data = JSON.parse(e.postData.contents);
    
    // Append the data to the sheet
    sheet.appendRow([
      data.timestamp,
      data.firstName,
      data.lastName,
      data.email,
      data.phone,
      data.service,
      data.message
    ]);
    
    // Return success response
    return ContentService.createTextOutput(JSON.stringify({
      status: 'success',
      message: 'Data saved successfully'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    Logger.log('Error: ' + error);
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. **Save the project**: Press **Ctrl+S** (or Cmd+S on Mac)
5. **Name it**: "Web Social Pro - Lead Capture" (when prompted)

---

## Step 3: Deploy as Web App

1. **Click "Deploy"** button (top right)
2. **Click "New Deployment"**
3. **Select Deployment type**: 
   - Click the dropdown and choose **"Web app"**
4. **Configuration**:
   - **Execute as**: Your email address
   - **Who has access**: Select **"Anyone"**
5. **Click "Deploy"**
6. **You'll see a deployment ID** - copy the full URL that appears

**The URL will look like:**
```
https://script.google.com/macros/s/YOUR_SCRIPT_ID/usercopy
```

⚠️ **IMPORTANT**: Save this URL! You'll need it in Step 4.

---

## Step 4: Connect Website to Google Sheets

1. **Open the HTML file** you received: `index.html`
2. **Find this line** (around line 590):
   ```javascript
   const SCRIPT_URL = 'https://script.google.com/macros/d/YOUR_SCRIPT_ID/usercopy';
   ```
3. **Replace `YOUR_SCRIPT_ID`** with the Script ID from Step 3
   - Example:
   ```javascript
   const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby1234567890ABC/usercopy';
   ```
4. **Save the HTML file**

---

## Step 5: Test the Integration

1. **Open your website** in a browser
2. **Click "Get Started"** button
3. **Fill out the form** with test data
4. **Click "Send Message"**
5. **You should see**: "Thank you! Your information has been received."
6. **Go to your Google Sheet** and refresh - your data should be there! ✓

---

## How It Works

```
Website Form → Website JavaScript → Google Apps Script → Google Sheet
     ↓              ↓                      ↓                   ↓
User fills   Form collects      Script validates      Leads stored
out form     data and sends      and saves data       automatically
             to Google          to the sheet
```

---

## Frequently Asked Questions

### Q: Will my data be secure?
**A:** Yes. Google Sheets is secure and encrypted. Only you can access your Google Sheet unless you share it.

### Q: What if the form doesn't submit?
**A:** Check:
1. Script URL is correct and copied exactly
2. Google Apps Script is deployed properly
3. Browser console for errors (F12 > Console)

### Q: Can I customize the form fields?
**A:** Yes! Edit the HTML form and Google Apps Script to match your needs.

### Q: How do I modify the form fields?

**To add a new field** (example: Company Name):

1. **In HTML**, add this inside the form (around line 480):
```html
<div class="form-group">
    <label for="company">Company Name</label>
    <input type="text" id="company" name="company">
</div>
```

2. **In Google Sheet**, add a new column header: "Company" in column H

3. **In Google Apps Script**, add this field to the appendRow:
```javascript
sheet.appendRow([
  data.timestamp,
  data.firstName,
  data.lastName,
  data.email,
  data.phone,
  data.company,      // ADD THIS LINE
  data.service,
  data.message
]);
```

---

## Quick Reference: Script Deployment URL

**Format**: `https://script.google.com/macros/s/{SCRIPT_ID}/usercopy`

Where `{SCRIPT_ID}` is your unique deployment ID from Google Apps Script.

---

## Support

If you have issues:
1. Check the Google Apps Script **Executions** log for errors
2. Verify the Script URL is exactly correct
3. Make sure Google Sheet headers match the script
4. Try submitting again with fresh data

---

## Additional Features You Can Add

- **Email confirmation** when leads submit
- **Webhook notifications** to Slack or Discord
- **Automatic email responses** to leads
- **Lead scoring** based on service selected
- **WhatsApp API integration** for automatic messages

Contact Ayan Sarkar for custom enhancements:
📧 websocialproindia@gmail.com
📲 +91 8900401186

---

**Version**: 1.0 | Created: 2024 | Web Social Pro
