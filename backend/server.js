import express from 'express';
import cors from 'cors';
import axios from 'axios';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { syncBuiltinESMExports } from 'module';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Resolve paths for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve static React build — same-origin so CORS not needed for frontend

app.use(express.json());
app.use(cors()); // still needed if you call the API from external tools

// In-memory cache
let projectsCache = {
  data: null,
  timestamp: null
};

let leetcodeCache = {
  data: null,
  timestamp: null
};

const CACHE_DURATION = 15 * 60 * 1000; // 15 minutes

// Helper to load allowed repos
async function getAllowedRepos() {
  try {
    const configPath = path.join(__dirname, 'repos-config.json');
    const data = await fs.readFile(configPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading repos-config.json, returning default list:', error);
    return [];
  }
}

// Route: Get GitHub Projects
app.get('/api/projects', async (req, res) => {
  const now = Date.now();
  const username = process.env.GITHUB_USERNAME || 'Aryan689t';
  const token = process.env.GITHUB_TOKEN;

  if (projectsCache.data && (now - projectsCache.timestamp < CACHE_DURATION)) {
    return res.json(projectsCache.data);
  }

  try {
    const allowedRepos = await getAllowedRepos();
    const headers = {};
    if (token) {
      headers['Authorization'] = `token ${token}`;
    }

    // Fetch from GitHub REST API
    const response = await axios.get(`https://api.github.com/users/${username}/repos?per_page=100`, { headers });
    const allRepos = response.data;

    // Filter allowed repos
    let filteredRepos = allRepos.filter(repo => 
      allowedRepos.some(allowed => allowed.toLowerCase() === repo.name.toLowerCase())
    );

    // Cache the result
    projectsCache = {
      data: filteredRepos,
      timestamp: now
    };

    res.json(filteredRepos);
  } catch (error) {
    console.error('GitHub API error:', error.message);
    // If GitHub API fails but we have cached data, return cache
    if (projectsCache.data) {
      return res.json(projectsCache.data);
    }
    
    // Default fallback mock data so frontend doesn't crash
    const fallbackData = [
      {
        id: 'mock-1',
        name: 'Attendence-Simulator',
        description: 'A dynamic attendance management web app that calculates subject-wise and overall attendance in real time.',
        language: 'JavaScript',
        html_url: `https://github.com/${username}/Attendence-Simulator`,
        homepage: null,
        stargazers_count: 0,
        forks_count: 0
      },
      {
        id: 'mock-2',
        name: 'TrackYour',
        description: 'Personal habit and goal tracker built for daily progress reporting.',
        language: 'JavaScript',
        html_url: `https://github.com/${username}/TrackYour`,
        homepage: null,
        stargazers_count: 0,
        forks_count: 0
      }
    ];
    res.json(fallbackData);
  }
});

// Route: Get LeetCode Stats
app.get('/api/leetcode', async (req, res) => {
  const now = Date.now();
  const username = process.env.LEETCODE_USERNAME || 'Ary230';

  if (leetcodeCache.data && (now - leetcodeCache.timestamp < CACHE_DURATION)) {
    return res.json(leetcodeCache.data);
  }

  try {
    // Query LeetCode directly rather than a third-party mirror that may be stale.
    const query = `query userProblemsSolved($username: String!) {
      matchedUser(username: $username) {
        profile { ranking }
        submitStatsGlobal { acSubmissionNum { difficulty count submissions } }
      }
    }`;
    const response = await axios.post('https://leetcode.com/graphql/', { query, variables: { username } }, {
      timeout: 10000,
      headers: { 'Content-Type': 'application/json', Referer: `https://leetcode.com/u/${username}/` }
    });
    const user = response.data?.data?.matchedUser;
    const stats = user?.submitStatsGlobal?.acSubmissionNum;
    if (!user || !stats) throw new Error('LeetCode profile or submission data was not found');

    const byDifficulty = Object.fromEntries(stats.map(item => [item.difficulty, item]));
    const all = byDifficulty.All ?? { count: 0, submissions: 0 };
    const data = {
      status: 'success', username,
      totalSolved: all.count,
      easySolved: byDifficulty.Easy?.count ?? 0,
      mediumSolved: byDifficulty.Medium?.count ?? 0,
      hardSolved: byDifficulty.Hard?.count ?? 0,
      acceptanceRate: all.submissions ? Math.round((all.count / all.submissions) * 1000) / 10 : 0,
      ranking: user.profile?.ranking ?? 0,
      syncedAt: new Date().toISOString()
    };
    leetcodeCache = { data, timestamp: now };
    return res.json(data);
  } catch (error) {
    console.error('LeetCode API error:', error.message);
    // Both APIs failed and no cache available — return a clear error so frontend shows nothing
    return res.status(503).json({ error: 'LeetCode stats unavailable', status: 'error' });
  }
});

// Route: Contact submission
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!email || !message) {
      return res.status(400).json({ error: 'Email and message are required' });
    }

    const newMessage = {
      id: Date.now(),
      name: name || 'Anonymous',
      email,
      message,
      timestamp: new Date().toISOString()
    };

    const messagesPath = path.join(__dirname, 'messages.json');
    let messages = [];
    
    try {
      const existingData = await fs.readFile(messagesPath, 'utf8');
      messages = JSON.parse(existingData);
    } catch (err) {
      // file doesn't exist yet, start with empty array
    }

    messages.push(newMessage);
    await fs.writeFile(messagesPath, JSON.stringify(messages, null, 2));

    console.log(`New contact message received from ${email}`);
    res.status(200).json({ success: true, message: 'Message logged successfully!' });
  } catch (error) {
    console.error('Error handling contact form:', error);
    res.status(500).json({ error: 'Server error saving message' });
  }
});

// Start a server for local development. Vercel imports the Express app directly,
// so it must not create a second listener in that environment.
if (process.env.VERCEL !== '1') {
  app.listen(PORT, () => {
    console.log(`Portfolio API listening on http://localhost:${PORT}`);
  });
}


export default app;
