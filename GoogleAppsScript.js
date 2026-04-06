/**
 * Google Apps Script - Web Social Pro Lead Capture
 * 
 * This script receives form submissions from the website and saves them to Google Sheets
 * 
 * SETUP INSTRUCTIONS:
 * 1. Create a new Google Sheet named "Web Social Pro Leads"
 * 2. In the first row, add these headers:
 *    - Timestamp | First Name | Last Name | Email | Phone | Service | Message
 * 3. Go to Extensions > Apps Script in Google Sheets
 * 4. Delete any existing code and paste this script
 * 5. Save the project (name it something like "Lead Capture")
 * 6. Click "Deploy" > "New Deployment"
 * 7. Select Type: "Web app"
 * 8. Execute as: Your email
 * 9. Who has access: "Anyone"
 * 10. Copy the deployment URL
 * 11. Replace the SCRIPT_URL in the website HTML with this URL
 */

function doPost(e) {
  try {
    // Get the spreadsheet and sheet
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getActiveSheet();
    
    // Parse the incoming data
    let data;
    
    if (e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else if (e.parameter) {
      // Fallback for form-encoded data
      data = e.parameter;
    } else {
      throw new Error('No data received');
    }
    
    // Log the data for debugging
    Logger.log('Received data: ' + JSON.stringify(data));
    
    // Append the data to the sheet
    sheet.appendRow([
      data.timestamp || new Date().toLocaleString(),
      data.firstName || '',
      data.lastName || '',
      data.email || '',
      data.phone || '',
      data.service || '',
      data.message || ''
    ]);
    
    // Return success response with CORS headers
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'success',
        message: 'Data saved successfully'
      }))
      .setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    // Return error response
    Logger.log('Error: ' + error.toString());
    Logger.log('Stack: ' + error.stack);
    
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'error',
        message: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Test function - remove after testing
function testDoPost() {
  const testData = {
    timestamp: new Date().toLocaleString(),
    firstName: 'Test',
    lastName: 'User',
    email: 'test@example.com',
    phone: '+91 1234567890',
    service: 'HR & Recruitment',
    message: 'This is a test message'
  };
  
  const e = {
    postData: {
      contents: JSON.stringify(testData)
    }
  };
  
  const result = doPost(e);
  Logger.log('Test result: ' + result.getContent());
}
