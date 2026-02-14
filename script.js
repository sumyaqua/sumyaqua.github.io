// Love quotes in Mongolian
const loveQuotes = [
    "Хайр гэдэг бол насан туршийн аялал жаахан хоёр хүний хамт",
    "Чин сэтгэлээс хайрлах нь хамгийн агуу үнэ цэнэ юм",
    "Хайр бол амьдралын хамгийн үзэсгэлэнт цэцэг",
    "Хайрт хүнтэйгээ байгаа нь хамгийн их аз жаргал",
    "Хайр бол цаг үеэ үл харгалзах үзэгдэл",
    "Чин сэтгэлийн хайр үргэлж л ялгаатай байдаг",
    "Хайр бол хүчирхэг, гэвч аюулгүй байрлал",
    "Хайр бол оюун ухаан, гэвч зөв хэрэглэвэл",
    "Хайр бол тэнгэрийн бэлэг, хүлээн авч чадвал",
    "Хайр бол амьдрал, амьдрал бол хайр"
];

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    createFloatingHearts();
    startCountdown();
    initializeQuoteRotation();
    initializeProposalButtons();
    initializeMessageSender();
    initializeShareButtons();
});

// Initialize proposal buttons
function initializeProposalButtons() {
    const yesBtn = document.querySelector('.yes-btn');
    const noBtn = document.querySelector('.no-btn');
    const customMessage = document.querySelector('.custom-message');
    const responseMessage = document.getElementById('responseMessage');
    const shareSection = document.querySelector('.share-section');
    
    yesBtn.addEventListener('click', function() {
        showResponse('yes');
        customMessage.style.display = 'block';
        shareSection.style.display = 'block';
        createHeartExplosion(this);
        showNotification('Та татгалзахгүй байна! ❤️', 'success');
        updateShareText();
        
        // Show romantic modal after a short delay
        setTimeout(() => {
            showRomanticModal();
        }, 1000);
    });
    
    noBtn.addEventListener('click', function() {
        showResponse('no');
        moveNoButton(this);
        showNotification('Үгүй гэсэн сонголт байхгүй ээ! 😊', 'warning');
    });
}

// Update share text
function updateShareText() {
    const shareText = document.getElementById('shareText');
    const currentUrl = window.location.href;
    const loveMessage = document.getElementById('loveMessage').value;
    
    const baseMessage = `💕 Чин сэтгэлээс Valentine's Day-д уулзъя! 💕\n\nЭнэ тусгай вэбсайтад миний хайрыг хүлээн авч үзнэ үү:\n${currentUrl}\n\nТаны хайрт ❤️`;
    
    const fullMessage = loveMessage ? 
        `${baseMessage}\n\nНэмэлт мессеж:\n${loveMessage}` : 
        baseMessage;
    
    shareText.value = fullMessage;
}

// Initialize share buttons
function initializeShareButtons() {
    const shareButtons = document.querySelectorAll('.share-btn');
    const shareText = document.getElementById('shareText');
    
    shareButtons.forEach(button => {
        button.addEventListener('click', function() {
            const platform = this.dataset.platform;
            const message = shareText.value;
            const currentUrl = window.location.href;
            
            switch(platform) {
                case 'whatsapp':
                    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
                    break;
                case 'messenger':
                    window.open(`https://www.facebook.com/dialog/send?link=${encodeURIComponent(currentUrl)}&app_id=YOUR_APP_ID&redirect_uri=${encodeURIComponent(currentUrl)}`, '_blank');
                    break;
                case 'telegram':
                    window.open(`https://t.me/share/url?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(message)}`, '_blank');
                    break;
                case 'copy':
                    navigator.clipboard.writeText(message).then(() => {
                        showNotification('Линк амжилттай хуулбарлагдлаа! 📋', 'success');
                        createHeartExplosion(this);
                    });
                    break;
            }
        });
    });
    
    // Update share text when love message changes
    document.getElementById('loveMessage').addEventListener('input', updateShareText);
}

// Show romantic modal
function showRomanticModal() {
    const modal = document.getElementById('romanticModal');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Create additional floating hearts
    createModalHearts();
}

// Close romantic modal
function closeRomanticModal() {
    const modal = document.getElementById('romanticModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Share from modal
function shareFromModal() {
    const currentUrl = window.location.href;
    const message = `💕 Татгалзахгүй байна! Миний Valentine болохоор зөвшөөрлөө! 🎉\n\nЭнэ тусгай вэбсайтад миний хайрыг хүлээн авч үзнэ үү:\n${currentUrl}\n\nТаны хайрт ❤️`;
    
    // Try to share using Web Share API if available
    if (navigator.share) {
        navigator.share({
            title: 'Valentine\'s Day - Татгалзахгүй байна!',
            text: message,
            url: currentUrl
        }).catch(err => console.log('Error sharing:', err));
    } else {
        // Fallback to copying to clipboard
        navigator.clipboard.writeText(message).then(() => {
            showNotification('Линк амжилттай хуулбарлагдлаа! 📋', 'success');
        });
    }
}

// Create modal hearts
function createModalHearts() {
    const modalHearts = document.querySelector('.modal-hearts');
    if (!modalHearts) return;
    
    // Clear existing hearts
    modalHearts.innerHTML = '';
    
    // Add new floating hearts
    for (let i = 0; i < 10; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = ['❤️', '💕', '💖', '💗', '💝'][Math.floor(Math.random() * 5)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 2 + 's';
        heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
        modalHearts.appendChild(heart);
    }
}

// Show response message
function showResponse(response) {
    const responseMessage = document.getElementById('responseMessage');
    
    if (response === 'yes') {
        responseMessage.innerHTML = `
            <div class="response-success">
                🎉 Тиймээ! Би таны Valentine байхад баяртай! 🌹
                <br><small>Доор нэмэлт мессежээ үлдээж болно</small>
            </div>
        `;
    } else {
        const funnyMessages = [
            "Үгүй гэдэг үг байхгүй шүү дээ! 😊",
            "Дахин оролдоорой! ❤️",
            "Би татгалзахгүй байна гэж бодож байна! 💕",
            "Энэ товч ажиллахгүй байх шүү! 😉"
        ];
        const randomMessage = funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
        
        responseMessage.innerHTML = `
            <div class="response-funny">
                ${randomMessage}
                <br><small>Тиймээ товч дээр дарна уу!</small>
            </div>
        `;
    }
}

// Move no button away from cursor
function moveNoButton(button) {
    const maxX = window.innerWidth - button.offsetWidth - 20;
    const maxY = window.innerHeight - button.offsetHeight - 20;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    button.style.position = 'fixed';
    button.style.left = randomX + 'px';
    button.style.top = randomY + 'px';
    button.style.zIndex = '1000';
    
    // Reset position after 3 seconds
    setTimeout(() => {
        button.style.position = 'relative';
        button.style.left = 'auto';
        button.style.top = 'auto';
        button.style.zIndex = 'auto';
    }, 3000);
}

// Create floating hearts animation
function createFloatingHearts() {
    const container = document.querySelector('.floating-hearts');
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💝'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 3 + 5) + 's';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        
        container.appendChild(heart);
        
        // Remove heart after animation
        setTimeout(() => {
            heart.remove();
        }, 8000);
    }, 2000);
}

// Countdown to Valentine's Day
function startCountdown() {
    function updateCountdown() {
        const now = new Date();
        const currentYear = now.getFullYear();
        let valentineDate = new Date(currentYear, 1, 14); // February 14
        
        // If Valentine's Day has passed this year, count to next year
        if (now > valentineDate) {
            valentineDate = new Date(currentYear + 1, 1, 14);
        }
        
        const difference = valentineDate - now;
        
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Initialize quote rotation
function initializeQuoteRotation() {
    const newQuoteBtn = document.getElementById('newQuote');
    const quoteElement = document.getElementById('quote');
    
    newQuoteBtn.addEventListener('click', function() {
        const randomQuote = loveQuotes[Math.floor(Math.random() * loveQuotes.length)];
        
        // Fade out effect
        quoteElement.style.opacity = '0';
        
        setTimeout(() => {
            quoteElement.textContent = `"${randomQuote}"`;
            quoteElement.style.opacity = '1';
        }, 300);
    });
    
    // Auto-rotate quotes every 10 seconds
    setInterval(() => {
        const randomQuote = loveQuotes[Math.floor(Math.random() * loveQuotes.length)];
        quoteElement.style.opacity = '0';
        
        setTimeout(() => {
            quoteElement.textContent = `"${randomQuote}"`;
            quoteElement.style.opacity = '1';
        }, 300);
    }, 10000);
}

// Initialize message sender
function initializeMessageSender() {
    const sendBtn = document.getElementById('sendMessage');
    const messageTextarea = document.getElementById('loveMessage');
    
    sendBtn.addEventListener('click', function() {
        const message = messageTextarea.value.trim();
        
        if (message === '') {
            showNotification('Мессежээ оруулна уу!', 'warning');
            return;
        }
        
        // Simulate sending message
        sendBtn.textContent = 'Илгээж байна...';
        sendBtn.disabled = true;
        
        setTimeout(() => {
            showNotification('Таны хайрын мессеж амжилттай илгээгдлээ! ❤️', 'success');
            messageTextarea.value = '';
            sendBtn.textContent = 'Мессеж илгээх';
            sendBtn.disabled = false;
            
            // Create heart explosion effect
            createHeartExplosion(sendBtn);
        }, 1500);
    });
}

// Show notification
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 10px;
        color: white;
        font-weight: 600;
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
        max-width: 300px;
    `;
    
    if (type === 'success') {
        notification.style.background = 'linear-gradient(45deg, #4CAF50, #45a049)';
    } else if (type === 'warning') {
        notification.style.background = 'linear-gradient(45deg, #ff9800, #f57c00)';
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Create heart explosion effect
function createHeartExplosion(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 10; i++) {
        const heart = document.createElement('div');
        heart.textContent = '❤️';
        heart.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            font-size: 20px;
            z-index: 1000;
            pointer-events: none;
            animation: explodeHeart 1s ease-out forwards;
            transform: translate(-50%, -50%);
        `;
        
        const angle = (Math.PI * 2 * i) / 10;
        const velocity = 100 + Math.random() * 100;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        heart.style.setProperty('--vx', vx + 'px');
        heart.style.setProperty('--vy', vy + 'px');
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 1000);
    }
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes explodeHeart {
        0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(calc(-50% + var(--vx)), calc(-50% + var(--vy))) scale(0);
            opacity: 0;
        }
    }
    
    .notification {
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    }
    
    #quote {
        transition: opacity 0.3s ease;
    }
`;
document.head.appendChild(style);

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add parallax effect on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero-section');
    if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add interactive hover effects for feature cards
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});
