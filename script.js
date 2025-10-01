const courses = [
  {
    id: 1,
    title: "Web Development Masterclass",
    instructor: "Busi Reddy Yashwanth Reddy",
    rating: "4.8 ★",
    price: "$49.99",
    icon: "🌐",
    description:
      "Learn modern web development from scratch. Master HTML, CSS, JavaScript, and popular frameworks.",
    duration: "12 hours",
    lessons: 30,
    students: "2,345",
    progress: 65,
    curriculum: [
      "Introduction to HTML",
      "CSS Fundamentals",
      "JavaScript Basics",
      "Advanced JavaScript",
      "React Introduction",
    ],
  },
  {
    id: 2,
    title: "Data Science with Python",
    instructor: "Are Nihari",
    rating: "4.9 ★",
    price: "$59.99",
    icon: "📊",
    description:
      "Master data science and machine learning using Python, pandas, and scikit-learn.",
    duration: "15 hours",
    lessons: 35,
    students: "3,456",
    progress: 40,
    curriculum: [
      "Python Basics",
      "NumPy and Pandas",
      "Data Visualization",
      "Machine Learning",
      "Deep Learning",
    ],
  },
  {
    id: 3,
    title: "UI/UX Design Fundamentals",
    instructor: "Yashwanth Reddy Busi Reddy",
    rating: "4.7 ★",
    price: "$39.99",
    icon: "🎨",
    description:
      "Learn the principles of user interface and user experience design.",
    duration: "8 hours",
    lessons: 20,
    students: "1,890",
    progress: 80,
    curriculum: [
      "Design Principles",
      "Color Theory",
      "Typography",
      "Wireframing",
      "Prototyping",
    ],
  },
  {
    id: 4,
    title: "Mobile App Development",
    instructor: "Nihari Are",
    rating: "4.8 ★",
    price: "$54.99",
    icon: "📱",
    description:
      "Build cross-platform mobile apps using React Native and Flutter.",
    duration: "14 hours",
    lessons: 32,
    students: "2,123",
    progress: 25,
    curriculum: [
      "Mobile Basics",
      "React Native",
      "Flutter Intro",
      "State Management",
      "Deployment",
    ],
  },
  {
    id: 5,
    title: "Digital Marketing Pro",
    instructor: "Yashwanth",
    rating: "4.6 ★",
    price: "$44.99",
    icon: "📈",
    description:
      "Master digital marketing strategies, SEO, and social media marketing.",
    duration: "10 hours",
    lessons: 25,
    students: "1,567",
    progress: 50,
    curriculum: [
      "Marketing Basics",
      "SEO Fundamentals",
      "Social Media",
      "Email Marketing",
      "Analytics",
    ],
  },
  {
    id: 6,
    title: "Cloud Computing AWS",
    instructor: "Nihari",
    rating: "4.9 ★",
    price: "$69.99",
    icon: "☁️",
    description:
      "Learn Amazon Web Services and become a cloud computing expert.",
    duration: "18 hours",
    lessons: 40,
    students: "2,890",
    progress: 15,
    curriculum: [
      "AWS Basics",
      "EC2 and Storage",
      "Networking",
      "Security",
      "Deployment",
    ],
  },
];

let currentPage = "home";

function showPage(pageName) {
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active");
  });
  document.getElementById(pageName).classList.add("active");
  currentPage = pageName;
}

function renderCourses(containerId, coursesData) {
  const container = document.getElementById(containerId);
  container.innerHTML = coursesData
    .map(
      (course) => `
                <div class="course-card" onclick="showCourseDetail(${course.id})">
                    <div class="course-thumbnail">${course.icon}</div>
                    <div class="course-info">
                        <h3 class="course-title">${course.title}</h3>
                        <p class="course-instructor">by ${course.instructor}</p>
                        <div class="course-meta">
                            <span class="course-rating">${course.rating}</span>
                            <span class="course-price">${course.price}</span>
                        </div>
                    </div>
                </div>
            `
    )
    .join("");
}

function showCourseDetail(courseId) {
  const course = courses.find((c) => c.id === courseId);
  if (!course) return;

  document.getElementById("detailTitle").textContent = course.title;
  document.getElementById(
    "detailInstructor"
  ).textContent = `by ${course.instructor}`;
  document.getElementById("detailDescription").textContent = course.description;
  document.getElementById("detailDuration").textContent = course.duration;
  document.getElementById("detailLessons").textContent = course.lessons;
  document.getElementById("detailStudents").textContent = course.students;

  const curriculumList = document.getElementById("curriculumList");
  curriculumList.innerHTML = course.curriculum
    .map(
      (lesson, index) => `
                <div class="curriculum-item ${
                  index < 2 ? "completed" : ""
                }" onclick="toggleLesson(this)">
                    <span>${lesson}</span>
                    <div class="lesson-check">${index < 2 ? "✓" : ""}</div>
                </div>
            `
    )
    .join("");

  showPage("courseDetail");
}

function toggleLesson(element) {
  element.classList.toggle("completed");
  const check = element.querySelector(".lesson-check");
  check.textContent = element.classList.contains("completed") ? "✓" : "";
}

function renderProgress() {
  const progressList = document.getElementById("progressList");
  progressList.innerHTML = courses
    .slice(0, 4)
    .map(
      (course) => `
                <div class="progress-item">
                    <div class="progress-header">
                        <strong>${course.title}</strong>
                        <span>${course.progress}%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${course.progress}%"></div>
                    </div>
                </div>
            `
    )
    .join("");
}

function searchCourses() {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase();
  const filtered = courses.filter(
    (course) =>
      course.title.toLowerCase().includes(searchTerm) ||
      course.instructor.toLowerCase().includes(searchTerm)
  );
  renderCourses("allCourses", filtered);
  showPage("courses");
}

function playVideo() {
  alert(
    "Video player would start here. In a real implementation, you would embed YouTube, Vimeo, or use HTML5 video."
  );
}

function enrollCourse() {
  alert("Enrollment successful! Course added to your dashboard.");
}

// Initialize
renderCourses("featuredCourses", courses.slice(0, 3));
renderCourses("allCourses", courses);
renderProgress();
