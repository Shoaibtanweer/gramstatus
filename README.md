# Instagram Bio & Status Generator

A mobile-friendly, SEO-optimized web application that allows users to generate creative and engaging Instagram bios and captions based on selected mood/feelings and preferred language, with optional AI-powered content generation.

## Features

- **Mood/Category Selection**: Choose from 15+ mood categories including Love, Attitude, Sad, Islamic, Funny, Friendship, Breakup, Motivation, Birthday, Life, Alone, Morning/Night, Thoughts, Success, and Emotional.
- **Language Selection**: Generate content in English, Hindi, Urdu, Arabic, Bengali, Tamil, Telugu, and Farsi.
- **AI-Powered Generation**: Optional AI integration using OpenAI's API for unique, personalized content.
- **User Actions**: Each generated content has options to:
  - Copy to clipboard
  - Share via Instagram or native share API
  - Download as a .txt file
- **Mobile-First Design**: Fully responsive UI optimized for mobile devices.
- **Contact Page**: Simple contact form with name, email, phone, and message fields.
- **SEO Optimized**: Includes meta tags, Open Graph tags, structured data, and sitemap for better search engine visibility.

## Project Structure
Instagram-Bio-Status-Generator/
│
├── index.html # Main website file
├── contact-us.html # Contact us page
├── privacy-policy.html # Privacy policy page
├── 404.html # 404 error page
│
├── assets/
│ ├── css/
│ │ └── style.css # All your custom styles
│ │
│ ├── js/
│ │ ├── main.js # Main logic (generate, copy, share, download)
│ │ ├── data.js # Status data for different moods and languages
│ │ └── ai.js # AI integration logic
│ │
│ ├── images/
│ │ ├── favicon.ico # Website favicon
│ │ ├── logo.png # Website logo
│ │ └── og-image.jpg # Social sharing image
│ │
│ └── fonts/ # Custom fonts if needed
│
├── README.md # Project overview, dev guide
├── robots.txt # SEO crawling rules
└── sitemap.xml # Sitemap for search engines
