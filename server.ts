import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';

interface User {
  id: string;
  username: string;
  email: string;
  phone: string;
  passwordHash: string;
  isVerified: boolean;
  otpCode: string;
  createdAt: string;
  invitedBy?: string;
  country?: 'Saudi Arabia' | 'Pakistan' | 'Other';
}

interface Friendship {
  id: string;
  user1Id: string;
  user2Id: string;
  createdAt: string;
}

interface CallSession {
  id: string;
  roomName: string;
  callerId: string;
  receiverId: string;
  status: 'active' | 'ended';
  createdAt: string;
}

// In-memory data store with file backing for persistence
const DATA_FILE = path.join(process.cwd(), 'data_store.json');

let users: User[] = [
  {
    id: 'user_saudi_demo',
    username: 'Tariq Al-Mansoor',
    email: 'tariq@saudi.com',
    phone: '+966 50 123 4567',
    passwordHash: 'password123',
    isVerified: true,
    otpCode: '123456',
    createdAt: new Date().toISOString(),
    country: 'Saudi Arabia'
  },
  {
    id: 'user_pak_demo',
    username: 'Hamza Khan',
    email: 'hamza@pakistan.com',
    phone: '+92 300 9876543',
    passwordHash: 'password123',
    isVerified: true,
    otpCode: '654321',
    createdAt: new Date().toISOString(),
    country: 'Pakistan'
  }
];

let friendships: Friendship[] = [
  {
    id: 'f_demo_1',
    user1Id: 'user_saudi_demo',
    user2Id: 'user_pak_demo',
    createdAt: new Date().toISOString()
  }
];

let activeCalls: CallSession[] = [];

// Load persisted data if exists
try {
  if (fs.existsSync(DATA_FILE)) {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (parsed.users) users = parsed.users;
    if (parsed.friendships) friendships = parsed.friendships;
  }
} catch (e) {
  console.log('Error reading persistent data store, using initial defaults.');
}

function saveData() {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ users, friendships }, null, 2));
  } catch (e) {
    console.error('Failed to save data store:', e);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- API ROUTES ---

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // SIGNUP
  app.post('/api/auth/signup', (req, res) => {
    const { username, email, phone, password, refUserId } = req.body;

    if (!username || !email || !phone || !password) {
      return res.status(400).json({ error: 'All fields are required (username, Gmail/email, phone, password)' });
    }

    const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser && existingUser.isVerified) {
      return res.status(400).json({ error: 'An account with this email already exists. Please login instead.' });
    }

    // Generate 6 digit random OTP code
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const userId = 'usr_' + Date.now() + '_' + Math.floor(Math.random() * 1000);

    // Detect likely country based on phone prefix
    let country: 'Saudi Arabia' | 'Pakistan' | 'Other' = 'Other';
    if (phone.includes('+966')) country = 'Saudi Arabia';
    else if (phone.includes('+92')) country = 'Pakistan';

    const newUser: User = {
      id: userId,
      username,
      email: email.toLowerCase(),
      phone,
      passwordHash: password, // In production use bcrypt
      isVerified: false,
      otpCode,
      createdAt: new Date().toISOString(),
      invitedBy: refUserId || undefined,
      country
    };

    if (existingUser && !existingUser.isVerified) {
      // replace pending unverified account
      users = users.filter(u => u.email.toLowerCase() !== email.toLowerCase());
    }

    users.push(newUser);
    saveData();

    res.json({
      success: true,
      message: 'Verification 6-digit code sent!',
      userId: newUser.id,
      otpCode: otpCode, // Provided in payload so live web UI can show notification/toast
      email: newUser.email
    });
  });

  // VERIFY 6-DIGIT CODE
  app.post('/api/auth/verify-otp', (req, res) => {
    const { userId, email, otpCode } = req.body;

    const user = users.find(u => u.id === userId || u.email.toLowerCase() === (email || '').toLowerCase());
    if (!user) {
      return res.status(404).json({ error: 'User record not found.' });
    }

    if (user.otpCode !== otpCode.trim()) {
      return res.status(400).json({ error: 'Invalid 6-digit verification code. Please check and try again.' });
    }

    user.isVerified = true;

    // Handle friend invite link linking!
    if (user.invitedBy) {
      const referrer = users.find(u => u.id === user.invitedBy);
      if (referrer) {
        // check if friendship already exists
        const exists = friendships.some(f => 
          (f.user1Id === user.id && f.user2Id === referrer.id) ||
          (f.user1Id === referrer.id && f.user2Id === user.id)
        );
        if (!exists) {
          friendships.push({
            id: 'f_' + Date.now(),
            user1Id: user.id,
            user2Id: referrer.id,
            createdAt: new Date().toISOString()
          });
        }
      }
    }

    saveData();

    const { passwordHash, otpCode: _, ...userWithoutSecrets } = user;
    res.json({
      success: true,
      message: 'Account verified successfully!',
      user: userWithoutSecrets
    });
  });

  // LOGIN
  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      return res.status(400).json({ error: 'No account found with this email. Please check or create an account.' });
    }

    if (user.passwordHash !== password) {
      return res.status(400).json({ error: 'Incorrect password. Please try again.' });
    }

    if (!user.isVerified) {
      return res.status(403).json({
        error: 'Account email is not verified yet.',
        isUnverified: true,
        userId: user.id,
        otpCode: user.otpCode
      });
    }

    const { passwordHash, otpCode, ...userWithoutSecrets } = user;
    res.json({
      success: true,
      message: 'Logged in successfully',
      user: userWithoutSecrets
    });
  });

  // GET FRIENDS FOR A USER
  app.get('/api/friends/:userId', (req, res) => {
    const { userId } = req.params;

    // find all friend IDs linked to this user
    const friendRelations = friendships.filter(f => f.user1Id === userId || f.user2Id === userId);
    const friendIds = friendRelations.map(f => f.user1Id === userId ? f.user2Id : f.user1Id);

    const friendProfiles = users
      .filter(u => friendIds.includes(u.id))
      .map(u => {
        const { passwordHash, otpCode, ...clean } = u;
        return clean;
      });

    res.json({ friends: friendProfiles });
  });

  // MANUALLY ADD FRIEND / SEARCH FRIEND BY EMAIL OR PHONE OR ID
  app.post('/api/friends/add', (req, res) => {
    const { currentUserId, friendIdentifier } = req.body;

    const currentUser = users.find(u => u.id === currentUserId);
    if (!currentUser) return res.status(404).json({ error: 'User not found' });

    const targetUser = users.find(u => 
      u.id === friendIdentifier || 
      u.email.toLowerCase() === friendIdentifier.toLowerCase() ||
      u.phone.replace(/\s+/g, '') === friendIdentifier.replace(/\s+/g, '') ||
      u.username.toLowerCase() === friendIdentifier.toLowerCase()
    );

    if (!targetUser) {
      return res.status(404).json({ error: 'No user found matching that Email or Phone number.' });
    }

    if (targetUser.id === currentUserId) {
      return res.status(400).json({ error: 'You cannot add yourself as a friend.' });
    }

    const exists = friendships.some(f => 
      (f.user1Id === currentUserId && f.user2Id === targetUser.id) ||
      (f.user1Id === targetUser.id && f.user2Id === currentUserId)
    );

    if (exists) {
      return res.status(400).json({ error: `${targetUser.username} is already in your friends list!` });
    }

    friendships.push({
      id: 'f_' + Date.now(),
      user1Id: currentUserId,
      user2Id: targetUser.id,
      createdAt: new Date().toISOString()
    });

    saveData();

    res.json({
      success: true,
      message: `Successfully added ${targetUser.username} as a friend!`,
      friend: {
        id: targetUser.id,
        username: targetUser.username,
        email: targetUser.email,
        phone: targetUser.phone,
        country: targetUser.country
      }
    });
  });

  // UPDATE SETTINGS (Email / Password / Phone / Username)
  app.post('/api/user/update-settings', (req, res) => {
    const { userId, currentPassword, newEmail, newPassword, newUsername, newPhone } = req.body;

    const user = users.find(u => u.id === userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    if (user.passwordHash !== currentPassword) {
      return res.status(400).json({ error: 'Current password is incorrect. Security verification failed.' });
    }

    if (newEmail && newEmail.toLowerCase() !== user.email) {
      const emailTaken = users.some(u => u.id !== userId && u.email.toLowerCase() === newEmail.toLowerCase());
      if (emailTaken) {
        return res.status(400).json({ error: 'This Gmail/Email address is already in use by another account.' });
      }
      user.email = newEmail.toLowerCase();
    }

    if (newPassword) {
      user.passwordHash = newPassword;
    }

    if (newUsername) {
      user.username = newUsername;
    }

    if (newPhone) {
      user.phone = newPhone;
      if (newPhone.includes('+966')) user.country = 'Saudi Arabia';
      else if (newPhone.includes('+92')) user.country = 'Pakistan';
    }

    saveData();

    const { passwordHash, otpCode, ...clean } = user;
    res.json({
      success: true,
      message: 'Account settings updated successfully in live web!',
      user: clean
    });
  });

  // CREATE OR GET VIDEO CALL ROOM
  app.post('/api/call/room', (req, res) => {
    const { hostUserId, friendUserId } = req.body;

    const host = users.find(u => u.id === hostUserId);
    const friend = users.find(u => u.id === friendUserId);

    // Create unique Jitsi Room Name
    const roomSlug = `PakSaudi_Call_${Date.now().toString().slice(-6)}_${Math.random().toString(36).substring(2, 6)}`;

    res.json({
      success: true,
      roomName: roomSlug,
      jitsiUrl: `https://meet.jit.si/${roomSlug}`,
      hostName: host ? host.username : 'User',
      friendName: friend ? friend.username : 'Friend'
    });
  });

  // --- VITE / STATIC SERVING ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
