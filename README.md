# Cybersecurity Portfolio - Barakah Bolaji Obileye

## Overview
This is a professional cybersecurity portfolio website designed specifically for Barakah Bolaji Obileye, showcasing her expertise in security operations, threat hunting, and digital forensics.

## Features

### 🛡️ Professional Sections
- **Hero Section**: Dynamic introduction with cybersecurity-focused messaging
- **About Section**: Professional summary and core competencies with skill progress bars
- **Skills Section**: Technical expertise in SIEM, SOAR, incident response, and more
- **Experience Section**: Detailed work history with quantifiable achievements
- **Education Section**: Academic background and achievements
- **Certifications Section**: Industry-recognized credentials and training
- **Projects Section**: Key cybersecurity and engineering projects
- **Contact Section**: Professional contact information and form

### 🎨 Design Features
- Modern, professional cybersecurity theme
- Responsive design for all devices
- Smooth animations and hover effects
- Professional color scheme with cybersecurity accents
- Interactive elements and progress indicators

### 📱 Responsive Design
- Mobile-first approach
- Optimized for all screen sizes
- Touch-friendly navigation
- Fast loading and performance

## Customization Guide

### Personal Information
Update the following sections with your information:

1. **Header**: Change "B.B. Obileye" to your preferred name
2. **Hero Section**: Update name and professional titles
3. **About Section**: Modify contact details and professional summary
4. **Experience**: Update work history, dates, and achievements
5. **Education**: Modify academic background
6. **Certifications**: Update your certifications and training
7. **Projects**: Add your own projects and achievements

### Images
- Replace `profile-img.jpg` with your professional photo
- Update `hero-img.jpg` with a cybersecurity-themed background
- Consider adding project screenshots or diagrams

### Colors and Theme
The portfolio uses CSS custom properties for easy color customization:

```css
:root {
  --accent-color: #0078ff;      /* Primary blue */
  --heading-color: #0a090f;     /* Dark text */
  --default-color: #4e4e4e;     /* Body text */
  --background-color: #ffffff;   /* Page background */
}
```

### Skills and Competencies
Update the skills section in the HTML to reflect your expertise:

```html
<div class="progress">
  <span class="skill"><span>Your Skill</span> <i class="val">95%</i></span>
  <div class="progress-bar-wrap">
    <div class="progress-bar" role="progressbar" aria-valuenow="95" aria-valuemin="0" aria-valuemax="100"></div>
  </div>
</div>
```

## Technical Details

### Built With
- HTML5
- CSS3 with custom properties
- Bootstrap 5.3.3
- JavaScript (AOS animations, Typed.js, etc.)
- Responsive design principles

### Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

### Performance Features
- Optimized images
- Minified CSS/JS
- Lazy loading support
- Smooth scrolling
- Progressive enhancement

## File Structure
```
devfolio-1.0.0/
├── index.html              # Main portfolio page
├── assets/
│   ├── css/
│   │   └── main.css        # Custom styles and cybersecurity theme
│   ├── img/                # Images and icons
│   ├── js/                 # JavaScript files (main + EmailJS handler)
│   └── vendor/             # Third-party libraries
└── forms/                  # Legacy PHP contact script (optional)
```

## Deployment

### Local Development
1. Clone or download the repository
2. Open `index.html` in your browser
3. Make changes and refresh to see updates

### Web Hosting
1. Upload all files to your web hosting provider
2. Update the EmailJS environment variables (see below)
3. Test all functionality on the live site

### GitHub Pages
1. Push to a GitHub repository
2. Enable GitHub Pages in repository settings
3. Your portfolio will be available at `username.github.io/repository-name`
4. EmailJS-powered contact form works because it runs entirely client-side

## Contact Form Setup (EmailJS)

The contact form now uses [EmailJS](https://www.emailjs.com/) so it works on GitHub Pages and other static hosts.

1. Create a free EmailJS account
2. Add an email service (e.g., Gmail, Outlook, custom SMTP)
3. Create an email template with variables: `name`, `email`, `subject`, `message`
4. Grab your `service_id`, `template_id`, and `public_key`
5. Update the form tag in `index.html`:
   ```html
   <form
     class="emailjs-form"
     data-service-id="YOUR_SERVICE_ID"
     data-template-id="YOUR_TEMPLATE_ID"
     data-public-key="YOUR_PUBLIC_KEY">
   ```
6. Deploy and test the form. EmailJS handles delivery; no backend needed.

> **Optional**: `forms/contact.php` remains in the project if you ever move to a PHP-enabled host.

## SEO Optimization

The portfolio includes:
- Meta descriptions and keywords
- Semantic HTML structure
- Alt text for images
- Proper heading hierarchy
- Mobile-friendly design

## Future Enhancements

Consider adding:
- Blog section for cybersecurity insights
- Portfolio gallery with case studies
- Interactive security tools or demos
- Integration with professional networks
- Analytics and tracking

## Support

For technical support or customization help:
- Review the HTML structure and CSS classes
- Check browser console for JavaScript errors
- Validate HTML and CSS using online validators
- Test on multiple devices and browsers

## License

This portfolio template is based on DevFolio Bootstrap Template and is licensed under the original template's terms.

---

**Barakah Bolaji Obileye**  
Cybersecurity Professional | Security Analyst | Threat Hunter  
*Protecting digital infrastructure through advanced security operations*




