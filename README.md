# Lunexa - AI-Powered E-Learning Platform

A modern, interactive e-learning platform that uses AI to create personalized courses through prompt-driven interfaces.

## Features

- 🤖 **AI-Powered Course Creation**: Generate personalized courses using natural language prompts
- 💬 **Interactive Chat Interface**: ChatGPT-inspired learning experience
- 📊 **Progress Tracking**: Visual progress bars and completion tracking
- 🏆 **Rigorous Certification**: 80% assessment requirement for certification
- 📱 **Responsive Design**: Works seamlessly across all devices
- 🎯 **Personalized Learning**: Adaptive content based on learning style

## Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Security**: Helmet.js, CORS
- **Performance**: Compression middleware
- **Development**: Nodemon for hot reloading

## Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm (v8 or higher)

### Installation

1. **Clone or download the project**
   ```bash
   cd CAP3321_Assignment_AndresFuster
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Or start the production server**
   ```bash
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start development server with hot reloading
- `npm run serve` - Alternative start command
- `npm test` - Run tests (placeholder)

## API Endpoints

### Health Check
```
GET /api/health
```
Returns server status and basic information.

### Chat with AI
```
POST /api/chat
Content-Type: application/json

{
  "message": "I want to learn React.js",
  "context": "course_creation"
}
```

### Create Course
```
POST /api/courses/create
Content-Type: application/json

{
  "prompt": "Create a web development course",
  "difficulty": "intermediate",
  "duration": "4 weeks"
}
```

## Project Structure

```
CAP3321_Assignment_AndresFuster/
├── public/
│   └── index.html          # Main frontend application
├── server.js               # Express server
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

## Features in Detail

### Chat Interface
- Real-time messaging with AI assistant
- Smooth scrolling and animations
- Error handling and loading states
- API integration for dynamic responses

### Course Management
- Interactive course cards
- Progress visualization
- Completion tracking
- Assessment readiness indicators

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interactions
- Cross-browser compatibility

## Development

### Adding New Features

1. **Backend API Routes**: Add new routes in `server.js`
2. **Frontend Functionality**: Modify `public/index.html`
3. **Styling**: Update CSS in the `<style>` section

### Environment Variables

Create a `.env` file for environment-specific settings:
```
PORT=3000
NODE_ENV=development
```

## Security Features

- **Helmet.js**: Security headers
- **CORS**: Cross-origin resource sharing
- **Input Validation**: XSS protection
- **Error Handling**: Graceful error responses

## Performance Optimizations

- **Compression**: Gzip compression for responses
- **Static File Serving**: Efficient static asset delivery
- **Caching Headers**: Browser caching optimization
- **Minified Assets**: Optimized CSS and JavaScript

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For support and questions:
- Create an issue in the repository
- Contact: andre.fuster@example.com

## Roadmap

- [ ] User authentication system
- [ ] Database integration
- [ ] Real AI integration (OpenAI API)
- [ ] Course content management
- [ ] Assessment system
- [ ] Certificate generation
- [ ] Payment processing
- [ ] Mobile app

---

**Lunexa** - Transforming education through AI-powered personalized learning.
