# ORBIT - Architecture Overview

## Frontend Architecture

### Framework
- **Next.js 14+** with App Router
- **React 18+** with concurrent features
- **TypeScript** for type safety throughout
- **SCSS** with modules for styling

### Directory Structure (Frontend)
```
src/
  app/                    # Next.js App Router pages
    layout.tsx           # Root layout
    page.tsx            # Homepage
    explore/            # Explore projects
    projects/           # Project details
    creators/           # Creator discovery
    creator/[id]/        # Individual creator profile
    dashboard/          # Creator dashboard
    admin/              # Admin panel
    auth/               # Authentication pages
  components/            # Reusable UI components
    layout/              # Navigation, header, footer
    ui/                  # Generic UI (buttons, inputs, cards)
    projects/            # Project-related components
    creators/            # Creator-related components
    forms/               # Form components
    layout/              # Page layouts
  hooks/                 # Custom React hooks
    use-auth.ts         # Authentication hook
    use-projects.ts     # Project data hook
    use-creators.ts     # Creator data hook
    use-collections.ts  # Collections hook
  lib/                   # Utility libraries
    utils.ts            # General utilities
    constants.ts        # Constants and config
    api/                # API service layer
  styles/                # Global SCSS styles
    variables.scss      # Design tokens
    themes/             # Light/dark themes
  types/                 # TypeScript type definitions
    global.d.ts         # Global types
    api.ts              # API response types
    user.ts             # User types
    project.ts          # Project types
  context/              # React Context providers
    AuthContext.tsx     # Authentication state
    UserContext.tsx     # User profile state
  providers/            # Context providers setup
    app-providers.tsx   # Compose all providers
```

### Key Frontend Technologies
- **Next.js** for routing and server rendering
- **React Hook Form** with Yup/Zod integration
- **Lucide React** for icons
- **Framer Motion** for animations/transitions
- **GSAP** for advanced animations
- **Bootstrap** for base styling where appropriate

## Backend Architecture

### Framework
- **Node.js** with **Express.js**
- **MongoDB** as primary database
- **Mongoose** ODM for schema definitions
- **JWT** for authentication with secure HttpOnly cookies

### Directory Structure (Backend)
```
src/
  config/               # Configuration files
    db.config.ts        # MongoDB connection
    jwt.config.ts      # JWT settings
    cloudinary.config.ts # Image upload config
  middleware/          # Express middleware
    auth.middleware.ts  # JWT authentication
    error.middleware.ts # Error handling
    validation.middleware.ts # Input validation
  routes/              # API routes
    auth.routes.ts      # Authentication routes
    user.routes.ts      # User management routes
    project.routes.ts   # Project CRUD routes
    category.routes.ts  # Category routes
    creator.routes.ts   # Creator routes
    collaboration.routes.ts # Collaboration routes
    message.routes.ts   # Messaging routes
    notification.routes.ts # Notification routes
    admin.routes.ts     # Admin routes
  controllers/         # Request handlers
    auth.controller.ts
    user.controller.ts
    project.controller.ts
    category.controller.ts
    creator.controller.ts
    collaboration.controller.ts
    message.controller.ts
  models/              # Mongoose models
    user.model.ts
    project.model.ts
    category.model.ts
    comment.model.ts
    like.model.ts
    follow.model.ts
    collection.model.ts
    collaboration.model.ts
    notification.model.ts
    message.model.ts
  services/            # Business logic
    cloudinary.service.ts # Image upload service
    email.service.ts    # Email notifications
    token.service.ts    # JWT token management
  utils/               # Utility functions
    validation.ts       # Schema validation
    helper functions
  app.ts               # Express app setup
  index.js             # Entry point
```

### Key Backend Technologies
- **Express.js** for REST API
- **Mongoose** with schema validation
- **Cloudinary** for image/video storage and transformations
- **JWT** with cookie-based authentication
- **bcryptjs** for password hashing
- **Socket.IO** (planned for real-time features)
- **Celebrate/JoI** for request validation

## API Structure

### Base URL: `/api/v1/`

### Authentication Endpoints
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/logout` - User logout
- `POST /api/v1/auth/forgot-password` - Password reset request
- `POST /api/v1/auth/reset-password` - Reset password
- `GET /api/v1/auth/me` - Get current user profile

### Project Endpoints
- `GET /api/v1/projects` - List projects with filters
- `POST /api/v1/projects` - Create new project
- `GET /api/v1/projects/:id` - Get project details
- `PUT /api/v1/projects/:id` - Update project
- `DELETE /api/v1/projects/:id` - Delete project
- `GET /api/v1/projects/user/:userId` - User's projects

### Category Endpoints
- `GET /api/v1/categories` - List all categories
- `GET /api/v1/categories/:slug` - Get category by slug

### Creator Endpoints
- `GET /api/v1/creators` - List creators with filters
- `GET /api/v1/creators/:id` - Get creator profile
- `POST /api/v1/creators/:id/follow` - Follow creator
- `POST /api/v1/creators/:id/unfollow` - Unfollow creator

### Collaboration Endpoints
- `GET /api/v1/collaborations` - List collaboration opportunities
- `POST /api/v1/collaborations` - Create collaboration opportunity
- `GET /api/v1/collaborations/:id` - Get collaboration details
- `POST /api/v1/collaborations/:id/request` - Send request
- `PUT /api/v1/collaborations/:id/respond` - Accept/reject request

### Message/Notification Endpoints
- `GET /api/v1/messages` - Get messages
- `POST /api/v1/messages` - Send message
- `GET /api/v1/notifications` - Get notifications

### Response Format
All API responses follow a consistent format:
```json
{
  "success": true,
  "data": { ... },
  "message": "Optional success message",
  "pagination": { ... } // For list endpoints
}
```

Error responses:
```json
{
  "success": false,
  "error": "Error message",
  "statusCode": 400/401/403/404/500
}
```

## Authentication & Authorization

### Authentication Strategy
- **JWT** tokens stored in HttpOnly Secure Cookies
- **Session persistence** across browser restarts
- **Refresh token** rotation (if needed)
- **CSRF protection** enabled for cookie-based requests

### User Roles
- **Visitor** - Can browse projects, view creator profiles
- **Registered User** - Can like, save, follow, create collections
- **Creator** - Can publish projects, create collaborations, have profile
- **Admin** - Can manage users, moderate content, platform settings

### Role Hierarchy
```
Visitor < Registered User < Creator < Admin
```

### Protected Routes
- All API routes require authentication except public browse routes
- Route handlers check user role for authorization
- Admin routes require admin role verification

### Cookie Settings
- `httpOnly: true`
- `secure: true` (HTTPS production)
- `sameSite: 'lax'` 
- `maxAge` based on session duration
- Same-site cookie strategy for cross-site protection

## Database Relationships & MongoDB Schemas

### Core Models

#### User Model
- Authentication credentials (email, password hash)
- Profile information (name, bio, creative role)
- Role type (visitor, creator, admin)
- Social links (GitHub, Twitter, Dribbble, etc.)
- Settings and preferences
- Timestamps (createdAt, updatedAt)

#### Project Model
- Title and description
- Creator reference (ObjectId → User)
- Cover image (Cloudinary URL)
- Multiple project images (Cloudinary URLs)
- Category reference (ObjectId → Category)
- Tools/technologies array
- Status (draft, published)
- Like count
- Comment count
- View count
- Creation and update timestamps
- Collaboration options enabled/disabled

#### Category Model
- Name (print, web, 3d, motion, etc.)
- Slug for URL
- Description
- Parent category (if subcategory)
- Project count

#### Comment Model
- Content text
- Creator reference (ObjectId → User)
- Project reference (ObjectId → Project)
- Parent comment (for replies)
- Like count
- Status (approved, pending, deleted)
- Timestamps

#### Like Model
- User reference (ObjectId → User)
- Project reference (ObjectId → Project) OR Comment reference
- Type (like, dislike) - though primarily like
- Unique constraint: user + project must be unique

#### Follow Model
- Follower reference (ObjectId → User)
- Following reference (ObjectId → User)
- Unique constraint: follower + following must be unique
- Notification on follow/unfollow

#### Collection Model
- Name/title
- Creator reference (ObjectId → User - collector)
- Project references (array of ObjectIds → Projects)
- Is public/private
- Timestamps

#### Collaboration Model
- Title/description of opportunity
- Creator reference (ObjectId → User - poster)
- Required skills/tags
- Project type/description
- Status (open, in-progress, completed, closed)
- Applications received count
- Selected collaborator
- Timeline/deadline
- Timestamps

#### Notification Model
- User reference (ObjectId → User - recipient)
- Type (like, follow, comment, collaboration, etc.)
- Related item reference (project, comment, collaboration, etc.)
- Message content
- Is read flag
- Action URL (where to navigate on click)
- Timestamps

#### Message Model
- Sender reference (ObjectId → User)
- Recipient reference (ObjectId → User)
- Content/text content
- Read status
- Project/collaboration reference (optional)
- Timestamps

### Indexes
- User: `email` (unique), `role`
- Project: `creator`, `category`, `status`, `createdAt`
- Project compound: `({creator, status})`
- Like: `({user: 1, project: 1})` (unique), `project: 1`
- Follow: `({follower: 1, following: 1})` (unique)
- Comment: `project: 1`, `creator: 1`
- Collection: `creator: 1`
- Collaboration: `creator: 1`, `status: 1`
- Notification: `user: 1`, `isRead: 1`
- Message: `({sender: 1, recipient: 1})`

### Pagination
- Default: 12 items per page for projects
- Default: 20 items per page for creators
- Support for page and limit query parameters
- Cursor-based pagination for large datasets
- Meta information in responses (total, page, pages, hasMore)

## Image Storage & Upload Architecture

### Cloudinary Integration
- **Primary storage**: Cloudinary cloud
- **Transformation options**: 
  - Profile images: crop to face, resize 400x400
  - Project cover: fit within 1200x800, quality 80
  - Project images: consistent thumbnails, quality 85
- **Optimizations**: auto-format, color profile preservation
- **Backup**: Local temporary storage during upload

### Upload Flow
1. User selects images via React Dropzone/Upload component
2. Frontend uploads to Cloudinary signed URL (backend generates)
3. Cloudinary returns secure URLs
4. URLs stored in MongoDB document
5. Images served via Cloudinary CDN with cache headers
6. Transformations applied on delivery via URL parameters

### Image Specifications
- **Format**: WebP/AVIF preferred, JPEG fallback
- **Max file size**: 10MB per image
- **Dimensions**: 
  - Profile: Min 400x400, Max 2000x2000
  - Project cover: 1200x800 (recommended)
  - Project images: 16:9 ratio, consistent sizing
- **Quality**: 75-85% JPEG quality preset

### CDN Delivery
- Automatic format selection based on browser support
- Width/height parameter cropping
- Quality compression on delivery
- Secure signed URLs for private assets