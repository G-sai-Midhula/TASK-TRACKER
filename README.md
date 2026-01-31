# TaskFlow - Modern Task Management Application

A beautiful, intuitive task management application built with React, featuring personal tasks, team collaboration, and a sleek dark theme interface.

## 🚀 Features

### Authentication
- **User Registration** - Create new accounts with email and password
- **User Login** - Secure login with credential validation
- **Protected Routes** - Automatic redirection based on authentication status
- **Session Persistence** - Stay logged in across browser sessions

### Task Management
- **Personal Tasks** - Create and manage your individual tasks
- **Task Properties**
  - Title and description
  - Priority levels (Low, Medium, High)
  - Due dates with overdue detection
  - Tags for organization
  - Status tracking (Todo, In Progress, Completed)
- **Task Operations**
  - Create new tasks with detailed information
  - Mark tasks as complete/incomplete
  - Edit existing tasks
  - Delete tasks with confirmation
  - Search and filter tasks

### Team Collaboration
- **Team Groups** - Organize work into collaborative groups
- **Group Features**
  - Multiple team members per group
  - Group-specific tasks
  - Member avatars and roles
  - Activity statistics (total, in-progress, completed tasks)
- **Group Dashboard** - View and manage all group tasks in one place

### Dashboard & Analytics
- **Overview Dashboard** - Quick summary of all your tasks
- **Statistics Cards**
  - Total tasks count
  - Completed tasks
  - In-progress tasks
  - Overdue tasks
- **Today's Tasks** - Quick access to tasks due today
- **Overdue Alerts** - Visual indicators for overdue tasks

### User Interface
- **Modern Dark Theme** - Easy on the eyes with beautiful gradients
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Smooth Animations** - Delightful micro-interactions throughout
- **Intuitive Navigation** - Sidebar with clear menu structure
- **Search Functionality** - Quickly find tasks across the app
- **Filter Options** - Filter tasks by status, priority, and more

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **React Router DOM** - Client-side routing
- **Lucide React** - Beautiful icon library
- **Vite** - Fast build tool and dev server
- **Context API** - State management
- **LocalStorage** - Data persistence

## 📦 Installation

1. **Clone or download the project**
```bash
cd task-tracker
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to `http://localhost:3000`

## 🎯 Usage

### Getting Started

1. **Create an Account**
   - Click "Get Started" or "Sign Up"
   - Fill in your name, email, and password
   - Click "Create Account"

2. **Login**
   - Enter your email and password
   - Click "Sign In"
   - You'll be redirected to your dashboard

3. **Create Your First Task**
   - Click the "+" button or "Add Task"
   - Fill in task details:
     - Title (required)
     - Description
     - Due date (required)
     - Priority level
     - Tags (optional)
   - Click "Create Task"

4. **Manage Tasks**
   - **Complete**: Click the checkbox next to any task
   - **Edit**: Click the edit icon on a task card
   - **Delete**: Click the delete icon and confirm
   - **Search**: Use the search bar to find specific tasks
   - **Filter**: Use filter buttons to view tasks by status

5. **Work with Teams**
   - Navigate to "Team Groups" from the sidebar
   - Click on any group to view group tasks
   - Create tasks specific to that group
   - Collaborate with team members

## 📁 Project Structure

```
task-tracker/
├── public/
│   └── index.html                 # HTML entry point
├── src/
│   ├── assets/                    # Images and icons
│   ├── components/                # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── TaskCard.jsx
│   │   ├── TaskForm.jsx
│   │   ├── TaskList.jsx
│   │   ├── SearchBar.jsx
│   │   ├── ProgressCards.jsx
│   │   └── Modal.jsx
│   ├── pages/                     # Page components
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── PersonalTasks.jsx
│   │   ├── TeamGroups.jsx
│   │   └── GroupTasks.jsx
│   ├── context/                   # State management
│   │   ├── AuthContext.jsx
│   │   └── TaskContext.jsx
│   ├── data/                      # Initial data
│   │   ├── tasks.js
│   │   └── groups.js
│   ├── styles/                    # CSS files
│   │   ├── auth.css
│   │   ├── dashboard.css
│   │   ├── tasks.css
│   │   └── groups.css
│   ├── utils/                     # Helper functions
│   │   ├── dateUtils.js
│   │   └── storage.js
│   ├── App.jsx                    # Main app component
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Global styles
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Design Features

- **Custom Color Palette** - Carefully selected colors for optimal readability
- **Smooth Transitions** - All interactive elements have smooth animations
- **Glass Morphism** - Modern frosted glass effects
- **Gradient Accents** - Beautiful gradients throughout the interface
- **Custom Scrollbars** - Styled scrollbars matching the theme
- **Responsive Typography** - Clear, readable text at all sizes

## 🔐 Security Notes

⚠️ **Important**: This is a frontend-only demo application. In production:
- Use proper backend authentication (JWT, OAuth, etc.)
- Never store passwords in localStorage
- Implement proper API endpoints
- Use HTTPS for all communications
- Add rate limiting and input validation
- Implement proper session management

## 🚀 Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## 📝 Future Enhancements

Potential features to add:
- [ ] Backend API integration
- [ ] Real-time collaboration
- [ ] File attachments
- [ ] Comments and mentions
- [ ] Calendar view
- [ ] Email notifications
- [ ] Task templates
- [ ] Time tracking
- [ ] Reports and analytics
- [ ] Dark/Light theme toggle
- [ ] Mobile app
- [ ] Drag and drop task reordering

## 🤝 Contributing

Feel free to fork this project and submit pull requests. All contributions are welcome!

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ using React and modern web technologies.

---

**Happy Task Managing! 🎯**
