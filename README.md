

# FAQ Page

An interactive Frequently Asked Questions (FAQ) application built with React and Tailwind CSS. The application features expandable FAQ sections, an option to expand or collapse all questions, and a persistent dark mode theme for a comfortable browsing experience.

## 🌐 Live Demo

[View Live Demo](https://martynas-mockapetris.github.io/FAQ-Page/)

## ✨ Features

- **Interactive FAQ Sections** – Expand and collapse individual questions to reveal their answers.
- **Expand All / Collapse All** – Open or close all FAQ sections with a single click.
- **Dark Mode** – Switch between light and dark themes with a dedicated toggle.
- **Persistent Theme Preference** – Saves the selected theme in localStorage, keeping the preference after refreshing the page.
- **Automatic Scrolling** – Smoothly scrolls to the selected FAQ item when a question is opened.
- **Responsive Design** – Adapts the layout to different screen sizes using Tailwind CSS responsive utilities.
- **Smooth Animations** – Includes transitions for expanding answers, theme changes, and interactive elements.
- **Reusable Components** – Separates the FAQ list and individual FAQ items into reusable React components.
- **Dynamic FAQ Content** – Stores questions and answers in a separate data file, making content easy to manage and update.

## 🛠️ Technologies Used

- **React** – JavaScript library for building interactive user interfaces.
- **JavaScript (ES6+)** – Application logic and interactive functionality.
- **Tailwind CSS** – Utility-first CSS framework for responsive styling and visual design.
- **Vite** – Frontend build tool and development server.
- **React Hooks** – `useState`, `useEffect`, and `useRef` for managing state, side effects, and DOM references.
- **Local Storage API** – Persists the user's dark mode preference.
- **Boxicons** – Icons for theme switching and FAQ expand/collapse controls.

## 🚀 Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/Martynas-Mockapetris/FAQ-Page.git
   ```

2. Navigate to the project directory:
   ```bash
   cd FAQ-Page
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## 📚 What I Practiced

- Building reusable React components and organizing application structure.
- Managing component state with the `useState` Hook.
- Using `useEffect` to synchronize application state with localStorage and handle DOM interactions.
- Working with `useRef` to access DOM element properties such as `scrollHeight`.
- Implementing interactive accordion functionality.
- Managing individual and global expand/collapse states.
- Persisting user preferences using localStorage.
- Manipulating document-level CSS classes for theme switching.
- Implementing smooth scrolling with the browser's `scrollIntoView()` API.
- Creating responsive layouts and transitions with Tailwind CSS.
- Separating application content from presentation logic using external data files.

## 👨‍💻 Author

**Martynas Mockapetris**

- GitHub: [Martynas-Mockapetris](https://github.com/Martynas-Mockapetris)

## 📄 License

This project is created for educational and portfolio purposes.

