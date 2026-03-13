# CS50 To-Do List

## Video Demo

<URL https://www.youtube.com/watch?v=lrrdUlkZH6c>

## Description

This project is a **To-Do List web application** built as my final project for CS50x. It is a lightweight, responsive, and interactive task manager that runs entirely inside the browser. The application enables users to add tasks, mark them as complete, delete tasks, and filter them between active, completed, and all. All data is persisted using the browser’s **localStorage**, which means tasks remain saved even if the browser is closed or the page is refreshed.

I chose to build a to-do list application because of my personal need for productivity tools. As a student, I deal with multiple academic and personal tasks throughout the day. Often, while engaging in deep work or long study sessions, I lose track of smaller tasks or deadlines. This project addresses that problem by giving me a simple yet effective way to record, manage, and review tasks. At the end of each day, moving tasks from “active” to “completed” provides a sense of satisfaction and closure.

---

## Inspiration

The inspiration behind this project was my own daily routine. I frequently find myself juggling assignments, coursework, self-learning goals, and personal errands. Without an organized system, tasks slip through the cracks. While many task management apps exist, I wanted to build my own version as a learning experience. Creating this application not only solved a real problem for me but also allowed me to practice the programming and problem-solving skills I learned in CS50.

---

## Features

- **Add Tasks**: Users can add tasks with a simple input field and button.
- **Mark Complete/Undo**: Each task can be marked as completed or returned back to active.
- **Delete Tasks**: Tasks can be removed from the list at any time.
- **Filters**: Switch between _All_, _Active_, and _Completed_ tasks.
- **Persistent Storage**: All tasks are stored in the browser’s localStorage so that data remains after refreshing.
- **Dark/Light Mode**: The application has a toggle that lets the user switch between dark mode (default) and light mode.
- **Responsive UI**: The interface is centered, minimal, and adapts to different screen sizes.
- **Animations and Modern Design**: Hover effects, transitions, and Google Fonts create a modern, polished look.

---

## Design Choices

The application was intentionally built with **HTML, CSS, and Vanilla JavaScript** only, without frameworks. This choice demonstrates a strong grasp of web development fundamentals: manipulating the DOM, handling user input, and using browser storage.

For styling, I implemented a **dark theme by default**, with the option to toggle to light mode. The dark theme uses black and white with minimal accent colors for a clean and professional appearance. The fonts are loaded from **Google Fonts (Poppins)**, giving the app a modern, approachable style. CSS transitions were added for hover effects on buttons and list items, improving the user experience and making the app more visually appealing for presentation.

I used **localStorage** instead of a backend database. This decision was guided by the project’s scope and deadline: localStorage is simple, reliable, and sufficient for persisting tasks for one user. If I were to expand this project in the future, I would migrate to a backend with authentication to support multiple users.

---

## Challenges

The hardest part of the project for me was not the programming logic itself, but the **execution and design**. While I did not struggle much with JavaScript functions, I often had to revisit my CSS knowledge to achieve the effects I wanted. For example, implementing hover animations and remembering the correct CSS properties sometimes required me to review my notes and CS50 lectures. Planning the structure of the HTML and deciding where to attach event listeners in JavaScript also required careful thought.

Another small challenge was ensuring that the **dark/light mode toggle** worked consistently and that the mode persisted when the user refreshed the page. This was solved by saving the user’s mode preference in localStorage as well.

---

## What I Learned

Through this project I gained confidence in:

- Writing clean and modular **JavaScript** functions.
- Manipulating the **DOM** dynamically (creating, appending, and removing elements).
- Using **localStorage** to persist data across sessions.
- Strengthening my **CSS knowledge**, especially regarding flexbox, centering, transitions, and hover effects.
- Designing a minimal but functional **UI/UX**.
- The importance of breaking a project into smaller features and completing them step by step.

---

## Future Improvements

If I had more time, I would expand this project with the following features:

1. **Categories**: Organize tasks into categories such as “College,” “Self-learning,” or “Personal.” This would help users group tasks by context.
2. **Deadlines**: Add due dates to tasks with reminders for upcoming deadlines.
3. **Mobile App**: Convert this into a mobile application using frameworks like React Native or Flutter so I could use it on my phone.
4. **Export/Import**: Allow users to export tasks as a JSON file and re-import them later.
5. **Multi-user Support**: With a backend and authentication, different users could save their tasks on the same platform.

---

## How to Run

1. Clone or download this repository.
2. Open the `project/` folder.
3. Double-click `index.html` to open it in a web browser.
4. Start adding and managing tasks!

No additional setup or dependencies are required. The app runs entirely in the browser.

---

## Acknowledgments

- Thanks to **CS50x** for giving me the foundational skills in computer science and programming to build this project.
- I used **ChatGPT as a helper** to guide me with styling improvements and debugging, but all code and design decisions were my own. AI tools acted only as assistants, not as substitutes for my work.
- Special thanks to my peers and mentors who motivated me to keep learning and building.

---

## Conclusion

This project represents both a **practical productivity tool** for my own life and a demonstration of the programming concepts I have learned during CS50. Building it gave me hands-on experience in planning, implementing, debugging, and polishing a complete piece of software. While the app is simple, it is functional, usable, and extendable. More importantly, it reflects my journey in learning how to think like a computer scientist, solve problems systematically, and create software that serves real needs.

This is my CS50 Final Project, and I am proud of what I have built.
