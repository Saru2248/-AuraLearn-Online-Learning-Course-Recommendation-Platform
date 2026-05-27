const https = require('https');

// @desc    Search YouTube for lesson videos
// @route   GET /api/videos/search?q=QUERY
// @access  Private
const searchLessonVideo = async (req, res) => {
  try {
    const query = req.query.q;
    if (!query) {
      return res.status(400).json({ success: false, message: 'Search query is required' });
    }

    const apiKey = process.env.YOUTUBE_API_KEY;
    if (!apiKey || apiKey === 'YOUR_YOUTUBE_API_KEY_HERE') {
      // Return fallback mock data if no key is configured yet
      return res.json({
        success: true,
        data: getFallbackVideos(query)
      });
    }

    const encodedQuery = encodeURIComponent(query + ' tutorial');
    const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodedQuery}&type=video&maxResults=3&videoEmbeddable=true&key=${apiKey}`;

    https.get(url, (ytRes) => {
      let rawData = '';
      ytRes.on('data', (chunk) => { rawData += chunk; });
      ytRes.on('end', () => {
        try {
          const parsed = JSON.parse(rawData);

          if (parsed.error) {
            console.error('YouTube API error:', parsed.error.message);
            // Fallback gracefully on API key error
            return res.json({ success: true, data: getFallbackVideos(query) });
          }

          const videos = (parsed.items || []).map(item => ({
            videoId: item.id.videoId,
            title: item.snippet.title,
            channelTitle: item.snippet.channelTitle,
            thumbnail: item.snippet.thumbnails.medium.url,
            description: item.snippet.description.substring(0, 150) + '...'
          }));

          res.json({ success: true, data: videos });
        } catch (e) {
          res.json({ success: true, data: getFallbackVideos(query) });
        }
      });
    }).on('error', (err) => {
      console.error('HTTPS request error:', err.message);
      res.json({ success: true, data: getFallbackVideos(query) });
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Video search failed' });
  }
};

// Curated fallback videos by topic keyword when no API key is set
const getFallbackVideos = (query) => {
  const q = query.toLowerCase();
  const fallbacks = {
    react: [
      { videoId: 'SqcY0GlETPk', title: 'React in 100 Seconds', channelTitle: 'Fireship', thumbnail: 'https://img.youtube.com/vi/SqcY0GlETPk/mqdefault.jpg' },
      { videoId: 'w7ejDZ8SWv8', title: 'React JS - Full Course for Beginners', channelTitle: 'freeCodeCamp', thumbnail: 'https://img.youtube.com/vi/w7ejDZ8SWv8/mqdefault.jpg' }
    ],
    javascript: [
      { videoId: 'hdI2bqOjy3c', title: 'JavaScript Crash Course for Beginners', channelTitle: 'Traversy Media', thumbnail: 'https://img.youtube.com/vi/hdI2bqOjy3c/mqdefault.jpg' },
      { videoId: 'PkZNo7MFNFg', title: 'Learn JavaScript - Full Course', channelTitle: 'freeCodeCamp', thumbnail: 'https://img.youtube.com/vi/PkZNo7MFNFg/mqdefault.jpg' }
    ],
    node: [
      { videoId: 'TlB_eWDSMt4', title: 'Node.js Tutorial for Beginners', channelTitle: 'Programming with Mosh', thumbnail: 'https://img.youtube.com/vi/TlB_eWDSMt4/mqdefault.jpg' }
    ],
    python: [
      { videoId: 'rfscVS0vtbw', title: 'Learn Python - Full Course for Beginners', channelTitle: 'freeCodeCamp', thumbnail: 'https://img.youtube.com/vi/rfscVS0vtbw/mqdefault.jpg' }
    ],
    machine: [
      { videoId: 'GwIo3gDZCVQ', title: 'Machine Learning for Beginners', channelTitle: 'Google Developers', thumbnail: 'https://img.youtube.com/vi/GwIo3gDZCVQ/mqdefault.jpg' }
    ],
    sql: [
      { videoId: 'HXV3zeQKqGY', title: 'SQL Tutorial - Full Database Course', channelTitle: 'freeCodeCamp', thumbnail: 'https://img.youtube.com/vi/HXV3zeQKqGY/mqdefault.jpg' }
    ],
    aws: [
      { videoId: 'SOTamWNgDKc', title: 'AWS Full Course 2024', channelTitle: 'Simplilearn', thumbnail: 'https://img.youtube.com/vi/SOTamWNgDKc/mqdefault.jpg' }
    ],
    security: [
      { videoId: 'hXSFdwIOfnE', title: 'Ethical Hacking Full Course', channelTitle: 'freeCodeCamp', thumbnail: 'https://img.youtube.com/vi/hXSFdwIOfnE/mqdefault.jpg' }
    ]
  };

  // Match by keyword
  for (const [key, videos] of Object.entries(fallbacks)) {
    if (q.includes(key)) return videos;
  }

  // Generic fallback
  return [
    { videoId: 'Ke90Tje7VS0', title: 'React & TypeScript - Course for Beginners', channelTitle: 'freeCodeCamp', thumbnail: 'https://img.youtube.com/vi/Ke90Tje7VS0/mqdefault.jpg' }
  ];
};

module.exports = { searchLessonVideo };
