# ORBIT - MongoDB Database Schema

## Overview
This document defines the MongoDB database schemas and relationships for the ORBIT platform. All schemas use Mongoose with type safety and validation.

## Model Definitions

### 1. User Schema
```typescript
import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  email: string;
  password: string;
  name: string;
  bio?: string;
  creativeRole: 'designer' | 'developer' | 'photographer' | 'illustrator' | '3d-artist' | 'motion-designer' | 'other';
  socialLinks: {
    website?: string;
    dribbble?: string;
    behance?: string;
    twitter?: string;
    github?: string;
    instagram?: string;
  };
  portfolioUrl?: string;
  role: 'visitor' | 'creator' | 'admin';
  isEmailVerified: boolean;
  profileImage?: string; // Cloudinary URL
  coverImage?: string; // Cloudinary URL
  likesGiven: Schema.Types.ObjectId[]; // Projects liked
  collectionsCreated: Schema.Types.ObjectId[]; // Collections owned
  collaborationsPosted: Schema.Types.ObjectId[]; // Collaborations posted
  collaborationsApplied: Schema.Types.ObjectId[]; // Collaborations applied to
  followers: Schema.Types.ObjectId[]; // Users following this user
  following: Schema.Types.ObjectId[]; // Users this user follows
  notifications: Schema.Types.ObjectId[]; // Notification references
  messages: Schema.Types.ObjectId[]; // Message references
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      select: false, // Don't return password in queries
    },
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },
    bio: {
      type: String,
      maxlength: [500, 'Bio cannot exceed 500 characters'],
      default: '',
    },
    creativeRole: {
      type: String,
      required: true,
      enum: [
        'designer',
        'developer',
        'photographer',
        'illustrator',
        '3d-artist',
        'motion-designer',
        'other',
      ],
    },
    socialLinks: {
      website: String,
      dribbble: String,
      behance: String,
      twitter: String,
      github: String,
      instagram: String,
    },
    portfolioUrl: {
      type: String,
      match: [/^https?:\/\/.+/, 'Please provide a valid URL'],
    },
    role: {
      type: String,
      enum: ['visitor', 'creator', 'admin'],
      default: 'visitor',
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    profileImage: {
      type: String, // Cloudinary URL
    },
    coverImage: {
      type: String, // Cloudinary URL
    },
    likesGiven: [{
      type: Schema.Types.ObjectId,
      ref: 'Project',
    }],
    collectionsCreated: [{
      type: Schema.Types.ObjectId,
      ref: 'Collection',
    }],
    collaborationsPosted: [{
      type: Schema.Types.ObjectId,
      ref: 'Collaboration',
    }],
    collaborationsApplied: [{
      type: Schema.Types.ObjectId,
      ref: 'Collaboration',
    }],
    followers: [{
      type: Schema.Types.ObjectId,
      ref: 'User',
    }],
    following: [{
      type: Schema.Types.ObjectId,
      ref: 'User',
    }],
    notifications: [{
      type: Schema.Types.ObjectId,
      ref: 'Notification',
    }],
    messages: [{
      type: Schema.Types.ObjectId,
      ref: 'Message',
    }],
  },
  { timestamps: true }
);

// Hash password before saving
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare password
UserSchema.methods.comparePassword = async function(candidatePassword: string) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Indexes
UserSchema.index({ email: 1 }, { unique: true });
UserSchema.index({ role: 1 });
UserSchema.index({ 'followers': 1 });
UserSchema.index({ 'following': 1 });

export default mongoose.model<IUser>('User', UserSchema);
```

### 2. Project Schema
```typescript
export interface IProject extends Document {
  title: string;
  slug: string;
  description: string;
  creator: IUser['_id'];
  category: ICategory['_id'];
  coverImage: string; // Cloudinary URL
  images: string[]; // Cloudinary URLs
  toolsTechnologies: string[];
  status: 'draft' | 'published';
  likeCount: number;
  commentCount: number;
  viewCount: number;
  isCollaborative: boolean;
  collaborationEnabled: boolean;
  tags: string[];
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema: Schema = new Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
    },
    creator: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
    },
    coverImage: {
      type: String, // Cloudinary URL
      required: true,
    },
    images: [{
      type: String, // Cloudinary URLs
      validate: {
        validator: (value: string) => value.startsWith('https://res.cloudinary.com/'),
        message: 'Image must be a Cloudinary URL',
      },
    }],
    toolsTechnologies: [{
      type: String,
      trim: true,
    }],
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'draft',
    },
    likeCount: {
      type: Number,
      default: 0,
    },
    commentCount: {
      type: Number,
      default: 0,
    },
    viewCount: {
      type: Number,
      default: 0,
    },
    isCollaborative: {
      type: Boolean,
      default: false,
    },
    collaborationEnabled: {
      type: Boolean,
      default: true,
    },
    tags: [{
      type: String,
      trim: true,
    }],
    publishedAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

// Generate slug before saving
ProjectSchema.pre('save', async function(next) {
  if (!this.isModified('title')) return next();
  const slugify = require('slugify');
  this.slug = slugify(this.title, { lower: true, strict: true });
  next();
});

// Indexes
ProjectSchema.index({ creator: 1, status: 1 });
ProjectSchema.index({ category: 1, status: 1 });
ProjectSchema.index({ tags: 1 });
ProjectSchema.index({ likeCount: -1 });
ProjectSchema.index({ createdAt: -1 });

export default mongoose.model<IProject>('Project', ProjectSchema);
```

### 3. Category Schema
```typescript
export interface ICategory extends Document {
  name: string;
  slug: string;
  description?: string;
  color?: string; // Optional accent color for UI
  projectCount: number;
  parent?: ICategory['_id']; // For subcategories
  createdAt: Date;
  updatedAt: Date;
}

const CategorySchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Category name is required'],
      trim: true,
      maxlength: [50, 'Category name cannot exceed 50 characters'],
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      trim: true,
    },
    color: {
      type: String,
      validate: {
        validator: (v: string) => /^#([0-9A-F]{3}){1,2}$/i.test(v),
        message: 'Color must be a valid hex color',
      },
    },
    projectCount: {
      type: Number,
      default: 0,
    },
    parent: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
    },
  },
  { timestamps: true }
);

// Indexes
CategorySchema.index({ slug: 1 });
CategorySchema.index({ parent: 1 });
CategorySchema.index({ projectCount: -1 });

export default mongoose.model<ICategory>('Category', CategorySchema);
```

### 4. Comment Schema
```typescript
export interface IComment extends Document {
  content: string;
  creator: IUser['_id'];
  project: IProject['_id'];
  parent?: IComment['_id']; // For nested comments (replies)
  likeCount: number;
  status: 'approved' | 'pending' | 'deleted';
  createdAt: Date;
  updatedAt: Date;
}

const CommentSchema: Schema = new Schema(
  {
    content: {
      type: String,
      required: [true, 'Comment content is required'],
      trim: true,
      maxlength: [500, 'Comment cannot exceed 500 characters'],
    },
    creator: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    project: {
      type: Schema.Types.ObjectId,
      ref: 'Project',
      required: true,
    },
    parent: {
      type: Schema.Types.ObjectId,
      ref: 'Comment',
      // Deep populate for nested replies
    },
    likeCount: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['approved', 'pending', 'deleted'],
      default: 'approved',
    },
  },
  { timestamps: true }
);

// Indexes
CommentSchema.index({ project: 1, createdAt: -1 });
CommentSchema.index({ creator: 1 });
CommentSchema.index({ parent: 1 });

export default mongoose.model<IComment>('Comment', CommentSchema);
```

### 5. Like Schema
```typescript
export interface ILike extends Document {
  user: IUser['_id'];
  likeable: IProject['_id'] | IComment['_id'];
  likeableType: 'project' | 'comment';
  createdAt: Date;
}

const LikeSchema: Schema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    likeable: {
      type: Schema.Types.ObjectId,
      required: true,
      // This will be either project or comment
    },
    likeableType: {
      type: String,
      enum: ['project', 'comment'],
      required: true,
    },
  },
  { timestamps: true }
);

// Unique constraint: one like per user per project/comment
LikeSchema.index({ user: 1, likeable: 1, likeableType: 1 }, { unique: true });

export default mongoose.model<ILike>('Like', LikeSchema);
```

### 6. Follow Schema
```typescript
export interface IFollow extends Document {
  follower: IUser['_id'];
  following: IUser['_id'];
  createdAt: Date;
}

const FollowSchema: Schema = new Schema(
  {
    follower: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    following: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

// Unique constraint: one follow relationship per user pair
FollowSchema.index({ follower: 1, following: 1 }, { unique: true });

export default mongoose.model<IFollow>('Follow', FollowSchema);
```

### 7. Collection Schema
```typescript
export interface ICollection extends Document {
  title: string;
  description?: string;
  creator: IUser['_id'];
  projects: Schema.Types.ObjectId[];
  isPublic: boolean;
  tag?: string;
  createdAt: Date;
  updatedAt: Date;
}

const CollectionSchema: Schema = new Schema(
  {
    title: {
      type: String,
      required: [true, 'Collection title is required'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    creator: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    projects: [{
      type: Schema.Types.ObjectId,
      ref: 'Project',
    }],
    isPublic: {
      type: Boolean,
      default: true,
    },
    tag: {
      type: String,
    },
  },
  { timestamps: true }
);

// Indexes
CollectionSchema.index({ creator: 1 });
CollectionSchema.index({ isPublic: 1 });

export default mongoose.model<ICollection>('Collection', CollectionSchema);
```

### 8. Collaboration Schema
```typescript
export interface ICollaboration extends Document {
  title: string;
  description: string;
  creator: IUser['_id'];
  requiredSkills: string[];
  projectType?: string;
  status: 'open' | 'in-progress' | 'completed' | 'closed';
  applications: Schema.Types.ObjectId[]; // Users who applied
  selectedCollaborator?: IUser['_id'];
  timeline?: Date;
  reward?: string; // Optional reward/ compensation
  likeCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const CollaborationSchema: Schema = new Schema(
  {
    title: {
      type: String,
      required: [true, 'Collaboration title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Collaboration description is required'],
      trim: true,
    },
    creator: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    requiredSkills: [{
      type: String,
      trim: true,
    }],
    projectType: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['open', 'in-progress', 'completed', 'closed'],
      default: 'open',
    },
    applications: [{
      type: Schema.Types.ObjectId,
      ref: 'User',
    }],
    selectedCollaborator: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    timeline: {
      type: Date,
    },
    reward: {
      type: String,
    },
    likeCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Indexes
CollaborationSchema.index({ creator: 1, status: 1 });
CollaborationSchema.index({ status: 1 });
CollaborationSchema.index({ applications: 1 });

export default mongoose.model<ICollaboration>('Collaboration', CollaborationSchema);
```

### 9. Notification Schema
```typescript
export interface INotification extends Document {
  user: IUser['_id'];
  type: 'like' | 'follow' | 'comment' | 'collaboration' | 'message';
  title: string;
  message: string;
  relatedId?: IProject['_id'] | IComment['_id'] | ICollaboration['_id'];
  isRead: boolean;
  actionUrl?: string;
  createdAt: Date;
}

const NotificationSchema: Schema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      enum: ['like', 'follow', 'comment', 'collaboration', 'message'],
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      required: true,
    },
    relatedId: {
      type: Schema.Types.ObjectId,
      refPath: 'onModel',
    },
    onModel: {
      type: String,
      enum: ['Project', 'Comment', 'Collaboration'],
    },
    isRead: {
      type: Boolean,
      default: false,
    },
    actionUrl: {
      type: String,
    },
  },
  { timestamps: true }
);

// Indexes
NotificationSchema.index({ user: 1, isRead: 1 });
NotificationSchema.index({ createdAt: -1 });

export default mongoose.model<INotification>('Notification', NotificationSchema);
```

### 10. Message Schema
```typescript
export interface IMessage extends Document {
  sender: IUser['_id'];
  recipient: IUser['_id'];
  content: string;
  project?: IProject['_id']; // Optional project context
  collaboration?: ICollaboration['_id']; // Optional collaboration context
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const MessageSchema: Schema = new Schema(
  {
    sender: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    recipient: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    content: {
      type: String,
      required: [true, 'Message content is required'],
      trim: true,
    },
    project: {
      type: Schema.Types.ObjectId,
      ref: 'Project',
    },
    collaboration: {
      type: Schema.Types.ObjectId,
      ref: 'Collaboration',
    },
    isRead: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// Indexes
MessageSchema.index({ sender: 1, recipient: 1 });
MessageSchema.index({ recipient: 1, isRead: 1 });

export default mongoose.model<IMessage>('Message', MessageSchema);
```

## Summary of Relationships

### User ↔ Project (1:N)
- One user can create many projects
- A project belongs to one user

### User ↔ Category (N:M via Project)
- Users create projects in categories
- Categories have many projects

### User ↔ Comment (1:N)
- One user can write many comments
- Comments belong to one user

### User ↔ Like (N:M with uniqueness)
- One user can like many projects/comments
- One project/comment can be liked by many users
- Unique constraint prevents duplicate likes

### User ↔ Follow (N:M with uniqueness)
- One user can follow many users
- One user can be followed by many users
- Unique constraint prevents duplicate follows

### User ↔ Collection (1:N)
- One user can create many collections
- Collections belong to one user

### User ↔ Collaboration (N:M)
- One user can post many collaborations
- Users can apply to multiple collaborations

### Project ↔ Comment (1:N)
- One project can have many comments
- Comments belong to one project

### Project ↔ Like (N:M with uniqueness)
- One project can be liked by many users
- One user can like many projects
- Unique constraint

### Collaboration ↔ Application (N:M)
- One collaboration can have many applications
- Users can apply to multiple collaborations

### User ↔ Notification (N:M)
- One user can have many notifications
- Notifications are specific to one user

### User ↔ Message (N:M)
- Users send and receive messages
- Message thread between two users