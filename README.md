<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1P3TIiPSR5t_5iu819Z1wxcTxiAeE294w

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

4. Access the app on your phone:
   - Ensure your phone is on the same Wi-Fi network.
   - Look for the "Network" URL in the terminal (e.g., `http://192.168.1.x:3000`).
   - **Important:** Use `http://` and NOT `https://`. Some mobile browsers (like Arc) strictly block self-signed certificates, so standard HTTP is required for local testing.
