# Angular Calendar with Notes

A modern, standalone **Angular calendar application** that allows users to manage personal notes for each date. The app features seamless month navigation, persistent storage via `localStorage`, and a built-in theme switcher for dark/light mode.

---

## ✨ Features

- **Month Navigation** – Easily move between months using *Prev* / *Next* buttons.
- **Date Selection** – Click any day to select it and view or edit associated notes.
- **Persistent Notes** – Add, edit, and save notes for each date. All notes are automatically stored in `localStorage` and persist across browser sessions.
- **Dark / Light Mode** – Toggle between themes with a single click. The selected theme is also saved in `localStorage`.
- **Responsive Design** – Clean, grid‑based layout that adapts to desktop and mobile screens.
- **Today Highlight** – The current day is highlighted in yellow for quick orientation.
- **Selected Date Highlight** – The currently selected date is clearly marked in blue.

---

| Light Mode | Dark Mode |
|------------|-----------|
| ![Calendar Light Mode]| ![Calendar Dark Mode] |

---

## 🛠️ Built With

- [Angular](https://angular.io/) (v16+) – Standalone components architecture
- TypeScript
- HTML5 & CSS3
- Web Storage API (`localStorage`)

---

## 📦 Installation

Follow these steps to get the app up and running locally.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm (comes with Node.js)

### Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/JahanzaibJameel/My-mini-calendar
   cd My-mini-calendar
Install dependencies


npm install 

Run the development server


ng serve --open
The application will automatically open in your default browser at http://localhost:4200/.

🚀 Usage
Use the Prev and Next buttons to navigate between months.

Click on any date cell to select it.

A text area will appear below the calendar. Type your note for the selected date – it is saved automatically.

Click the theme toggle button (usually a sun/moon icon) to switch between light and dark modes. Your preference is remembered the next time you visit.

📁 Project Structure

src/
 └─ app/
     ├─ app.component.ts       # Core logic: calendar generation, note handling, theme toggling
     ├─ app.component.html     # Main template for the calendar UI
     ├─ app.component.css      # Styles for the calendar, theme modes, and responsive layout
🔮 Future Improvements
Event Reminders – Add notifications or alarms for important notes.

Google Calendar Integration – Sync notes with Google Calendar API.

Mobile‑Optimised Interactions – Improve touch gestures and layout for smaller screens.

Drag & Drop Support – Rearrange notes or events visually.

Export / Import Notes – Allow backup and restore of note data.

📄 License
This project is licensed under the MIT License – see the LICENSE file for details.

🤝 Contributing
Contributions, issues, and feature requests are welcome!
Feel free to check the issues page or submit a pull request.

👤 Author
Jahanzaib Jameel

⭐ Show Your Support
If you find this project useful, please give it a ⭐ on GitHub – it helps others discover it too!