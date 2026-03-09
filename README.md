# Blood Donation Management Web Application

A comprehensive full-stack Blood Donation Management System built with the MERN stack (MongoDB, Express via Next.js API Routes, React.js, Node.js) that connects university students as blood donors with those in need.

## Features

### User Features
- **User Registration & Authentication**: Full JWT-based authentication system with password hashing
- **Donor Profile**: Complete donor profiles with blood group, location, and donation history
- **Find Donors**: Powerful search system with filters by blood group, division, district, and upazila
- **Donation Tracking**: Track last donation date with 90-day eligibility checks
- **Availability Status**: Toggle donor availability for new donations
- **Call Donor**: Direct contact functionality for urgent blood requests
- **Responsive Design**: Mobile-first design that works seamlessly across all devices

### Blood Request Features
- **Create Blood Requests**: Emergency blood requests with patient details
- **Active Request Tracking**: View all active blood requests on homepage
- **Request Management**: Users can update or cancel their requests
- **Status Updates**: Track request status (Active, Completed, Cancelled)

### Admin Features
- **Admin Dashboard**: Comprehensive dashboard with statistics and analytics
- **User Management**: View, update, and delete users
- **Blood Request Management**: Manage all blood requests across the platform
- **Contact Messages**: View and manage contact form submissions
- **Donor Statistics**: View distribution by blood group and availability

## Technology Stack

### Frontend
- **React 19.2.4** - UI framework
- **Next.js 16.1.6** - React framework with API routes
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide Icons** - Beautiful icon library
- **Axios** - HTTP client

### Backend
- **Next.js API Routes** - REST API endpoints
- **Node.js** - JavaScript runtime
- **Express.js Integration** - Via Next.js API routes
- **JWT** - JSON Web Token authentication
- **bcryptjs** - Password hashing

### Database
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **Database Indexing** - Optimized queries for performance

### Authentication & Security
- **JWT Tokens** - Secure authentication
- **HTTP-only Cookies** - Secure token storage
- **Password Hashing** - bcryptjs hashing
- **Role-based Access Control** - Admin and donor roles
- **Middleware Protection** - Protected routes and APIs

## Project Structure

```
blood-donation-app/
├── app/
│   ├── api/                      # API Routes
│   │   ├── auth/                 # Authentication endpoints
│   │   ├── donors/               # Donor management endpoints
│   │   ├── requests/             # Blood request endpoints
│   │   ├── admin/                # Admin endpoints
│   │   └── contact/              # Contact form endpoint
│   ├── about/                    # About page
│   ├── contact/                  # Contact page
│   ├── dashboard/                # User dashboard
│   ├── find-donors/              # Donor search page
│   ├── login/                    # Login page
│   ├── register/                 # Registration page
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page
│   └── globals.css               # Global styles
├── components/
│   ├── Header.tsx                # Navigation header
│   ├── Footer.tsx                # Footer component
│   └── ui/                       # Shadcn UI components
├── lib/
│   ├── db.ts                     # MongoDB connection
│   ├── auth.ts                   # Authentication utilities
│   ├── api.ts                    # API client functions
│   └── models/                   # Mongoose schemas
├── middleware.ts                 # Route protection middleware
├── .env.example                  # Environment variables template
└── package.json                  # Dependencies

## Installation & Setup

### 1. Prerequisites
- Node.js 18+ and npm/pnpm
- MongoDB instance (local or cloud like MongoDB Atlas)
- Git

### 2. Clone the Repository
```bash
git clone <repository-url>
cd blood-donation-app
```

### 3. Install Dependencies
```bash
npm install
# or
pnpm install
```

### 4. Environment Configuration
Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
# MongoDB Connection String (get from MongoDB Atlas or local instance)
MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/blood-donation?retryWrites=true&w=majority

# Generate a secure JWT secret
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# API URL
NEXT_PUBLIC_API_URL=http://localhost:3000

# Environment
NODE_ENV=development
```

### 5. MongoDB Setup

**Option A: MongoDB Atlas (Recommended)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new cluster
4. Get connection string from "Connect" > "Drivers"
5. Add your connection string to `.env.local`

**Option B: Local MongoDB**
1. Install MongoDB locally
2. Start MongoDB service
3. Connection string: `mongodb://localhost:27017/blood-donation`

### 6. Run Development Server
```bash
npm run dev
# or
pnpm dev
```

The application will be available at http://localhost:3000

## API Documentation

### Authentication Endpoints

**Register User**
- `POST /api/auth/register`
- Body: Full donor registration data

**Login**
- `POST /api/auth/login`
- Body: `{ email, password }`

**Get Profile**
- `GET /api/auth/profile` (Protected)

**Logout**
- `POST /api/auth/logout`

### Donor Endpoints

**Search Donors**
- `GET /api/donors/search?bloodGroup=O+&division=Dhaka&district=Dhaka`

**Get All Donors**
- `GET /api/donors?page=1&limit=20`

**Update Donor Profile**
- `PUT /api/donors/update` (Protected)

**Update Donation Date**
- `PUT /api/donors/update-donation` (Protected)

### Blood Request Endpoints

**Get All Requests**
- `GET /api/requests?page=1&limit=10&status=Active`

**Create Request**
- `POST /api/requests` (Protected)

**Update Request**
- `PUT /api/requests/:id` (Protected)

**Delete Request**
- `DELETE /api/requests/:id` (Protected)

### Admin Endpoints

**Get Statistics**
- `GET /api/admin/stats` (Admin only)

**Get Users**
- `GET /api/admin/users?page=1&limit=20&role=donor` (Admin only)

**Update User**
- `PUT /api/admin/users/:id` (Admin only)

**Delete User**
- `DELETE /api/admin/users/:id` (Admin only)

**Get Contact Messages**
- `GET /api/admin/contact` (Admin only)

**Delete Contact Message**
- `DELETE /api/admin/contact` (Admin only)

### Contact Endpoint

**Send Message**
- `POST /api/contact`
- Body: `{ name, email, subject, message }`

## Pages

1. **Home** (`/`) - Landing page with statistics and recent requests
2. **Find Donors** (`/find-donors`) - Search donors with filters
3. **Register** (`/register`) - New user registration
4. **Login** (`/login`) - User login
5. **Dashboard** (`/dashboard`) - User profile and donation history
6. **About** (`/about`) - About the platform
7. **Contact** (`/contact`) - Contact form and information
8. **Admin Dashboard** (`/admin`) - Admin management interface

## Database Models

### User Schema
- name, studentId, email, password
- phone, bloodGroup, dateOfBirth
- division, district, upazila, address
- lastDonationDate, availabilityStatus
- role (donor/admin), timestamps

### BloodRequest Schema
- patientName, bloodGroup, hospital
- division, district, upazila
- contactNumber, requiredDate, message
- createdBy (user reference)
- status, timestamps

### ContactMessage Schema
- name, email, subject, message
- timestamps

## Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Go to https://vercel.com
3. Import your GitHub repository
4. Add environment variables in Vercel dashboard
5. Deploy!

### Deploy to Other Platforms

Ensure MongoDB is accessible and all environment variables are set.

## Features Implemented

✅ Full Authentication System with JWT
✅ Donor Registration and Profile Management
✅ Advanced Donor Search with Multiple Filters
✅ Blood Request Management
✅ Admin Dashboard with Statistics
✅ Responsive Mobile Design
✅ Dark Theme with Red Accents
✅ Contact Form Integration
✅ Role-based Access Control
✅ 90-Day Donation Eligibility Check
✅ Pagination for Search Results
✅ Form Validation and Error Handling
✅ Professional UI/UX

## Testing

### Test Account
- Email: demo@example.com
- Password: password123

### Create Test Data
Use the registration form to create new donor accounts and test the system.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Database indexing on frequently queried fields
- Pagination for large result sets
- Efficient API caching strategies
- Optimized images and assets
- Code splitting with Next.js

## Security Features

- JWT-based authentication
- HTTP-only secure cookies
- Password hashing with bcryptjs
- Protected API routes with middleware
- Input validation and sanitization
- Role-based access control
- CORS configuration

## Future Enhancements

- Real-time notifications for blood requests
- SMS/Email notifications
- Payment integration for donations
- Donation history analytics
- Blood bank integration
- Mobile app (React Native)
- Advanced analytics dashboard
- Blog section

## Troubleshooting

### MongoDB Connection Error
- Verify MongoDB is running
- Check connection string in .env.local
- Ensure IP is whitelisted in MongoDB Atlas

### API Routes Not Working
- Clear `.next` folder
- Restart development server
- Check environment variables

### Authentication Issues
- Clear cookies in browser
- Check JWT_SECRET is set
- Verify user exists in database

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is open source and available under the MIT License.

## Contact & Support

For support or questions, please reach out to:
- Email: support@blooddonation.com
- Website: https://blooddonation.com

---

Built with ❤️ using Next.js, React, and MongoDB
