# EduLearn - Educational Course Platform

A modern educational website where users can browse and purchase web development courses. Built with HTML, CSS, JavaScript for the frontend and Node.js with TypeScript for the backend, integrated with SSLCommerz payment gateway.

## Features

- **Course Browsing**: Browse courses by category (Frontend, Backend, Full Stack, Mobile)
- **User Authentication**: Register and login system with JWT tokens
- **Course Purchase**: Secure payment processing with SSLCommerz
- **User Dashboard**: Track purchased courses and learning progress
- **Responsive Design**: Modern, mobile-friendly UI
- **Real-time Notifications**: User feedback for all actions

## Technology Stack

### Frontend

- HTML5
- CSS3 (with modern features like Grid, Flexbox, animations)
- Vanilla JavaScript (ES6+)
- Font Awesome icons

### Backend

- Node.js
- TypeScript
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- SSLCommerz payment gateway integration

## Prerequisites

Before running this application, make sure you have the following installed:

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- SSLCommerz account (for payment processing)

## Installation

1. **Clone or download the project**

   ```bash
   cd /Users/sinthia/Desktop/Projects
   ```

2. **Install root dependencies**

   ```bash
   npm install
   ```

3. **Install backend dependencies**

   ```bash
   cd backend
   npm install
   ```

4. **Set up environment variables**

   ```bash
   cp env.example .env
   ```

   Edit the `.env` file with your actual values:

   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/edu-courses
   JWT_SECRET=your_secure_jwt_secret_here
   SSLCOMMERZ_STORE_ID=your_sslcommerz_store_id
   SSLCOMMERZ_STORE_PASSWORD=your_sslcommerz_store_password
   SSLCOMMERZ_SANDBOX=true
   SSLCOMMERZ_SUCCESS_URL=http://localhost:3000/success.html
   SSLCOMMERZ_FAIL_URL=http://localhost:3000/fail.html
   SSLCOMMERZ_CANCEL_URL=http://localhost:3000/cancel.html
   ```

5. **Set up MongoDB**

   - Install MongoDB locally or use MongoDB Atlas
   - Make sure MongoDB is running on your system
   - Update the MONGODB_URI in your .env file

6. **Set up SSLCommerz**
   - Create an account at [SSLCommerz](https://sslcommerz.com/)
   - Get your Store ID and Store Password
   - Update the SSLCommerz credentials in your .env file
   - For testing, keep SSLCOMMERZ_SANDBOX=true

## Running the Application

### Development Mode

1. **Start the backend server**

   ```bash
   cd backend
   npm run dev
   ```

   The backend will run on http://localhost:5000

2. **Start the frontend server** (in a new terminal)

   ```bash
   cd frontend
   python -m http.server 3000
   ```

   The frontend will run on http://localhost:3000

   **Alternative for frontend:**

   ```bash
   # If you have Node.js http-server installed globally
   npx http-server frontend -p 3000
   ```

### Production Mode

1. **Build the backend**

   ```bash
   cd backend
   npm run build
   ```

2. **Start the production server**
   ```bash
   cd backend
   npm start
   ```

## Project Structure

```
edu-course-platform/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   ├── Course.ts
│   │   │   ├── User.ts
│   │   │   └── Purchase.ts
│   │   ├── routes/
│   │   │   ├── courses.ts
│   │   │   ├── users.ts
│   │   │   └── payments.ts
│   │   └── server.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── env.example
├── frontend/
│   ├── index.html
│   ├── dashboard.html
│   ├── success.html
│   ├── fail.html
│   ├── cancel.html
│   ├── styles.css
│   └── script.js
├── package.json
└── README.md
```

## API Endpoints

### Authentication

- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users/:userId/courses` - Get user's purchased courses

### Courses

- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course by ID
- `GET /api/courses/category/:category` - Get courses by category
- `POST /api/courses` - Create new course (admin)

### Payments

- `POST /api/payments/init` - Initialize payment
- `POST /api/payments/success` - Payment success callback
- `POST /api/payments/fail` - Payment failure callback
- `POST /api/payments/cancel` - Payment cancellation callback

## Usage

1. **Browse Courses**: Visit the homepage to see available courses
2. **Register/Login**: Create an account or login to purchase courses
3. **Purchase Course**: Click "Enroll Now" to start the payment process
4. **Payment**: Complete payment through SSLCommerz gateway
5. **Access Course**: After successful payment, access your course from the dashboard

## Sample Data

The application automatically adds sample courses when first loaded. These include:

- Complete Web Development Bootcamp
- React.js Masterclass
- Node.js Backend Development
- Mobile App Development with React Native

## SSLCommerz Integration

The payment system is integrated with SSLCommerz:

- Supports both sandbox and live modes
- Handles success, failure, and cancellation callbacks
- Automatically updates purchase status
- Adds purchased courses to user's account

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- CORS protection
- Input validation
- Secure payment processing

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**

   - Ensure MongoDB is running
   - Check the MONGODB_URI in your .env file

2. **Payment Gateway Issues**

   - Verify SSLCommerz credentials
   - Check if sandbox mode is enabled for testing
   - Ensure callback URLs are accessible

3. **CORS Errors**

   - Make sure the frontend is running on port 3000
   - Check that the backend is running on port 5000

4. **Build Errors**
   - Ensure all dependencies are installed
   - Check TypeScript configuration

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, email info@edulearn.com or create an issue in the repository.

---

**Note**: This is a demo application for educational purposes. For production use, ensure proper security measures, error handling, and testing are implemented.
