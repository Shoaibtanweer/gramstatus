document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const moodSelect = document.getElementById('mood-select');
    const languageSelect = document.getElementById('language-select');
    const aiToggle = document.getElementById('ai-toggle');
    const generateBtn = document.getElementById('generate-btn');
    const generateMoreBtn = document.getElementById('generate-more-btn');
    const loading = document.getElementById('loading');
    const results = document.getElementById('results');
    const statusCards = document.getElementById('status-cards');

    // Event Listeners
    generateBtn.addEventListener('click', generateContent);
    generateMoreBtn.addEventListener('click', generateContent);

    // Footer mood links
    const footerMoodLinks = document.querySelectorAll('.footer-column a[data-mood]');
    footerMoodLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const mood = this.getAttribute('data-mood');
            moodSelect.value = mood;
            generateContent();
            document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            faqItem.classList.toggle('active');
        });
    });

    // Contact Form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }

    // Generate Content Function
    async function generateContent() {
        const selectedMood = moodSelect.value;
        const selectedLanguage = languageSelect.value;
        const useAI = aiToggle.checked;

        // Show loading spinner
        loading.style.display = 'flex';
        results.style.display = 'none';

        // Simulate loading time (for better UX)
        setTimeout(async () => {
            let contentItems = [];

            if (useAI) {
                // Try to generate AI content
                const aiContent = await generateAIContent(selectedMood, selectedLanguage);
                
                if (aiContent) {
                    // Parse AI content (assuming it returns a numbered list)
                    const items = aiContent.split(/\d+\.\s+/).filter(item => item.trim() !== '');
                    contentItems = items.slice(0, 5); // Limit to 5 items
                } else {
                    // Fallback to static data if AI fails
                    contentItems = getContent(selectedMood, selectedLanguage);
                    showNotification('AI generation failed. Using fallback content.', 'error');
                }
            } else {
                // Use static data
                contentItems = getContent(selectedMood, selectedLanguage);
            }
            
            // Clear previous results
            statusCards.innerHTML = '';
            
            // Create content cards
            contentItems.forEach(content => {
                const card = createContentCard(content);
                statusCards.appendChild(card);
            });
            
            // Hide loading and show results
            loading.style.display = 'none';
            results.style.display = 'block';
            
            // Scroll to results
            results.scrollIntoView({ behavior: 'smooth' });
        }, 800);
    }

    // Get Content Function
    function getContent(mood, language) {
        // Check if mood and language exist in data
        if (statusData[mood] && statusData[mood][language]) {
            const allContent = statusData[mood][language];
            
            // Shuffle the array and return 5-10 random items
            const shuffled = [...allContent].sort(() => 0.5 - Math.random());
            return shuffled.slice(0, Math.floor(Math.random() * 6) + 5); // 5-10 items
        }
        
        // Fallback to English if selected language not available
        if (statusData[mood] && statusData[mood]['english']) {
            const allContent = statusData[mood]['english'];
            
            // Shuffle the array and return 5-10 random items
            const shuffled = [...allContent].sort(() => 0.5 - Math.random());
            return shuffled.slice(0, Math.floor(Math.random() * 6) + 5); // 5-10 items
        }
        
        // Ultimate fallback - return some default content
        return [
            "Life is what happens when you're busy making other plans.",
            "The only way to do great work is to love what you do.",
            "Your time is limited, don't waste it living someone else's life.",
            "The journey of a thousand miles begins with one step.",
            "Life is really simple, but we insist on making it complicated."
        ];
    }

    // Create Content Card Function
    function createContentCard(contentText) {
        const card = document.createElement('div');
        card.className = 'status-card';
        
        const contentTextElement = document.createElement('div');
        contentTextElement.className = 'status-text';
        contentTextElement.textContent = contentText;
        
        const contentActions = document.createElement('div');
        contentActions.className = 'status-actions';
        
        // Copy button
        const copyBtn = document.createElement('button');
        copyBtn.innerHTML = '<i class="fas fa-copy"></i>';
        copyBtn.title = 'Copy to Clipboard';
        copyBtn.addEventListener('click', () => copyToClipboard(contentText));
        
        // Share button
        const shareBtn = document.createElement('button');
        shareBtn.innerHTML = '<i class="fas fa-share-alt"></i>';
        shareBtn.title = 'Share';
        shareBtn.addEventListener('click', () => shareContent(contentText));
        
        // Download button
        const downloadBtn = document.createElement('button');
        downloadBtn.innerHTML = '<i class="fas fa-download"></i>';
        downloadBtn.title = 'Download as Text';
        downloadBtn.addEventListener('click', () => downloadContent(contentText));
        
        // Append buttons to actions
        contentActions.appendChild(copyBtn);
        contentActions.appendChild(shareBtn);
        contentActions.appendChild(downloadBtn);
        
        // Append elements to card
        card.appendChild(contentTextElement);
        card.appendChild(contentActions);
        
        return card;
    }

    // Copy to Clipboard Function
    function copyToClipboard(text) {
        // Create a temporary textarea element
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        
        // Select and copy the text
        textarea.select();
        document.execCommand('copy');
        
        // Remove the temporary element
        document.body.removeChild(textarea);
        
        // Show notification
        showNotification('Content copied to clipboard!');
    }

    // Share Content Function
    function shareContent(text) {
        // Check if Web Share API is available
        if (navigator.share) {
            navigator.share({
                title: 'Instagram Bio/Caption',
                text: text
            })
            .catch(err => console.log('Error sharing:', err));
        } else {
            // Fallback: Create Instagram share link
            const encodedText = encodeURIComponent(text);
            const instagramUrl = `https://www.instagram.com/`;
            
            // Open in new window
            window.open(instagramUrl, '_blank');
            
            // Show notification
            showNotification('Instagram opened. Paste your content there!');
        }
    }

    // Download Content Function
    function downloadContent(text) {
        // Create a Blob with the content text
        const blob = new Blob([text], { type: 'text/plain' });
        
        // Create a download link
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'instagram-content.txt';
        
        // Trigger download
        document.body.appendChild(a);
        a.click();
        
        // Clean up
        setTimeout(() => {
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }, 0);
        
        // Show notification
        showNotification('Content downloaded!');
    }

    // Show Notification Function
    function showNotification(message, type = 'success') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        // Style the notification
        notification.style.position = 'fixed';
        notification.style.bottom = '20px';
        notification.style.left = '50%';
        notification.style.transform = 'translateX(-50%)';
        notification.style.backgroundColor = type === 'success' ? 'var(--dark-color)' : '#dc3545';
        notification.style.color = 'white';
        notification.style.padding = '12px 24px';
        notification.style.borderRadius = '50px';
        notification.style.boxShadow = 'var(--shadow)';
        notification.style.zIndex = '1000';
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s ease';
        
        // Add to document
        document.body.appendChild(notification);
        
        // Fade in
        setTimeout(() => {
            notification.style.opacity = '1';
        }, 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    // Handle Contact Form
    function handleContactForm(e) {
        e.preventDefault();
        
        const formMessage = document.getElementById('form-message');
        const formData = new FormData(e.target);
        
        // Get form values
        const name = formData.get('name');
        const email = formData.get('email');
        const phone = formData.get('phone');
        const message = formData.get('message');
        
        // Simple validation
        if (!name || !email || !message) {
            formMessage.textContent = 'Please fill in all required fields.';
            formMessage.className = 'form-message error';
            formMessage.style.display = 'block';
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            formMessage.textContent = 'Please enter a valid email address.';
            formMessage.className = 'form-message error';
            formMessage.style.display = 'block';
            return;
        }
        
        // In a real application, you would send the form data to a server here
        // For this demo, we'll just show a success message
        
        // Show success message
        formMessage.textContent = 'Thank you for your message! We will get back to you soon.';
        formMessage.className = 'form-message success';
        formMessage.style.display = 'block';
        
        // Reset form
        e.target.reset();
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
});