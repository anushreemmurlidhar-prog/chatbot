$(document).ready(function() {
    // DOM elements
    const $messageInput = $('#message-input');
    const $sendBtn = $('.send-btn');
    const $messagesContainer = $('.messages-container');
    const $typingIndicator = $('.typing-indicator');
    const $welcomeScreen = $('.welcome-screen');
    const $sidebar = $('.sidebar');
    const $hamburgerMenu = $('.hamburger-menu');
    const $overlay = $('<div class="overlay"></div>').appendTo('body');

    // Mock AI responses
    const aiResponses = [
        "That's an interesting question! Let me think about it.",
        "I understand what you're asking. Here's my perspective:",
        "Great point! I'd like to add some thoughts on that.",
        "Thanks for sharing that. Here's what I think:",
        "That's a complex topic. Let me break it down for you.",
        "I appreciate you bringing that up. Here's my take:",
        "That's a good observation. Let me elaborate on it.",
        "Interesting! I'd like to share some insights about that."
    ];

    // Function to add message
    function addMessage(text, sender) {
        const now = new Date();
        const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        const messageHtml = `
            <div class="message ${sender}">
                <div class="message-bubble">
                    <div class="message-header">
                        <div class="avatar">${sender === 'user' ? 'U' : 'AI'}</div>
                        <span class="message-sender">${sender === 'user' ? 'You' : 'AI Assistant'}</span>
                        <span class="message-time">${timeString}</span>
                    </div>
                    <div class="message-content">${text}</div>
                </div>
            </div>
        `;

        $messagesContainer.append(messageHtml);
        scrollToBottom();
    }

    // Function to scroll to bottom
    function scrollToBottom() {
        $messagesContainer.scrollTop($messagesContainer[0].scrollHeight);
    }

    // Function to show typing indicator
    function showTyping() {
        $typingIndicator.show();
        scrollToBottom();
    }

    // Function to hide typing indicator
    function hideTyping() {
        $typingIndicator.hide();
    }

    // Function to send message
    function sendMessage(text) {
        if (!text.trim()) return;

        // Add user message
        addMessage(text, 'user');

        // Clear input
        $messageInput.val('');
        autoResizeTextarea();

        // Hide welcome screen if visible
        if ($welcomeScreen.is(':visible')) {
            $welcomeScreen.hide();
            $messagesContainer.show();
        }

        // Show typing indicator
        showTyping();

        // Simulate AI response delay
        setTimeout(() => {
            hideTyping();
            const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];
            addMessage(randomResponse, 'ai');
        }, Math.random() * 1000 + 1000); // 1-2 seconds delay
    }

    // Auto-resize textarea
    function autoResizeTextarea() {
        $messageInput.css('height', 'auto');
        $messageInput.css('height', $messageInput[0].scrollHeight + 'px');
    }

    // Input event handlers
    $messageInput.on('input', function() {
        const value = $(this).val().trim();
        $sendBtn.prop('disabled', !value);
        autoResizeTextarea();
    });

    $messageInput.on('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            const value = $(this).val().trim();
            if (value) {
                sendMessage(value);
            }
        }
    });

    $sendBtn.on('click', function() {
        const value = $messageInput.val().trim();
        if (value) {
            sendMessage(value);
        }
    });

    // Suggestion cards click handler
    $('.suggestion-card').on('click', function() {
        const prompt = $(this).data('prompt');
        sendMessage(prompt);
    });

    // Hamburger menu toggle
    $hamburgerMenu.on('click', function() {
        $sidebar.toggleClass('open');
        $overlay.toggleClass('show');
    });

    $overlay.on('click', function() {
        $sidebar.removeClass('open');
        $overlay.removeClass('show');
    });

    // New chat button
    $('.new-chat-btn').on('click', function() {
        // Clear messages
        $messagesContainer.empty();
        // Show welcome screen
        $welcomeScreen.show();
        $messagesContainer.hide();
        // Clear input
        $messageInput.val('');
        autoResizeTextarea();
        $sendBtn.prop('disabled', true);
    });

    // Initial setup
    autoResizeTextarea();
});