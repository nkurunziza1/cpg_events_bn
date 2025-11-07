export const htmlTemplate = (title, description, image, eventUrl = "") => `
<!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <style>
      body {
        font-family: 'Arial', sans-serif;
        background-color: #f4f4f4;
        padding: 20px;
      }

      .email-container {
        max-width: 600px;
        border: 2px solid;
        margin: 0 auto;
        background-color: #ffffff;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
      }

      .blog-title {
        font-size: 24px;
        font-weight: bold;
        color: #333333;
        margin-bottom: 10px;
      }

      .blog-description {
        font-size: 16px;
        color: #666666;
        line-height: 1.6;
        margin-bottom: 20px;
      }

      .blog-image {
        max-width: 100%;
        height: auto;
        margin-bottom: 20px;
      }

      .footer {
        text-align: center;
        color: #999999;
        font-size: 12px;
        margin-top: 20px;
      }
      .log {
        display: flex;
        width: 100%;
        align-items: center; 
        justify-content: space-between;
      }
    </style>
  </head>
  <body>
    <div class="email-container">
      <div class="log">
      <h2 class="blog-title">${title}</h2>
      </div>
      ${image ? `<img src="${image}" alt="Image" class="blog-image">` : ""}
      <p class="blog-description">${description}</p>
      ${
        eventUrl
          ? `
      <div style="text-align: center; margin: 30px 0;">
        <a href="${eventUrl}" style="background-color: #DC2626; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block; border: 2px solid #000;">View Event Details</a>
      </div>
      `
          : ""
      }
      <p class="footer">This email was sent from CPG Rwanda Events. © 2025 CPG</p>
    </div>
  </body>
  </html>
`;
