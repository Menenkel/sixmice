# Adventure Stories - Interactive Reading App for Kids

An engaging web application that creates personalized, interactive stories for children aged 6-8 using AI technology.

## Features

### 🎯 **Age-Appropriate Content**
- Stories designed specifically for 6-8 year olds
- Simple vocabulary and engaging narratives
- Educational and entertaining content

### 🎨 **Visual Design**
- Colorful, kid-friendly interface
- Smooth animations and transitions
- Responsive design for all devices
- Comic-style fonts and playful elements

### 📚 **Interactive Storytelling**
- Choice-driven narratives every few sentences
- Stories adapt based on children's decisions
- Multiple story paths and outcomes
- Progress tracking and chapter counting

### 🚀 **Dynamic Content**
- 8 exciting topics: Dinosaurs, Space, Pirates, Magic, Animals, Underwater, Robots, Adventure
- 3 character types: Boy Hero, Girl Hero, Animal Friend
- AI-powered story generation via ChatGPT API
- Demo mode with pre-written stories

### 🎮 **Engagement Features**
- Story completion celebrations
- Reading progress counter
- Visual progress bars
- Encouraging feedback system

## Setup Instructions

### 1. **Basic Setup**
```bash
# Clone or download the files to your desired directory
# No installation required - runs directly in browser
```

### 2. **OpenAI API Key (Optional)**
For dynamic story generation:
1. Get an API key from [OpenAI](https://platform.openai.com/api-keys)
2. The app will prompt you to enter the key on first use
3. Key is stored locally in your browser (never shared)

### 3. **Run the App**
```bash
# Option 1: Open directly in browser
open index.html

# Option 2: Use a local server (recommended)
python -m http.server 8000
# Then visit: http://localhost:8000

# Option 3: Use Node.js server
npx serve .
```

## How to Use

### **For Parents:**
1. Open the app in a web browser
2. Optionally add your OpenAI API key for unlimited stories
3. Let your children choose their favorite topics and characters
4. Supervise and enjoy reading together!

### **For Kids:**
1. **Choose Your Adventure**: Pick from 8 exciting topics
2. **Select Your Hero**: Choose your character type
3. **Start Reading**: Click "Start My Adventure!"
4. **Make Choices**: Read the story and click your preferred choice
5. **Continue the Adventure**: Watch your story unfold based on your decisions
6. **Celebrate**: Complete stories and earn reading achievements!

## Technical Details

### **Technologies Used:**
- **HTML5**: Semantic structure
- **TailwindCSS**: Modern, responsive styling
- **Vanilla JavaScript**: Interactive functionality
- **Lucide Icons**: Beautiful, consistent icons
- **OpenAI API**: Dynamic story generation
- **Local Storage**: Progress and preferences

### **Browser Compatibility:**
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

### **File Structure:**
```
SixMice/
├── index.html          # Main application file
├── script.js           # JavaScript functionality
├── README.md           # This documentation
└── package.json        # Project configuration
```

## Customization Options

### **Adding New Topics:**
1. Edit the topic buttons in `index.html`
2. Add corresponding demo stories in `script.js`
3. Update the emoji and color schemes

### **Modifying Story Length:**
- Adjust `max_tokens` in the API call (script.js line 167)
- Modify progress increment (script.js line 285)

### **Changing Age Range:**
- Update the system prompt in `generateStorySegment()` method
- Adjust vocabulary complexity in demo stories

## Safety & Privacy

### **Child Safety:**
- All content is age-appropriate and educational
- No external links or advertisements
- Safe, controlled environment

### **Privacy Protection:**
- API keys stored locally only
- No data sent to external servers (except OpenAI for stories)
- No tracking or analytics
- No personal information collected

## Demo Mode

If no API key is provided, the app runs in demo mode with:
- Pre-written story segments for each topic
- Multiple story paths and choices
- Full functionality without external API calls
- Perfect for testing and offline use

## Troubleshooting

### **Stories Not Generating:**
1. Check your internet connection
2. Verify your OpenAI API key is correct
3. Ensure you have API credits available
4. Try demo mode as fallback

### **Visual Issues:**
1. Ensure JavaScript is enabled
2. Try refreshing the page
3. Check browser console for errors
4. Use a modern browser version

### **Performance:**
- App works best with stable internet
- Local server recommended over file:// protocol
- Clear browser cache if experiencing issues

## Future Enhancements

- **Voice narration** for non-readers
- **Story saving** and bookmarking
- **Parent dashboard** with reading analytics
- **Multiplayer stories** for siblings
- **Illustration generation** for visual stories
- **Reading comprehension** mini-games

## Support

For issues or questions:
1. Check this README for common solutions
2. Verify all files are in the same directory
3. Test in demo mode first
4. Check browser developer console for errors

---

**Made with ❤️ for young adventurers and their families!**
