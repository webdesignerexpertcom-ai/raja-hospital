# Raja Hospital CMS

A premium, full-stack hospital website with a custom-built Admin CMS. Secure, dynamic, and production-ready.

## 🚀 Quick Setup

### 1. Prerequisites
- **Node.js**: Install from [nodejs.org](https://nodejs.org/) (LTS version).
- **MongoDB**: Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/atlas).

### 2. Installation
```powershell
# Navigate to project
cd "c:\Users\SR Services\hospital"

# Install dependencies
npm install
```

### 3. Environment Config
Rename `.env.example` to `.env.local` and fill in your details:
- `MONGODB_URI`: Your MongoDB connection string.
- `JWT_SECRET`: A random secure string (e.g., `hospital_cms_secret_2024`).
- `ADMIN_EMAIL`: `admin@rajahospital.in`
- `ADMIN_PASSWORD`: `Admin@1234`

### 4. Database Seeding
Create the default content and admin user:
```powershell
npm run seed
```

### 5. Start Development
```powershell
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) for the website and [http://localhost:3000/admin](http://localhost:3000/admin) for the CMS.

## 🛠️ CMS Features
- **Dynamic Content**: Edit Hero, About, Services, and Testimonials instantly.
- **Image Uploads**: Integrated local storage with high-quality previews.
- **Enquiry Management**: Track patient leads from the contact form.
- **SEO Manager**: Control meta tags for every page.
- **Security**: JWT-based authentication with httpOnly cookie protection.

## 🎨 Branding
- **Primary Color**: Deep Blue (#1E3A8A)
- **Secondary Color**: Teal (#14B8A6)
- **Typography**: Poppins (Headings) + Inter (Body)
