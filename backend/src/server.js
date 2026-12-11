import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import mongoose from 'mongoose';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import { createHmac, scryptSync, timingSafeEqual } from 'node:crypto';

// Create the web server and choose its port from the environment or a local default.
const app = express();
const port = Number(process.env.PORT) || 3000;

// Allow the website to call this server and read JSON request bodies.
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '20kb' }));

// Keep one uploaded image in memory and reject large or non-image files.
const uploadImage = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, callback) => {
    if (!file.mimetype.startsWith('image/')) return callback(new Error('Only image files are allowed.'));
    return callback(null, true);
  },
});

// Use the Cloudinary credentials supplied in the backend environment.
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Describe the information an enquiry must contain and how its fields are cleaned.
const enquirySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  phone: { type: String, trim: true, maxlength: 40, default: '' },
  projectType: { type: String, required: true, trim: true, maxlength: 80 },
  location: { type: String, trim: true, maxlength: 160, default: '' },
  budget: { type: String, trim: true, maxlength: 80, default: '' },
  timeline: { type: String, trim: true, maxlength: 20, default: '' },
  details: { type: String, required: true, trim: true, minlength: 20, maxlength: 5000 },
}, { timestamps: true, versionKey: false });

// Create the database model used to save and validate enquiries.
const Enquiry = mongoose.model('Enquiry', enquirySchema);

// Describe a service shown on the public website and validate its main fields.
const serviceSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required.'], trim: true, minlength: [2, 'Title must be at least 2 characters.'], maxlength: [120, 'Title must be 120 characters or fewer.'] },
  description: { type: String, required: [true, 'Description is required.'], trim: true, minlength: [10, 'Description must be at least 10 characters.'], maxlength: [2000, 'Description must be 2000 characters or fewer.'] },
  imageUrl: {
    type: String,
    required: [true, 'Image URL is required.'],
    trim: true,
    validate: {
      validator: (value) => {
        try {
          const url = new URL(value);
          return url.protocol === 'http:' || url.protocol === 'https:';
        } catch {
          return false;
        }
      },
      message: 'Image URL must be a valid HTTP or HTTPS URL.',
    },
  },
  order: { type: Number, required: [true, 'Order is required.'], min: [0, 'Order must be zero or greater.'], validate: { validator: Number.isInteger, message: 'Order must be a whole number.' } },
  createdAt: { type: Date, default: Date.now },
}, { versionKey: false });

// Create the database model used to save and validate services.
const Service = mongoose.model('Service', serviceSchema);

// Describe a finished project and validate the details shown on the website.
const projectSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required.'], trim: true, minlength: [2, 'Title must be at least 2 characters.'], maxlength: [120, 'Title must be 120 characters or fewer.'] },
  category: { type: String, required: [true, 'Category is required.'], enum: { values: ['Residential', 'Luxury Villa'], message: 'Category must be Residential or Luxury Villa.' } },
  location: { type: String, required: [true, 'Location is required.'], trim: true, minlength: [2, 'Location must be at least 2 characters.'], maxlength: [160, 'Location must be 160 characters or fewer.'] },
  description: { type: String, required: [true, 'Description is required.'], trim: true, minlength: [10, 'Description must be at least 10 characters.'], maxlength: [2000, 'Description must be 2000 characters or fewer.'] },
  imageUrl: {
    type: String,
    required: [true, 'Image URL is required.'],
    trim: true,
    validate: {
      validator: (value) => {
        try {
          const url = new URL(value);
          return url.protocol === 'http:' || url.protocol === 'https:';
        } catch {
          return false;
        }
      },
      message: 'Image URL must be a valid HTTP or HTTPS URL.',
    },
  },
  order: { type: Number, required: [true, 'Order is required.'], min: [0, 'Order must be zero or greater.'], validate: { validator: Number.isInteger, message: 'Order must be a whole number.' } },
  createdAt: { type: Date, default: Date.now },
}, { versionKey: false });

// Create the database model used to save and validate projects.
const Project = mongoose.model('Project', projectSchema);

// Hash a password with its stored salt so a login can be checked safely.
function checkAdminPassword(password, storedHash) {
  const [algorithm, salt, expectedHex] = storedHash.split('$');
  if (algorithm !== 'scrypt' || !salt || !expectedHex || !/^[0-9a-f]+$/i.test(expectedHex)) return false;

  const expected = Buffer.from(expectedHex, 'hex');
  const actual = scryptSync(password, salt, expected.length);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

// Create a signed token that expires one hour after it is issued.
function createAdminToken(username) {
  const secret = process.env.JWT_SECRET;
  const issuedAt = Math.floor(Date.now() / 1000);
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const payload = Buffer.from(JSON.stringify({ sub: username, iat: issuedAt, exp: issuedAt + 60 * 60 })).toString('base64url');
  const content = `${header}.${payload}`;
  const signature = createHmac('sha256', secret).update(content).digest('base64url');
  return `${content}.${signature}`;
}

// Check the token's signature and expiry before allowing access to admin data.
function requireAdminToken(req, res, next) {
  const secret = process.env.JWT_SECRET;
  if (!secret) return res.status(503).json({ error: 'Admin authentication is not configured.' });

  const authorization = req.headers.authorization ?? '';
  const token = authorization.startsWith('Bearer ') ? authorization.slice(7) : '';

  try {
    const [headerPart, payloadPart, signaturePart] = token.split('.');
    if (!headerPart || !payloadPart || !signaturePart) throw new Error('Invalid token');

    const header = JSON.parse(Buffer.from(headerPart, 'base64url').toString('utf8'));
    const payload = JSON.parse(Buffer.from(payloadPart, 'base64url').toString('utf8'));
    const expectedSignature = createHmac('sha256', secret).update(`${headerPart}.${payloadPart}`).digest();
    const actualSignature = Buffer.from(signaturePart, 'base64url');
    if (header.alg !== 'HS256' || actualSignature.length !== expectedSignature.length || !timingSafeEqual(actualSignature, expectedSignature)) {
      throw new Error('Invalid token');
    }
    if (typeof payload.sub !== 'string' || typeof payload.exp !== 'number' || payload.exp <= Math.floor(Date.now() / 1000)) {
      throw new Error('Expired or invalid token');
    }

    req.adminUsername = payload.sub;
    return next();
  } catch {
    return res.status(401).json({ error: 'A valid admin login is required.' });
  }
}

// Report whether the server is running and connected to its database.
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

// Check the single admin account from .env and return a one-hour login token.
app.post('/api/admin/login', (req, res) => {
  const username = process.env.ADMIN_USERNAME;
  const passwordHash = process.env.ADMIN_PASSWORD_HASH;
  if (!username || !passwordHash || !process.env.JWT_SECRET) {
    return res.status(503).json({ error: 'Admin authentication is not configured.' });
  }

  const submittedUsername = typeof req.body?.username === 'string' ? req.body.username : '';
  const submittedPassword = typeof req.body?.password === 'string' ? req.body.password : '';
  if (submittedUsername !== username || !checkAdminPassword(submittedPassword, passwordHash)) {
    return res.status(401).json({ error: 'Username or password is incorrect.' });
  }

  return res.json({ token: createAdminToken(username), expiresIn: 3600 });
});

// Return every project for the public website, in the order chosen by the admin.
app.get('/api/projects', async (_req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: 1 }).lean();
    return res.json({ projects });
  } catch (error) {
    console.error('Failed to load projects:', error.message);
    return res.status(500).json({ error: 'Unable to load projects right now.' });
  }
});

// Save one project after checking the admin's bearer token and submitted fields.
app.post('/api/admin/projects', requireAdminToken, async (req, res) => {
  const { title, category, location, description, imageUrl, order } = req.body ?? {};
  try {
    const project = await Project.create({ title, category, location, description, imageUrl, order });
    return res.status(201).json({ message: 'Project created.', project });
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError || error instanceof mongoose.Error.CastError) {
      const details = error.errors ? Object.values(error.errors).map((item) => item.message) : [error.message];
      return res.status(400).json({ error: 'Please correct the project fields.', details });
    }
    console.error('Failed to create project:', error.message);
    return res.status(500).json({ error: 'Unable to create this project right now.' });
  }
});

// Update submitted project fields after checking the admin token and project ID.
app.put('/api/admin/projects/:id', requireAdminToken, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Project ID is invalid.' });
  }

  const allowedFields = ['title', 'category', 'location', 'description', 'imageUrl', 'order'];
  const submittedFields = Object.keys(req.body ?? {}).filter((field) => allowedFields.includes(field));
  if (submittedFields.length === 0) {
    return res.status(400).json({ error: 'Provide at least one project field to update: title, category, location, description, imageUrl, or order.' });
  }

  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ error: 'Project was not found.' });
    for (const field of submittedFields) project[field] = req.body[field];
    await project.save();
    return res.json({ message: 'Project updated.', project });
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError || error instanceof mongoose.Error.CastError) {
      const details = error.errors ? Object.values(error.errors).map((item) => item.message) : [error.message];
      return res.status(400).json({ error: 'Please correct the project fields.', details });
    }
    console.error('Failed to update project:', error.message);
    return res.status(500).json({ error: 'Unable to update this project right now.' });
  }
});

// Delete one project after checking the admin token and project ID.
app.delete('/api/admin/projects/:id', requireAdminToken, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Project ID is invalid.' });
  }

  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ error: 'Project was not found.' });
    return res.json({ message: 'Project deleted.' });
  } catch (error) {
    console.error('Failed to delete project:', error.message);
    return res.status(500).json({ error: 'Unable to delete this project right now.' });
  }
});

// Return every service for the public website, in the order chosen by the admin.
app.get('/api/services', async (_req, res) => {
  try {
    const services = await Service.find().sort({ order: 1, createdAt: 1 }).lean();
    return res.json({ services });
  } catch (error) {
    console.error('Failed to load services:', error.message);
    return res.status(500).json({ error: 'Unable to load services right now.' });
  }
});

// Save one service after checking the admin's bearer token and the submitted fields.
app.post('/api/admin/services', requireAdminToken, async (req, res) => {
  const { title, description, imageUrl, order } = req.body ?? {};
  try {
    const service = await Service.create({ title, description, imageUrl, order });
    return res.status(201).json({ message: 'Service created.', service });
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError || error instanceof mongoose.Error.CastError) {
      const details = error.errors ? Object.values(error.errors).map((item) => item.message) : [error.message];
      return res.status(400).json({ error: 'Please correct the service fields.', details });
    }
    console.error('Failed to create service:', error.message);
    return res.status(500).json({ error: 'Unable to create this service right now.' });
  }
});

// Update the submitted service fields after checking the admin token and ID.
app.put('/api/admin/services/:id', requireAdminToken, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Service ID is invalid.' });
  }

  const allowedFields = ['title', 'description', 'imageUrl', 'order'];
  const submittedFields = Object.keys(req.body ?? {}).filter((field) => allowedFields.includes(field));
  if (submittedFields.length === 0) {
    return res.status(400).json({ error: 'Provide at least one service field to update: title, description, imageUrl, or order.' });
  }

  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ error: 'Service was not found.' });
    for (const field of submittedFields) service[field] = req.body[field];
    await service.save();
    return res.json({ message: 'Service updated.', service });
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError || error instanceof mongoose.Error.CastError) {
      const details = error.errors ? Object.values(error.errors).map((item) => item.message) : [error.message];
      return res.status(400).json({ error: 'Please correct the service fields.', details });
    }
    console.error('Failed to update service:', error.message);
    return res.status(500).json({ error: 'Unable to update this service right now.' });
  }
});

// Delete one service after checking the admin token and ID.
app.delete('/api/admin/services/:id', requireAdminToken, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Service ID is invalid.' });
  }

  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) return res.status(404).json({ error: 'Service was not found.' });
    return res.json({ message: 'Service deleted.' });
  } catch (error) {
    console.error('Failed to delete service:', error.message);
    return res.status(500).json({ error: 'Unable to delete this service right now.' });
  }
});

// Upload one image to Cloudinary after checking the admin's JWT.
app.post('/api/admin/upload', requireAdminToken, uploadImage.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Please attach one image in the image field.' });
  if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
    return res.status(503).json({ error: 'Image uploads are not configured.' });
  }

  try {
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream({
        folder: 'northline/enquiries',
        transformation: { width: 1600, crop: 'limit', quality: 'auto', fetch_format: 'auto' },
      }, (error, uploadedImage) => {
        if (error) return reject(error);
        return resolve(uploadedImage);
      });
      stream.end(req.file.buffer);
    });
    return res.status(201).json({ url: result.secure_url });
  } catch (error) {
    console.error('Failed to upload image:', error.message);
    return res.status(502).json({ error: 'Unable to upload the image right now.' });
  }
});

// Return saved enquiries after the admin's bearer token has been checked.
app.get('/api/admin/enquiries', requireAdminToken, async (_req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 }).lean();
    return res.json({ enquiries });
  } catch (error) {
    console.error('Failed to load enquiries:', error.message);
    return res.status(500).json({ error: 'Unable to load enquiries right now.' });
  }
});

// Return one saved enquiry by its database ID after checking the admin token.
app.get('/api/admin/enquiries/:id', requireAdminToken, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Enquiry ID is invalid.' });
  }

  try {
    const enquiry = await Enquiry.findById(req.params.id).lean();
    if (!enquiry) return res.status(404).json({ error: 'Enquiry was not found.' });
    return res.json({ enquiry });
  } catch (error) {
    console.error('Failed to load enquiry:', error.message);
    return res.status(500).json({ error: 'Unable to load this enquiry right now.' });
  }
});

// Check a new enquiry, save it, and return a useful result to the website.
app.post('/api/enquiries', async (req, res) => {
  const { name, email, phone, 'project-type': projectType, location, budget, timeline, details } = req.body ?? {};
  const cleanName = typeof name === 'string' ? name.trim() : '';
  const cleanEmail = typeof email === 'string' ? email.trim() : '';
  const cleanDetails = typeof details === 'string' ? details.trim() : '';

  if (cleanName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || !projectType || cleanDetails.length < 20) {
    return res.status(400).json({ error: 'Please provide a valid name, email, project type, and project description.' });
  }

  try {
    const enquiry = await Enquiry.create({ name: cleanName, email: cleanEmail, phone, projectType, location, budget, timeline, details: cleanDetails });
    return res.status(201).json({ message: 'Enquiry received.', enquiry: { id: enquiry.id, createdAt: enquiry.createdAt } });
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      return res.status(400).json({ error: 'Some enquiry fields are invalid.' });
    }
    console.error('Failed to save enquiry:', error.message);
    return res.status(500).json({ error: 'Unable to save your enquiry right now.' });
  }
});

// Turn malformed JSON and other request errors into clear responses.
app.use((error, _req, res, _next) => {
  if (error instanceof multer.MulterError) {
    const status = error.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
    return res.status(status).json({ error: status === 413 ? 'Image must be 10 MB or smaller.' : 'Please upload one image at a time.' });
  }
  if (error.message === 'Only image files are allowed.') {
    return res.status(400).json({ error: error.message });
  }
  if (error instanceof SyntaxError && 'body' in error) {
    return res.status(400).json({ error: 'Request body must be valid JSON.' });
  }
  console.error('Request error:', error.message);
  return res.status(500).json({ error: 'An unexpected server error occurred.' });
});

// Connect to the database before starting to accept web requests.
async function start() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI must be set in the environment or backend/.env.');
  }
  await mongoose.connect(process.env.MONGODB_URI);
  app.listen(port, () => console.log(`Backend listening on port ${port}`));
}

// Show a startup error and stop if the server cannot start successfully.
start().catch((error) => {
  console.error('Failed to start backend:', error.message);
  process.exit(1);
});
