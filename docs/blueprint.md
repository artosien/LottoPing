# **App Name**: Lottoping Web

## Core Features:

- PWA Installation: Enable users to install Lottoping as a Progressive Web App for an app-like experience without needing to download from an app store.
- Advanced Data Visualization: Present lottery data through interactive heatmaps and historical trend charts optimized for larger screens.
- Real-Time Results Engine: Deliver winning numbers to the user dashboard in real-time using WebSockets or Server-Sent Events.
- Smart Ticket Scanner: Utilize the browser’s getUserMedia API to allow users to scan physical tickets using their device's camera directly within the browser.
- Cross-Platform Sync: Ensure tickets saved on the mobile app are instantly visible on the web app using a unified Firebase backend. If ticket appears unlikely, LLM tool identifies which components in the image might lead to an incorrect interpretation of the results.
- Offline Access: Employ Service Workers to allow users to view saved tickets and the last 10 draw results even without an internet connection.
- Web Push Notifications: Send browser-level alerts for upcoming jackpots or 'check your ticket' reminders, even when the tab is closed.

## Style Guidelines:

- Primary color: Deep purple (#673AB7) to convey sophistication and trust, reflecting the app's focus on data and insights.
- Background color: Light gray (#F0F0F0), providing a clean, neutral backdrop that ensures high readability and focus on the content.
- Accent color: Teal (#00BCD4), offering a contrasting highlight for interactive elements and calls to action, adding a sense of modernity.
- Body and headline font: 'Inter', a sans-serif font known for its clarity and legibility on screens, ensuring a smooth reading experience.
- Code font: 'Source Code Pro' for displaying code snippets.
- Use a consistent set of minimalist icons to represent different lottery types, ticket actions, and data categories.
- Implement a responsive, mobile-first layout that expands into a multi-column dashboard on tablets and desktops, optimizing data presentation across devices.
- Incorporate subtle, smooth animations for data transitions and loading states to enhance the user experience without being distracting.