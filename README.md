# ⚡ Live Internet Speed Checker

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-Live-222222?style=for-the-badge&logo=github)

## 📌 About the Project

A responsive internet speed testing web application built using
HTML, CSS and Vanilla JavaScript. It measures download speed,
upload speed, HTTP latency and jitter through real data transfers
using Cloudflare's speed test endpoints.

## 🌐 Live Demo

[🚀 Launch Internet Speed Checker](https://amit-devi.github.io/INTERNET-SPEED-CHECKER/)

## ✨ Features

- Real-time download speed measurement
- Upload speed testing
- HTTP ping and jitter measurement
- Animated circular speedometer
- Live testing status and progress
- Responsive mobile and desktop layout
- Dark theme with glowing interface
- Start and retest functionality
- No API key or database required

## 🛠️ Technologies Used

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure |
| CSS3 | Styling, animations and responsive layout |
| JavaScript | Speed testing and dynamic results |
| SVG | Circular speedometer |
| Cloudflare | Test data transfer endpoints |
| GitHub Pages | Static website hosting |

## 📂 Project Structure

```text
INTERNET-SPEED-CHECKER/
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/amit-devi/INTERNET-SPEED-CHECKER.git
```

### 2. Open the project

```bash
cd INTERNET-SPEED-CHECKER
```

Open the folder in VS Code and launch `index.html` using
the Live Server extension.

Alternatively, run a local server:

```bash
python -m http.server 8000
```

Visit `http://localhost:8000` in your browser.

## 📊 How to Use

1. Open the website.
2. Click **Start Speed Test**.
3. Wait for latency, download and upload tests to finish.
4. View the results on the dashboard.
5. Click **Test Again** to repeat.

## 📸 Project Screenshot

<p align="center">
  <img src="dashboard/dashboard.jpg"
       alt="Internet Speed Checker Dashboard"
       width="800">
</p>

## 📡 Test Metrics

| Metric | Unit | Description |
| --- | --- | --- |
| Download | Mbps | Incoming data transfer speed |
| Upload | Mbps | Outgoing data transfer speed |
| Ping | ms | HTTP request latency |
| Jitter | ms | Variation between latency samples |

## ⚙️ Speed Calculation

```text
Mbps = (Bytes transferred × 8) / (Seconds × 1,000,000)
```

## 📝 Requirements and Limitations

- A modern web browser and active internet connection.
- Access to `speed.cloudflare.com`.
- Tests consume internet data.
- Results may vary depending on network conditions,
  server location and browser performance.
- This is a browser-based estimate, not a certified benchmark.

## 🤝 Contributing

Contributions and suggestions are welcome.

1. Fork this repository.
2. Create a new branch.
3. Commit your changes.
4. Push your branch.
5. Open a pull request.

## 👨‍💻 Developer

**AMIT DEVI**

- Developer | Web Development | Coding
- GitHub: [amit-devi](https://github.com/amit-devi)

---

⭐ If you find this project useful, consider giving it a star!
