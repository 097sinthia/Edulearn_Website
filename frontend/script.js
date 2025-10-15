// Global variables
let currentUser = null;
let courses = [];
let currentFilter = "all";

// API Base URL
const API_BASE_URL = "http://localhost:5000/api";

// Initialize the application
document.addEventListener("DOMContentLoaded", function () {
  initializeApp();
});

async function initializeApp() {
  // Check if user is logged in
  const token = localStorage.getItem("token");
  if (token) {
    try {
      // Verify token and get user info
      const response = await fetch(`${API_BASE_URL}/users/verify`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const userData = await response.json();
        currentUser = userData.user;
        updateUserInterface();
      } else {
        localStorage.removeItem("token");
      }
    } catch (error) {
      console.error("Token verification failed:", error);
      localStorage.removeItem("token");
    }
  }

  // Load courses
  await loadCourses();

  // Setup event listeners
  setupEventListeners();
}

function setupEventListeners() {
  // Modal controls
  const loginBtn = document.getElementById("loginBtn");
  const registerBtn = document.getElementById("registerBtn");
  const loginModal = document.getElementById("loginModal");
  const registerModal = document.getElementById("registerModal");
  const courseModal = document.getElementById("courseModal");
  const logoutBtn = document.getElementById("logoutBtn");

  // Login/Register buttons
  if (loginBtn)
    loginBtn.addEventListener("click", () => openModal("loginModal"));
  if (registerBtn)
    registerBtn.addEventListener("click", () => openModal("registerModal"));
  if (logoutBtn) logoutBtn.addEventListener("click", logout);

  // Close modals
  document.querySelectorAll(".close").forEach((closeBtn) => {
    closeBtn.addEventListener("click", closeModal);
  });

  // Close modal when clicking outside
  window.addEventListener("click", function (event) {
    if (event.target.classList.contains("modal")) {
      closeModal();
    }
  });

  // Form submissions
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  if (loginForm) {
    loginForm.addEventListener("submit", handleLogin);
  }

  if (registerForm) {
    registerForm.addEventListener("submit", handleRegister);
  }

  // Contact form
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", handleContactForm);
  }
}

// Modal functions
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = "block";
    document.body.style.overflow = "hidden";
  }
}

function closeModal() {
  document.querySelectorAll(".modal").forEach((modal) => {
    modal.style.display = "none";
  });
  document.body.style.overflow = "auto";
}

// Authentication functions
async function handleLogin(event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    const response = await fetch(`${API_BASE_URL}/users/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      localStorage.setItem("token", data.token);
      currentUser = data.user;
      updateUserInterface();
      closeModal();
      showNotification("Login successful!", "success");
    } else {
      showNotification(data.message || "Login failed", "error");
    }
  } catch (error) {
    console.error("Login error:", error);
    showNotification("Network error. Please try again.", "error");
  }
}

async function handleRegister(event) {
  event.preventDefault();

  const name = document.getElementById("registerName").value;
  const email = document.getElementById("registerEmail").value;
  const password = document.getElementById("registerPassword").value;

  try {
    const response = await fetch(`${API_BASE_URL}/users/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      localStorage.setItem("token", data.token);
      currentUser = data.user;
      updateUserInterface();
      closeModal();
      showNotification("Registration successful!", "success");
    } else {
      showNotification(data.message || "Registration failed", "error");
    }
  } catch (error) {
    console.error("Registration error:", error);
    showNotification("Network error. Please try again.", "error");
  }
}

function logout() {
  localStorage.removeItem("token");
  currentUser = null;
  updateUserInterface();
  showNotification("Logged out successfully", "success");
}

function updateUserInterface() {
  const loginBtn = document.getElementById("loginBtn");
  const registerBtn = document.getElementById("registerBtn");
  const userMenu = document.getElementById("userMenu");
  const userName = document.getElementById("userName");

  if (currentUser) {
    if (loginBtn) loginBtn.style.display = "none";
    if (registerBtn) registerBtn.style.display = "none";
    if (userMenu) userMenu.style.display = "flex";
    if (userName) userName.textContent = currentUser.name;
  } else {
    if (loginBtn) loginBtn.style.display = "inline-block";
    if (registerBtn) registerBtn.style.display = "inline-block";
    if (userMenu) userMenu.style.display = "none";
  }
}

// Course functions
async function loadCourses() {
  try {
    const response = await fetch(`${API_BASE_URL}/courses`);
    if (response.ok) {
      courses = await response.json();
      displayCourses(courses);
    } else {
      showNotification("Failed to load courses", "error");
    }
  } catch (error) {
    console.error("Error loading courses:", error);
    showNotification("Network error loading courses", "error");
  }
}

function displayCourses(coursesToShow) {
  const coursesGrid = document.getElementById("coursesGrid");
  if (!coursesGrid) return;

  if (coursesToShow.length === 0) {
    coursesGrid.innerHTML =
      '<p style="text-align: center; grid-column: 1/-1; color: #7f8c8d;">No courses found.</p>';
    return;
  }

  coursesGrid.innerHTML = coursesToShow
    .map(
      (course) => `
        <div class="course-card">
            <div class="course-image">
                <i class="fas fa-laptop-code"></i>
            </div>
            <div class="course-content">
                <h3 class="course-title">${course.title}</h3>
                <p class="course-instructor">by ${course.instructor}</p>
                <p class="course-description">${course.description.substring(
                  0,
                  100
                )}...</p>
                <div class="course-meta">
                    <span class="course-level">${course.level}</span>
                    <span class="course-duration">${course.duration}</span>
                </div>
                <div class="course-price">$${course.price}</div>
                <div class="course-actions">
                    <button class="btn-enroll" onclick="enrollCourse('${
                      course._id
                    }')">
                        ${currentUser ? "Enroll Now" : "Login to Enroll"}
                    </button>
                    <button class="btn-view" onclick="viewCourseDetails('${
                      course._id
                    }')">View Details</button>
                </div>
            </div>
        </div>
    `
    )
    .join("");
}

function filterCourses(category) {
  currentFilter = category;

  // Update filter buttons
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
  event.target.classList.add("active");

  // Filter courses
  let filteredCourses = courses;
  if (category !== "all") {
    filteredCourses = courses.filter((course) =>
      course.category.toLowerCase().includes(category.toLowerCase())
    );
  }

  displayCourses(filteredCourses);
}

async function viewCourseDetails(courseId) {
  try {
    const response = await fetch(`${API_BASE_URL}/courses/${courseId}`);
    if (response.ok) {
      const course = await response.json();
      showCourseModal(course);
    } else {
      showNotification("Failed to load course details", "error");
    }
  } catch (error) {
    console.error("Error loading course details:", error);
    showNotification("Network error loading course details", "error");
  }
}

function showCourseModal(course) {
  const courseDetail = document.getElementById("courseDetail");
  const courseModal = document.getElementById("courseModal");

  courseDetail.innerHTML = `
        <div class="course-detail-header">
            <div class="course-detail-image">
                <i class="fas fa-laptop-code"></i>
            </div>
            <div class="course-detail-info">
                <h2>${course.title}</h2>
                <p class="course-instructor">by ${course.instructor}</p>
                <div class="course-meta">
                    <span class="course-level">${course.level}</span>
                    <span class="course-duration">${course.duration}</span>
                    <span class="course-category">${course.category}</span>
                </div>
                <div class="course-price">$${course.price}</div>
            </div>
        </div>
        
        <div class="course-detail-content">
            <h3>Description</h3>
            <p>${course.description}</p>
            
            <h3>What You'll Learn</h3>
            <ul class="curriculum-list">
                ${course.curriculum.map((item) => `<li>${item}</li>`).join("")}
            </ul>
            
            <h3>Requirements</h3>
            <ul class="requirements-list">
                ${course.requirements.map((req) => `<li>${req}</li>`).join("")}
            </ul>
        </div>
        
        <div class="course-detail-actions">
            <button class="btn btn-primary btn-large" onclick="enrollCourse('${
              course._id
            }')">
                ${
                  currentUser
                    ? "Enroll Now - $" + course.price
                    : "Login to Enroll"
                }
            </button>
        </div>
    `;

  openModal("courseModal");
}

async function enrollCourse(courseId) {
  if (!currentUser) {
    openModal("loginModal");
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/payments/init`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({
        courseId,
        customerName: currentUser.name,
        customerEmail: currentUser.email,
        customerPhone: "01234567890",
        customerAddress: "Dhaka, Bangladesh",
      }),
    });

    const data = await response.json();

    if (response.ok && data.success) {
      // Redirect to payment gateway
      window.location.href = data.paymentUrl;
    } else {
      showNotification(
        data.message || "Payment initialization failed",
        "error"
      );
    }
  } catch (error) {
    console.error("Enrollment error:", error);
    showNotification("Network error. Please try again.", "error");
  }
}

// User dashboard functions
async function loadUserCourses() {
  if (!currentUser) {
    window.location.href = "index.html";
    return;
  }

  try {
    const response = await fetch(
      `${API_BASE_URL}/users/${currentUser.id}/courses`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    if (response.ok) {
      const userCourses = await response.json();
      displayUserCourses(userCourses);
      updateDashboardStats(userCourses);
    } else {
      showNotification("Failed to load your courses", "error");
    }
  } catch (error) {
    console.error("Error loading user courses:", error);
    showNotification("Network error loading courses", "error");
  }
}

function displayUserCourses(userCourses) {
  const myCoursesGrid = document.getElementById("myCoursesGrid");
  if (!myCoursesGrid) return;

  if (userCourses.length === 0) {
    myCoursesGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px;">
                <i class="fas fa-book" style="font-size: 3rem; color: #bdc3c7; margin-bottom: 20px;"></i>
                <h3 style="color: #7f8c8d; margin-bottom: 10px;">No courses purchased yet</h3>
                <p style="color: #bdc3c7;">Start your learning journey by enrolling in a course!</p>
                <a href="index.html#courses" class="btn btn-primary" style="margin-top: 20px;">Browse Courses</a>
            </div>
        `;
    return;
  }

  myCoursesGrid.innerHTML = userCourses
    .map(
      (course) => `
        <div class="course-card">
            <div class="course-image">
                <i class="fas fa-laptop-code"></i>
            </div>
            <div class="course-content">
                <h3 class="course-title">${course.title}</h3>
                <p class="course-instructor">by ${course.instructor}</p>
                <p class="course-description">${course.description.substring(
                  0,
                  100
                )}...</p>
                <div class="course-meta">
                    <span class="course-level">${course.level}</span>
                    <span class="course-duration">${course.duration}</span>
                </div>
                <div class="course-actions">
                    <button class="btn btn-primary" onclick="startCourse('${
                      course._id
                    }')">Start Learning</button>
                    <button class="btn btn-outline" onclick="viewCourseDetails('${
                      course._id
                    }')">View Details</button>
                </div>
            </div>
        </div>
    `
    )
    .join("");
}

function updateDashboardStats(userCourses) {
  const totalCourses = document.getElementById("totalCourses");
  const totalHours = document.getElementById("totalHours");
  const certificates = document.getElementById("certificates");

  if (totalCourses) totalCourses.textContent = userCourses.length;
  if (totalHours) {
    // Calculate total hours (assuming each course has duration in hours)
    const hours = userCourses.reduce((total, course) => {
      const match = course.duration.match(/(\d+)/);
      return total + (match ? parseInt(match[1]) : 0);
    }, 0);
    totalHours.textContent = hours;
  }
  if (certificates) certificates.textContent = userCourses.length; // Assuming one certificate per course
}

function startCourse(courseId) {
  // This would typically redirect to the course content
  showNotification("Course content will be available soon!", "info");
}

// Utility functions
function scrollToCourses() {
  const coursesSection = document.getElementById("courses");
  if (coursesSection) {
    coursesSection.scrollIntoView({ behavior: "smooth" });
  }
}

function handleContactForm(event) {
  event.preventDefault();
  showNotification(
    "Thank you for your message! We'll get back to you soon.",
    "success"
  );
  event.target.reset();
}

function showNotification(message, type = "info") {
  // Create notification element
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${
              type === "success"
                ? "check-circle"
                : type === "error"
                ? "exclamation-circle"
                : "info-circle"
            }"></i>
            <span>${message}</span>
        </div>
    `;

  // Add styles
  notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: ${
          type === "success"
            ? "#27ae60"
            : type === "error"
            ? "#e74c3c"
            : "#3498db"
        };
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
    `;

  // Add animation styles
  const style = document.createElement("style");
  style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        .notification-content {
            display: flex;
            align-items: center;
            gap: 10px;
        }
    `;
  document.head.appendChild(style);

  document.body.appendChild(notification);

  // Remove notification after 5 seconds
  setTimeout(() => {
    notification.style.animation = "slideInRight 0.3s ease reverse";
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 5000);
}

// Add some sample courses if none exist
async function addSampleCourses() {
  const sampleCourses = [
    {
      title: "Complete Web Development Bootcamp",
      description:
        "Learn HTML, CSS, JavaScript, React, Node.js, and MongoDB to become a full-stack developer.",
      instructor: "John Smith",
      price: 99,
      duration: "40 hours",
      level: "Beginner",
      category: "Full Stack",
      imageUrl: "/images/web-dev.jpg",
      curriculum: [
        "HTML5 Fundamentals",
        "CSS3 and Flexbox",
        "JavaScript ES6+",
        "React.js Basics",
        "Node.js and Express",
        "MongoDB Database",
        "Deployment and Hosting",
      ],
      requirements: [
        "Basic computer skills",
        "No programming experience required",
        "Willingness to learn",
      ],
    },
    {
      title: "React.js Masterclass",
      description:
        "Master React.js with hooks, context, and advanced patterns for building modern web applications.",
      instructor: "Sarah Johnson",
      price: 79,
      duration: "25 hours",
      level: "Intermediate",
      category: "Frontend",
      imageUrl: "/images/react.jpg",
      curriculum: [
        "React Components and JSX",
        "State and Props",
        "React Hooks",
        "Context API",
        "React Router",
        "State Management with Redux",
        "Testing React Applications",
      ],
      requirements: [
        "Basic JavaScript knowledge",
        "HTML/CSS fundamentals",
        "ES6+ features",
      ],
    },
    {
      title: "Node.js Backend Development",
      description:
        "Build scalable backend applications with Node.js, Express, and modern JavaScript.",
      instructor: "Mike Chen",
      price: 89,
      duration: "30 hours",
      level: "Intermediate",
      category: "Backend",
      imageUrl: "/images/nodejs.jpg",
      curriculum: [
        "Node.js Fundamentals",
        "Express.js Framework",
        "RESTful API Design",
        "Database Integration",
        "Authentication & Security",
        "Testing and Debugging",
        "Deployment Strategies",
      ],
      requirements: [
        "JavaScript proficiency",
        "Basic understanding of HTTP",
        "Command line familiarity",
      ],
    },
    {
      title: "Mobile App Development with React Native",
      description:
        "Create cross-platform mobile applications using React Native and modern development tools.",
      instructor: "Emily Davis",
      price: 119,
      duration: "35 hours",
      level: "Advanced",
      category: "Mobile",
      imageUrl: "/images/react-native.jpg",
      curriculum: [
        "React Native Setup",
        "Navigation and Routing",
        "State Management",
        "Native Modules",
        "Platform-specific Code",
        "Testing and Debugging",
        "App Store Deployment",
      ],
      requirements: [
        "React.js experience",
        "JavaScript ES6+",
        "Basic mobile development concepts",
      ],
    },
  ];

  try {
    for (const course of sampleCourses) {
      await fetch(`${API_BASE_URL}/courses`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(course),
      });
    }
    console.log("Sample courses added successfully");
  } catch (error) {
    console.error("Error adding sample courses:", error);
  }
}

// Initialize sample courses on first load
if (
  window.location.pathname === "/index.html" ||
  window.location.pathname === "/"
) {
  setTimeout(addSampleCourses, 2000); // Add sample courses after 2 seconds
}
