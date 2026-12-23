# ORBIT - API Documentation

## Base URL
`https://api.orbit-platform.com/v1`

## Authentication
All authenticated routes require a JWT token sent via HttpOnly cookie. For API testing, token can be sent in `Authorization: Bearer <token>` header.

### Cookie Settings
- `httpOnly: true`
- `secure: true` (production HTTPS)
- `sameSite: 'lax'`
- `maxAge`: 30 days (adjustable)

## Error Response Format
```json
{
  "success": false,
  "error": "Error message",
  "statusCode": 400,
  "details": null
}
```

## Success Response Format
```json
{
  "success": true,
  "data": { ... },
  "message": "Optional success message",
  "pagination": { ... } // For list endpoints
}
```

---

## Endpoints

### Authentication

#### POST /api/v1/auth/register
Register a new user.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123",
  "name": "John Doe",
  "creativeRole": "designer",
  "socialLinks": {
    "website": "https://johncreates.com",
    "dribbble": "https://dribbble.com/john",
    "github": "https://github.com/johndoe"
  }
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "userId",
      "email": "user@example.com",
      "name": "John Doe",
      "role": "creator",
      "profileImage": null,
      "coverImage": null
    },
    "token": "jwt.token.here"
  },
  "message": "User registered successfully"
}
```

#### POST /api/v1/auth/login
User login.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": { ... },
    "token": "jwt.token.here"
  },
  "message": "Logged in successfully"
}
```

The login sets a JWT cookie in the response.

#### POST /api/v1/auth/logout
User logout.

**Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

#### POST /api/v1/auth/forgot-password
Request password reset.

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Password reset link sent to your email"
}
```

#### POST /api/v1/auth/reset-password
Reset password with token.

**Query Parameters:**
- `token`: Password reset token

**Request Body:**
```json
{
  "password": "newsecurepassword123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Password reset successfully"
}
```

#### GET /api/v1/auth/me
Get current user profile (requires authentication).

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": { ... full user profile ... }
  }
}
```

---

### Projects

#### GET /api/v1/projects
List projects with filtering, sorting, and pagination.

**Query Parameters:**
- `page`: number (default: 1)
- `limit`: number (default: 12)
- `category`: string (category slug)
- `sort`: 'newest' | 'oldest' | 'most-liked' | 'most-viewed'
- `search`: string (search in title/description/tags)
- `tag`: string (filter by tag)
- `status`: 'draft' | 'published'

**Response (200):**
```json
{
  "success": true,
  "data": {
    "projects": [...], // Array of project summaries
    "pagination": {
      "total": 150,
      "page": 1,
      "pages": 13,
      "hasMore": true
    }
  }
}
```

#### GET /api/v1/projects/:id
Get single project details.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "project": { ... full project details ... }
  }
}
```

#### POST /api/v1/projects
Create a new project (requires authentication).

**Request Body:**
```json
{
  "title": "My Awesome Design Project",
  "description": "Description of the project...",
  "category": "category-slug",
  "toolsTechnologies": ["Figma", "Adobe XD", "Photoshop"],
  "tags": ["ui", "ux", "web"],
  "isCollaborative": true,
  "collaborationEnabled": true
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "project": { ... created project ... }
  },
  "message": "Project created successfully"
}
```

#### PUT /api/v1/projects/:id
Update project (requires authentication and ownership).

**Request Body:** (partial fields allowed)

#### DELETE /api/v1/projects/:id
Delete project (requires authentication and ownership).

---

### Categories

#### GET /api/v1/categories
List all categories.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "categories": [...]
  }
}
```

#### GET /api/v1/categories/:slug
Get category by slug with project count.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "category": { ... }
  }
}
```

---

### Creators

#### GET /api/v1/creators
List creators with filtering.

**Query Parameters:**
- `page`: number (default: 1)
- `limit`: number (default: 20)
- `search`: string
- `role`: 'designer' | 'developer' | etc.
- `followedBy`: current user ID (if authenticated)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "creators": [...],
    "pagination": { ... }
  }
}
```

#### GET /api/v1/creators/:id
Get creator profile with followers/following count.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "creator": { ... full creator profile ... }
  }
}
```

#### POST /api/v1/creators/:id/follow
Follow a creator (requires authentication).

**Response (200):**
```json
{
  "success": true,
  "message": "Now following this creator"
}
```

#### POST /api/v1/creators/:id/unfollow
Unfollow a creator (requires authentication).

**Response (200):**
```json
{
  "success": true,
  "message": "Unfollowed this creator"
}
```

---

### Collaborations

#### GET /api/v1/collaborations
List collaboration opportunities.

**Query Parameters:**
- `page`: number (default: 1)
- `limit`: number (default: 10)
- `status`: 'open' | 'in-progress' | 'completed' | 'closed'
- `creator`: user ID (filter by creator)
- `search`: string

**Response (200):**
```json
{
  "success": true,
  "data": {
    "collaborations": [...],
    "pagination": { ... }
  }
}
```

#### POST /api/v1/collaborations
Create collaboration opportunity (requires authentication and creator role).

**Request Body:**
```json
{
  "title": "Senior UI Designer needed",
  "description": "We're looking for a talented UI designer...",
  "requiredSkills": ["Figma", "Adobe XD", "Design Systems"],
  "projectType": "web-design",
  "timeline": "2024-01-15",
  "reward": "$5,000 - $8,000"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "collaboration": { ... }
  },
  "message": "Collaboration opportunity created"
}
```

#### POST /api/v1/collaborations/:id/request
Send collaboration request (requires authentication).

**Response (200):**
```json
{
  "success": true,
  "message": "Collaboration request sent"
}
```

#### PUT /api/v1/collaborations/:id/respond
Respond to collaboration request (requires authentication).

**Request Body:**
```json
{
  "status": "accepted" | "rejected"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Request responded to"
}
```

---

### Comments

#### GET /api/v1/projects/:projectId/comments
List comments for a project.

**Query Parameters:**
- `page`: number (default: 1)
- `limit`: number (default: 20)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "comments": [...],
    "pagination": { ... }
  }
}
```

#### POST /api/v1/projects/:projectId/comments
Add comment to project (requires authentication).

**Request Body:**
```json
{
  "content": "Great project! Love the color palette."
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "comment": { ... }
  },
  "message": "Comment added"
}
```

#### POST /api/v1/comments/:id/reply
Reply to a comment (requires authentication).

---

### Likes

#### POST /api/v1/projects/:projectId/like
Like a project (requires authentication).

**Response (200):**
```json
{
  "success": true,
  "message": "Project liked"
}
```

#### POST /api/v1/projects/:projectId/unlike
Unlike a project (requires authentication).

**Response (200):**
```json
{
  "success": true,
  "message": "Project unliked"
}
```

#### POST /api/v1/comments/:commentId/like
Like a comment (requires authentication).

#### POST /api/v1/comments/:commentId/unlike
Unlike a comment (requires authentication).

---

### Follows

#### POST /api/v1/users/:userId/follow
Follow a user (requires authentication).

**Response (200):**
```json
{
  "success": true,
  "message": "Now following user"
}
```

#### POST /api/v1/users/:userId/unfollow
Unfollow a user (requires authentication).

---

### Collections

#### GET /api/v1/collections
List user's collections (requires authentication) or public collections.

**Query Parameters:**
- `page`: number (default: 1)
- `limit`: number (default: 12)
- `isPublic`: boolean

**Response (200):**
```json
{
  "success": true,
  "data": {
    "collections": [...],
    "pagination": { ... }
  }
}
```

#### POST /api/v1/collections
Create a new collection (requires authentication).

**Request Body:**
```json
{
  "title": "My Favorite UI Projects",
  "description": "UI design projects I love",
  "isPublic": true
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "collection": { ... }
  },
  "message": "Collection created"
}
```

#### POST /api/v1/collections/:collectionId/projects
Add project to collection.

#### DELETE /api/v1/collections/:collectionId/projects/:projectId
Remove project from collection.

---

### Messages

#### GET /api/v1/messages
Get messages for authenticated user.

**Query Parameters:**
- `page`: number (default: 1)
- `limit`: number (default: 20)
- `unreadOnly`: boolean

**Response (200):**
```json
{
  "success": true,
  "data": {
    "messages": [...],
    "pagination": { ... }
  }
}
```

#### POST /api/v1/messages
Send a message (requires authentication).

**Request Body:**
```json
{
  "recipient": "userId",
  "content": "Hello! I'd like to collaborate..."
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "message": { ... }
  },
  "message": "Message sent"
}
```

---

### Notifications

#### GET /api/v1/notifications
Get notifications for authenticated user.

**Query Parameters:**
- `page`: number (default: 1)
- `limit`: number (default: 20)
- `unreadOnly`: boolean

**Response (200):**
```json
{
  "success": true,
  "data": {
    "notifications": [...],
    "pagination": { ... }
  }
}
```

#### PUT /api/v1/notifications/:id/read
Mark notification as read.

**Response (200):**
```json
{
  "success": true,
  "message": "Notification marked as read"
}
```

#### PUT /api/v1/notifications/read-all
Mark all notifications as read.

**Response (200):**
```json
{
  "success": true,
  "message": "All notifications marked as read"
}
```

---

### Admin Endpoints

#### GET /api/v1/admin/analytics
Get platform analytics (admin only).

#### GET /api/v1/admin/users
List all users (admin only).

#### PUT /api/v1/admin/users/:id
Update user status (admin only).

#### GET /api/v1/admin/reports
List reports (admin only).

#### PUT /api/v1/admin/reports/:id
Moderate a report (admin only).