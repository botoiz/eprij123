# ePrijava.hr - Project Outline

## File Structure
```
/mnt/okcomputer/output/
├── index.html              # Main landing page
├── pricing.html            # Pricing and token packages
├── features.html           # Detailed features showcase
├── main.js                 # Core JavaScript functionality
├── resources/              # Images and assets
│   ├── hero-coastal.png    # Hero section background
│   ├── security-abstract.png # Security section visual
│   ├── owner-tablet.png    # Property owner image
│   └── [additional images] # Downloaded and generated images
├── interaction.md          # Interaction design document
├── design.md              # Visual design system
└── outline.md             # This project outline
```

## Page Breakdown

### index.html - Main Landing Page
**Purpose**: Convert visitors into trial users
**Sections**:
1. **Navigation Bar**: Logo, main menu, CTA button
2. **Hero Section**: Value proposition, hero image, primary CTA
3. **Problem Statement**: Current challenges for property owners
4. **Solution Overview**: Key benefits and features preview
5. **Interactive ROI Calculator**: Dynamic cost savings calculator
6. **Security & Compliance**: GDPR, encryption, data protection
7. **Social Proof**: Testimonials and user statistics
8. **Pricing Preview**: Token packages with savings highlights
9. **Footer**: Links, legal, contact information

### pricing.html - Pricing & Packages
**Purpose**: Detailed pricing information and package comparison
**Sections**:
1. **Navigation Bar**: Consistent with main page
2. **Pricing Header**: Clear value proposition for pricing page
3. **Token Calculator**: Interactive tool to determine needs
4. **Package Comparison**: Detailed feature comparison table
5. **Payment Integration**: Stripe checkout simulation
6. **FAQ Section**: Common pricing questions
7. **Footer**: Consistent footer

### features.html - Feature Deep Dive
**Purpose**: Detailed feature explanation and demos
**Sections**:
1. **Navigation Bar**: Consistent with main page
2. **Features Overview**: Grid of all major features
3. **Demo Check-In Flow**: Interactive step-by-step demo
4. **Dashboard Preview**: Live dashboard simulation
5. **Integration Details**: eVisitor API explanation
6. **Security Features**: Detailed security and compliance info
7. **Footer**: Consistent footer

## Interactive Components

### 1. Token Calculator (index.html & pricing.html)
- **Technology**: Vanilla JavaScript with Anime.js animations
- **Functionality**: 
  - Slider for property count (1-50+)
  - Slider for average guests per month (10-1000+)
  - Real-time token calculation
  - Package recommendation
  - Price comparison with savings highlight

### 2. ROI Calculator (index.html)
- **Technology**: ECharts.js for visualization
- **Functionality**:
  - Input current operational costs
  - Calculate time savings per guest
  - Show monthly and annual savings
  - Visual chart showing ROI timeline

### 3. Demo Check-In Flow (features.html)
- **Technology**: Multi-step form with progress indicator
- **Functionality**:
  - Step 1: Document type selection
  - Step 2: Upload simulation with OCR preview
  - Step 3: Data verification and editing
  - Step 4: Submission confirmation
  - Toggle between guest and owner views

### 4. Dashboard Preview (features.html)
- **Technology**: Mock dashboard with sample data
- **Functionality**:
  - Interactive tabs (Upcoming, Current, Analytics)
  - Sample guest data with status indicators
  - Filter and search functionality
  - Action buttons with hover states

## Technical Implementation

### Core Libraries Used
1. **Anime.js**: Micro-interactions and smooth animations
2. **ECharts.js**: Data visualization and charts
3. **Splitting.js**: Advanced text effects for headlines
4. **Typed.js**: Typewriter effects for hero text
5. **Splide.js**: Image carousels and sliders
6. **p5.js**: Background effects and creative elements

### JavaScript Architecture
- **main.js**: Core functionality and initialization
- **Modular approach**: Separate functions for each interactive component
- **Event delegation**: Efficient event handling
- **Progressive enhancement**: Works without JavaScript

### CSS Framework
- **Tailwind CSS**: Utility-first styling
- **Custom CSS**: For complex animations and effects
- **Responsive design**: Mobile-first approach
- **CSS Grid & Flexbox**: Modern layout techniques

### Performance Optimization
- **Lazy loading**: Images load as needed
- **Minified assets**: Compressed CSS and JavaScript
- **Optimized images**: WebP format where supported
- **CDN delivery**: External libraries from CDN

## Content Strategy

### Messaging Hierarchy
1. **Primary Message**: Automate guest registration for Croatian properties
2. **Value Proposition**: Save time, ensure compliance, improve guest experience
3. **Differentiation**: Official eVisitor integration, GDPR compliance, OCR technology
4. **Social Proof**: Trusted by X properties across Croatia

### Call-to-Action Strategy
- **Primary CTA**: "Start Free Trial" / "Get Started"
- **Secondary CTA**: "View Demo" / "Learn More"
- **Micro CTAs**: "Calculate Savings" / "See Features"
- **Urgency**: Limited time offers and bonuses

## Success Metrics
- **Conversion Rate**: Visitors to trial signup
- **Engagement**: Time on page, interaction with calculators
- **Understanding**: Feature comprehension through demos
- **Trust**: Security and compliance section engagement