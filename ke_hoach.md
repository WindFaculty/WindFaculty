1. Cấu trúc repo nên dùng

Bạn nên tách thành 2 repo riêng:

WindFaculty/WindFaculty

Dùng cho GitHub Profile README.

WindFaculty/windfaculty.github.io

Dùng cho Portfolio Website cá nhân.

Không nên dùng chung một repo cho cả hai, vì mục tiêu khác nhau.

2. Kế hoạch tổng thể
Phase 1: Hoàn thiện GitHub Profile README

Mục tiêu: Khi người khác vào profile GitHub của bạn, họ hiểu ngay:

Bạn là ai
Bạn làm mảng gì
Dự án mạnh nhất của bạn là gì
Link portfolio ở đâu
Cách liên hệ bạn
Việc cần làm
Tạo repo:
WindFaculty/WindFaculty
Bật Public.
Bật Add README.
Viết README theo cấu trúc:
Intro
Focus areas
Featured projects
Tech stack
GitHub stats
Contact
Nội dung nên định vị bạn

Bạn không nên viết chung chung kiểu:

I am a software engineering student.

Nên viết mạnh hơn:

Software Engineering student focused on AI agents, desktop applications, automation tools, and high-performance trading systems.

Vì bạn đang có các hướng nổi bật:

AI Desktop Assistant
Trading Backtest App
Multi-agent Coding System
Student Exchange Web
Phase 2: Code Portfolio Website bằng React + Tailwind

Mục tiêu: Làm một trang web cá nhân đẹp hơn GitHub, có thể dùng để:

Xin internship
Gửi cho khách freelance
Show dự án
Gắn vào CV
Gắn vào GitHub Profile

Công nghệ đề xuất:

React
Vite
Tailwind CSS
GitHub Pages
GitHub Actions
3. Cấu trúc website cá nhân

Portfolio nên có các section sau:

1. Hero Section

Đây là phần đầu tiên người xem thấy.

Nội dung nên là:

Hi, I'm Khoa

Software Engineering student building AI desktop apps, trading backtest systems, and automation tools.

Nút:

View Projects
GitHub
Download CV
Contact Me
2. About Section

Giới thiệu ngắn, không lan man.

Ví dụ:

I am a third-year Software Engineering student at FPT University HCM. I focus on building practical software products, including desktop applications, AI agent systems, automation tools, and high-performance trading backtest systems.

Nên nhấn mạnh:

Tư duy sản phẩm
Khả năng build app thật
Khả năng dùng C++/Python/React
Có kinh nghiệm với AI agent và automation
3. Featured Projects Section

Đây là phần quan trọng nhất.

Nên show 4 project chính:

appdesktop_trading
app_tro_ly
tool-multi-agent-platform
Student-Exchange-Web

Mỗi project nên có:

Tên dự án
Mô tả 1-2 dòng
Tech stack
Tính năng nổi bật
Nút GitHub
Nút Demo
Screenshot hoặc GIF

Ví dụ:

Trading Desktop App

A desktop application for backtesting trading bots with chart visualization, strategy configuration, and C++ optimized computation.

Tech stack:
Python, C++, React, SQLite

Highlights:
- TradingView-like chart page
- Grid bot backtesting
- Optimizer for parameter search
- C++ compute core for performance
4. Skills Section

Không nên liệt kê quá nhiều. Chỉ chọn các skill phục vụ định vị của bạn.

Nên chia nhóm:

Frontend:
React, Tailwind CSS, HTML, CSS, JavaScript, TypeScript

Backend:
Python, Java, Spring Boot, REST API

Performance:
C++, multiprocessing, optimization

AI & Automation:
AI Agents, Codex, OpenHands, Selenium, PyAutoGUI

Tools:
Git, GitHub Actions, Docker, SQLite, MySQL
5. Experience / Learning Section

Vì bạn là sinh viên năm 3, phần này nên viết theo hướng:

Academic projects
Personal projects
Freelance-ready skills

Không cần fake kinh nghiệm công ty. Nên thể hiện bạn có khả năng tự build sản phẩm.

6. Contact Section

Nên có:

GitHub
Email
LinkedIn nếu có
CV nếu có

Nếu chưa có LinkedIn thì nên tạo.

4. Giao diện nên làm theo phong cách nào?

Với profile của bạn, nên dùng style:

Dark mode
Clean developer UI
Tech dashboard style
Card-based layout
Gradient nhẹ
Animation vừa phải

Không nên làm quá màu mè. Mục tiêu là nhìn giống developer có sản phẩm thật.

Màu đề xuất:

Background: dark navy / black
Primary: cyan / blue / purple
Card: dark gray
Text: white / gray
5. File structure đề xuất
portfolio/
├── public/
│   ├── avatar.png
│   ├── trading-demo.png
│   ├── assistant-demo.png
│   └── cv.pdf
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   │
│   ├── data/
│   │   ├── projects.js
│   │   └── skills.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
6. Task queue chi tiết để code website
Task 1: Khởi tạo project

Mục tiêu:

Tạo project React + Vite + Tailwind chạy được local.

Checklist:

npm create vite@latest portfolio -- --template react
cd portfolio
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm run dev

Kết quả cần đạt:

Website chạy được ở localhost
Tailwind hoạt động
Không có lỗi console
Task 2: Setup layout tổng thể

Mục tiêu:

Tạo layout single-page portfolio.

Component cần có:

Navbar
Hero
About
Projects
Skills
Contact
Footer

Checklist:

Tạo thư mục src/components
Tách component rõ ràng
App.jsx chỉ dùng để ghép layout
Responsive desktop/mobile
Task 3: Làm Hero section

Mục tiêu:

Tạo ấn tượng đầu tiên chuyên nghiệp.

Nội dung:

Hi, I'm Khoa
Software Engineering Student
AI Agents | Desktop Apps | Trading Systems | Automation

Nút:

View Projects
GitHub
Contact

Checklist:

Có headline rõ ràng
Có short description
Có button link đến GitHub
Có button scroll đến Projects
Có avatar hoặc visual card
Responsive tốt
Task 4: Làm About section

Mục tiêu:

Giới thiệu ngắn nhưng có định vị rõ.

Nội dung cần có:

Sinh viên năm 3 ngành Kỹ thuật phần mềm
Tập trung vào desktop app, AI agent, trading/backtest, automation
Thích xây sản phẩm thực tế
Có tư duy performance và architecture

Checklist:

Không viết quá dài
Không viết quá chung chung
Có điểm mạnh rõ
Task 5: Làm Projects section

Mục tiêu:

Show 4 project mạnh nhất.

File data:

src/data/projects.js

Mỗi project gồm:

{
  title: "Trading Desktop App",
  description: "...",
  tech: ["Python", "C++", "React", "SQLite"],
  highlights: [
    "TradingView-like chart",
    "Grid bot backtesting",
    "C++ optimizer"
  ],
  github: "https://github.com/WindFaculty/...",
  demo: "https://..."
}

Project nên đưa lên:

appdesktop_trading
app_tro_ly
tool-multi-agent-platform
Student-Exchange-Web

Checklist:

Project card đẹp
Có tag tech stack
Có GitHub link
Có Demo link nếu có
Có ảnh screenshot nếu có
Task 6: Làm Skills section

Mục tiêu:

Cho người xem thấy stack chính của bạn.

Chia nhóm:

Frontend
Backend
Desktop & Performance
AI & Automation
Dev Tools

Checklist:

Không liệt kê quá nhiều công nghệ yếu
Ưu tiên công nghệ bạn thật sự dùng
Nhìn gọn, dễ scan
Task 7: Làm Contact section

Mục tiêu:

Người xem biết cách liên hệ bạn.

Nên có:

GitHub
Email
LinkedIn
CV

Checklist:

Link GitHub đúng
Email đúng
Có nút Download CV nếu đã có CV
Task 8: Responsive + polish UI

Mục tiêu:

Website đẹp trên desktop và mobile.

Checklist:

Mobile không vỡ layout
Card spacing đều
Font size hợp lý
Hover animation nhẹ
Dark mode đẹp
Không quá nhiều hiệu ứng
Task 9: Deploy GitHub Pages

Có 2 cách.

Cách khuyên dùng: dùng repo windfaculty.github.io.

Checklist:

Tạo repo windfaculty.github.io
Push code lên branch main
Build project
Deploy bằng GitHub Actions hoặc cấu hình Pages

Nếu dùng Vite, cần chú ý base.

Với repo dạng user site:

// vite.config.js
export default {
  base: "/",
}

Nếu deploy vào repo con, ví dụ portfolio, thì mới dùng:

base: "/portfolio/"
Task 10: Gắn portfolio vào GitHub Profile

Sau khi deploy xong:

Vào GitHub Profile.
Edit profile.
Ô Website điền:
https://windfaculty.github.io
Trong Profile README cũng gắn link này.
7. Kế hoạch viết README Profile

Repo:

WindFaculty/WindFaculty

File:

README.md

Cấu trúc README nên là:

Intro
Current focus
Featured projects
Tech stack
GitHub stats
Contact

Bản khung:

# Hi, I'm Khoa

Software Engineering student focused on AI agents, desktop applications, automation tools, and high-performance trading systems.

## Current Focus

- Building a desktop trading backtest application with Python, C++, and React
- Developing an AI desktop assistant with Unity 3D avatar and modern UI
- Exploring multi-agent coding workflows and automation systems

## Featured Projects

### Trading Desktop App
A desktop application for backtesting trading bots with chart visualization, strategy configuration, and C++ optimized computation.

### AI Desktop Assistant
A desktop assistant app with a 3D avatar, Unity room, React UI, and local event bridge.

### Multi-Agent Platform
A tool platform for experimenting with agent orchestration, task queues, and coding automation.

### Student Exchange Web
A student exchange web project built as an academic and portfolio project.

## Tech Stack

Frontend: React, Tailwind CSS, JavaScript, TypeScript  
Backend: Python, Java, Spring Boot  
Performance: C++, multiprocessing  
AI & Automation: AI Agents, Codex, Selenium, PyAutoGUI  
Database: SQLite, MySQL, SQL Server  

## Portfolio

Website: https://windfaculty.github.io

## Contact

GitHub: https://github.com/WindFaculty
8. README cho Portfolio Website repo

Repo:

WindFaculty/windfaculty.github.io

README nên mô tả project này là website cá nhân.

Cấu trúc:

Project title
Overview
Tech stack
Sections
Run locally
Deploy
Screenshots

Ví dụ:

# Personal Portfolio Website

This is my personal portfolio website built with React, Vite, and Tailwind CSS.  
It showcases my projects, technical skills, and software engineering focus areas.

## Tech Stack

- React
- Vite
- Tailwind CSS
- GitHub Pages

## Sections

- Hero
- About
- Featured Projects
- Skills
- Contact

## Run Locally

```bash
npm install
npm run dev
Build
npm run build
Website

https://windfaculty.github.io


---

# 9. Thứ tự làm tối ưu

Bạn nên làm theo thứ tự này:

```text
1. Tạo repo WindFaculty/WindFaculty
2. Viết Profile README bản cơ bản
3. Tạo portfolio React + Tailwind
4. Làm giao diện portfolio
5. Thêm project cards
6. Deploy GitHub Pages
7. Gắn link portfolio vào GitHub Profile
8. Quay lại nâng cấp README với screenshot/link portfolio
9. Pin lại repo quan trọng
10. Cập nhật README từng repo chính
10. Mục tiêu sau khi hoàn thành

Profile của bạn sẽ chuyển từ:

Có vài repo rời rạc

thành:

Một developer có định vị rõ ràng, có sản phẩm, có portfolio, có GitHub sạch, có khả năng đi intern/freelance.

Với hướng hiện tại của bạn, thông điệp nên là:

I build practical software products with a focus on AI agents, desktop applications, automation, and high-performance trading systems.

Đây là định vị tốt hơn nhiều so với chỉ nói “Software Engineering student”.