
  <h1 align="center">🌲 YelpCamp v2</h1>
    <p align="center">
      A full-stack campground review web application built with the MERN stack.
    </p>
    <hr />
    <h2>🚀 Live Demo</h2>
    <p>
      🌐 <strong>Live Site:</strong>
      <a href="https://yelpcamp-0xlg.onrender.com"
        >https://yelpcamp-0xlg.onrender.com</a
      >
      <br />
      🛠️ <strong>Backend API:</strong>
      <a href="https://yelpcamp-api-wzyu.onrender.com"
        >https://yelpcamp-api-wzyu.onrender.com</a
      >
    </p>
    <hr />
    <h2>🛠 Tech Stack</h2>
    <h3>Frontend</h3>
    <ul>
      <li>React (Vite)</li>
      <li>Material UI (MUI)</li>
      <li>Axios</li>
      <li>React Router</li>
      <li>Mapbox GL JS</li>
    </ul>
    <h3>Backend</h3>
    <ul>
      <li>Node.js</li>
      <li>Express.js</li>
      <li>MongoDB + Mongoose</li>
      <li>JWT Authentication</li>
      <li>Passport (Local Strategy)</li>
      <li>Joi Validation</li>
      <li>sanitize-html</li>
      <li>Helmet</li>
      <li>Rate Limiting</li>
    </ul>
    <h3>Cloud & Deployment</h3>
    <ul>
      <li>Render (Frontend + Backend)</li>
      <li>MongoDB Atlas</li>
      <li>Cloudinary (Image Uploads)</li>
      <li>Mapbox API</li>
    </ul>
    <hr />
    <h2>🔐 Security Features</h2>
    <ul>
      <li>JWT stored in httpOnly cookies</li>
      <li>Secure cookie configuration</li>
      <li>Rate limiting for login & registration</li>
      <li>Input validation using Joi</li>
      <li>HTML sanitization to prevent XSS</li>
      <li>MongoDB query sanitization</li>
      <li>Helmet security headers</li>
    </ul>
    <hr />
    <h2>✨ Features</h2>
    <ul>
      <li>🔑 User authentication (Register / Login / Logout)</li>
      <li>🏕️ Create, edit, and delete campgrounds</li>
      <li>📸 Multiple image uploads via Cloudinary</li>
      <li>⭐ Leave, edit, and delete reviews</li>
      <li>🗺️ Interactive Mapbox integration</li>
      <li>📍 Cluster map view</li>
      <li>🔐 Authorization (Only owners can edit/delete)</li>
      <li>📱 Fully responsive UI</li>
    </ul>
    <hr />
    <h2>📦 Installation (Local Setup)</h2>
    <h3>1️⃣ Clone the Repository</h3>
    <pre>
git clone https://github.com/yourusername/yelpcamp-v2.git
cd yelpcamp-v2
</pre>
    <h3>2️⃣ Install Dependencies</h3>
    <p><strong>Frontend</strong></p>
    <pre>
cd client
npm install
</pre>
    <p><strong>Backend</strong></p>
    <pre>
cd server
npm install
</pre>
    <h3>3️⃣ Environment Variables</h3>
    <p><strong>Backend (.env)</strong></p>
    <pre>
MONGO_URI=
JWT_SECRET=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_KEY=
CLOUDINARY_SECRET=
MAPBOX_TOKEN=
NODE_ENV=development
</pre>
    <p><strong>Frontend (.env)</strong></p>
    <pre>
VITE_MAPBOX_TOKEN=
VITE_API_URL=http://localhost:3000
</pre>
    <h3>4️⃣ Run the Application</h3>
    <p><strong>Backend</strong></p>
    <pre>
npm run dev
</pre>
    <p><strong>Frontend</strong></p>
    <pre>
npm run dev
</pre>
    <hr />
    <h2>📂 Project Structure</h2>
    <pre>
client/
 ├── components/
 ├── pages/
 ├── contexts/
 ├── api/
 └── App.jsx

server/
 ├── models/
 ├── routes/
 ├── controllers/
 ├── middleware/
 ├── utils/
 └── app.js
</pre>
    <hr />
    <h2>🧠 What I Learned</h2>
    <ul>
      <li>Implementing JWT authentication with cookies</li>
      <li>Handling secure cross-site cookies in production</li>
      <li>Mapbox clustering & geolocation</li>
      <li>Building secure Express applications</li>
      <li>Proper validation & sanitization techniques</li>
      <li>Deploying full-stack applications</li>
    </ul>
    <h2>The Why: From Monolith to Modern Stack</h2>
    <p>
      This project began as a classic monolithic CRUD application. While
      functional, it lacked the "snappiness" and security flexibility of modern
      web standards.
    </p>
    <p>
      <strong>Refactor Journey:</strong> I decided to tear down the monolith to
      implement a decoupled architecture. This allowed me to:
    </p>
    <ul>
      <li>
        Build a stateless REST API that handles security via encrypted HttpOnly
        cookies.
      </li>
      <li>
        Create a dynamic React frontend that provides a seamless, "app-like"
        experience without full-page reloads.
      </li>
      <li>
        Solve complex production deployment issues, such as Cross-Origin
        Resource Sharing (CORS) and Cross-Site Cookie persistence between
        different cloud environments.
      </li>
    </ul>
    <hr />
    <h2>📌 Future Improvements</h2>
    <ul>
      <li>Token refresh system</li>
      <li>Role-based access control</li>
      <li>Google account integration</li>
      <li>
        Accurate coordinates instead of random coordinates when adding
        campground location
      </li>
      <li>Pagination</li>
      <li>TypeScript migration</li>
      <li>Automated testing</li>
      <li>Search bar & Filter</li>
    </ul>
    <hr />
    <h2>📸 Screenshots</h2>
    <img src="./screenshots/image.png" alt="" />
    <img src="./screenshots/campgrounds_index.png">
    <img src="./screenshots/login.png">
    <img src="./screenshots/registration.png">
    <img src="./screenshots/individual-campground-image.png">
    <hr />
    <h2>👤 Author</h2>
    <p>
      <strong>John Mhar Castañeda</strong><br />
      Bachelor of Science in Information Technology<br />
      Aspiring Full-Stack Developer
    </p>
    <p>
      GitHub: https://github.com/gitmhar <br />
      LinkedIn: www.linkedin.com/in/john-mhar-castañeda
    </p>
    <hr />
    <p align="center">🔥 Built with passion and deployed to production 🔥</p>

