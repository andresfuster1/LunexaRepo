const express = require('express');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const OpenAI = require('openai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize OpenAI
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

// Security middleware
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            scriptSrc: ["'self'", "'unsafe-inline'"],
            imgSrc: ["'self'", "data:", "https:"],
            fontSrc: ["'self'", "https:", "data:"]
        }
    }
}));

// Enable CORS
app.use(cors());

// Enable compression
app.use(compression());

// Parse JSON bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// API Routes for future expansion
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Lunexa API is running',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// API endpoint for AI-powered course creation
app.post('/api/courses/create', async (req, res) => {
    try {
        const { prompt } = req.body;
        
        if (!prompt) {
            return res.status(400).json({
                success: false,
                error: 'Prompt is required'
            });
        }

        if (!process.env.OPENAI_API_KEY) {
            return res.status(500).json({
                success: false,
                error: 'OpenAI API key not configured. Please set OPENAI_API_KEY in your .env file.'
            });
        }

        // Generate course content using OpenAI
        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: "You are an expert educational content creator. Create a comprehensive, structured course based on the user's learning request. Format your response as a detailed course outline with modules, lessons, and learning objectives. Make it practical and engaging."
                },
                {
                    role: "user",
                    content: `Create a personalized course for: ${prompt}`
                }
            ],
            max_tokens: 1500,
            temperature: 0.7
        });

        const courseContent = completion.choices[0].message.content;
        
        res.json({
            success: true,
            message: 'Course created successfully',
            courseId: `course_${Date.now()}`,
            prompt: prompt,
            content: courseContent,
            timestamp: new Date().toISOString()
        });
        
    } catch (error) {
        console.error('Error creating course:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to generate course content',
            details: error.message
        });
    }
});

// API endpoint for AI-powered chat
app.post('/api/chat', async (req, res) => {
    try {
        const { message, context } = req.body;
        
        if (!message) {
            return res.status(400).json({
                success: false,
                error: 'Message is required'
            });
        }

        if (!process.env.OPENAI_API_KEY) {
            return res.status(500).json({
                success: false,
                error: 'OpenAI API key not configured'
            });
        }

        // Generate AI response using OpenAI
        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: "You are a helpful AI learning assistant for Lunexa, an e-learning platform. Help users with their learning questions, provide guidance on course creation, and offer educational support. Be encouraging, knowledgeable, and concise."
                },
                {
                    role: "user",
                    content: message
                }
            ],
            max_tokens: 500,
            temperature: 0.7
        });

        const aiResponse = completion.choices[0].message.content;
        
        res.json({
            success: true,
            response: aiResponse,
            timestamp: new Date().toISOString(),
            context: context || 'general'
        });
        
    } catch (error) {
        console.error('Error in chat:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to generate AI response',
            details: error.message
        });
    }
});

// Serve the main application
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'index.html'));
});

// Handle 404 errors
app.use((req, res) => {
    res.status(404).json({
        error: 'Not Found',
        message: 'The requested resource was not found on this server.',
        path: req.path
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err.stack);
    res.status(500).json({
        error: 'Internal Server Error',
        message: 'Something went wrong on our end. Please try again later.'
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`
🚀 Lunexa Server is running!
📍 Local: http://localhost:${PORT}
🌐 Environment: ${process.env.NODE_ENV || 'development'}
⏰ Started at: ${new Date().toLocaleString()}
    `);
    
    if (process.env.NODE_ENV !== 'production') {
        console.log(`
📋 Available endpoints:
   GET  /                    - Main application
   GET  /api/health          - Health check
   POST /api/courses/create  - Create course
   POST /api/chat           - Chat with AI
        `);
    }
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('👋 SIGTERM received. Shutting down gracefully...');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('👋 SIGINT received. Shutting down gracefully...');
    process.exit(0);
});

module.exports = app;
