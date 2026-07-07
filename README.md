# BetterTrack

Site is hosted through Netlify here: <a href="https://bettertrack.netlify.app/" target="_blank">https://bettertrack.netlify.app/</a>

## Proposal

The Daily Betterment Web App is a personal journal and progress tracker designed to help users monitor their daily routines, fitness activities, and wellness goals. The purpose of this application is to encourage consistency, promote self-improvement, and offer a clear visual of their personal growth over time.

Upon visiting the login screen, users will be greeted with a motivational “Quote of the Day” (QOTD), retrieved from an external API. Login authorization ensures that each user’s journal and calendar entries are private and secure. Once logged in, users will access a calendar interface where each day is represented by a container. These containers will allow users to add, modify, or delete tasks and logs associated with that date. Each task will be represented by a card containing customizable fields such as title, quantity, weight, and notes—suitable for tracking exercises, wellness check-ins, or any measurable habit.

The application will utilize React components for modular design, with state management through the useState and useEffect hooks to ensure reactivity and dynamic updates across the calendar view. Conditional rendering will manage the display of editable task cards and calendar summaries. For future scalability, routing may be implemented using react-router-dom to allow seamless navigation between views like calendar, insights, and settings.

For styling, I will be leaning primarily into SASS, as that has been a focus in other courses this semester, in a single file and using ids and class names throughout the app to ensure a cohesive and visually appealing design.

Stretch goals include integrating with Google Calendar to export tracked tasks into calendar events and enabling smart suggestions to re-add tasks from previous sessions for habit reinforcement.

## Project Reflections

Throughout the development of this project, I focused on building a clean and functional user experience while integrating dynamic features such as a Quote of the Day component. One of the main challenges I encountered was working with external APIs, particularly handling issues like failed requests and CORS restrictions. This required me to rethink my approach and implement a reliable fallback system to ensure the application remained stable even when the API was unavailable.

Another challenge was managing React state correctly. I initially ran into issues with updating state during the render phase, which led to unintended re-renders. Resolving this helped reinforce best practices around using hooks like useEffect for side effects and keeping rendering logic pure.

In the future, I would like to improve this project by adding animations for smoother UI transitions, caching API responses to reduce unnecessary requests, and likely adding additional categories for the calendar tasks.

<img src="./bettertrack_demo.gif">
