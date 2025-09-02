
        // Modal Functions
        function openModal(modalId) {
            document.getElementById(modalId).classList.add('active');
        }

        function closeModal(modalId) {
            document.getElementById(modalId).classList.remove('active');
        }

        // Close modal when clicking outside
        window.onclick = function(event) {
            if (event.target.classList.contains('modal')) {
                event.target.classList.remove('active');
            }
        }

        // Select Conversation
        function selectConversation(element, name) {
            // Remove active class from all conversations
            document.querySelectorAll('.conversation-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Add active class to clicked conversation
            element.classList.add('active');
            
            // Update chat header
            document.querySelector('.chat-user-details h4').textContent = name;
            
            // Clear chat messages
            document.getElementById('chatMessages').innerHTML = '';
            
            // Load conversation history (in a real app, this would load from server)
            loadConversationHistory(name);
        }

        // Load Conversation History (Mock)
        function loadConversationHistory(name) {
            const messagesContainer = document.getElementById('chatMessages');
            
            // Mock messages based on conversation
            const mockMessages = {
                'علی رضایی': [
                    { type: 'received', text: 'سلام، در مورد پروژه طراحی سایت فروشگاهی می‌خواستم اطلاعاتی بدم که طراحی به مرحله نهایی رسیده و برای تست آماده است.', time: '10:25' },
                    { type: 'sent', text: 'عالی! لطفا لینک تست رو برام ارسال کن تا بررسی کنم.', time: '10:28' },
                    { type: 'received', text: 'حتماً. لینک رو در پیام خصوصی براتون ارسال می‌کنم. همچنین فایل‌های طراحی رو هم آپلود کردم که می‌تونید دانلود کنید.', time: '10:30' },
                    { type: 'sent', text: 'ممنون از زحماتت. حتما بررسی می‌کنم و بازخورد رو بهت می‌دم.', time: '10:32' }
                ],
                'سارا اکبری': [
                    { type: 'received', text: 'فایل‌های نهایی طراحی اپلیکیشن رو براتون آپلود کردم. لطفا بررسی کنید و بازخوردتون رو بدید.', time: 'دیروز 14:20' },
                    { type: 'sent', text: 'دریافت کردم. طراحی عالیه! فقط چند نکته کوچیک هست که باید اصلاح بشه.', time: 'دیروز 15:45' }
                ],
                'مریم احمدی': [
                    { type: 'received', text: 'محتوای هفته آینده شبکه‌های اجتماعی آماده است. لطفا تایید کنید تا منتشر بشه.', time: '2 روز پیش 09:15' },
                    { type: 'sent', text: 'عالی. لطفا منتشر کن. ممنونم.', time: '2 روز پیش 10:30' }
                ],
                'رضا قاسمی': [
                    { type: 'received', text: 'پیشنهاد قیمت برای پروژه بک‌اند رو براتون ارسال کردم. لطفا بررسی کنید.', time: '1 هفته پیش 16:45' },
                    { type: 'sent', text: 'دریافت کردم. پیشنهاد شما رو بررسی می‌کنم و بهتون اطلاع می‌دم.', time: '1 هفته پیش 18:20' }
                ]
            };
            
            // Load messages for selected conversation
            const messages = mockMessages[name] || [];
            messages.forEach(msg => {
                addMessageToChat(msg.type, msg.text, msg.time);
            });
            
            // Scroll to bottom
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }

        // Add Message to Chat
        function addMessageToChat(type, text, time) {
            const messagesContainer = document.getElementById('chatMessages');
            const messageDiv = document.createElement('div');
            messageDiv.className = `message ${type}`;
            
            const avatarSrc = type === 'sent' ? 'https://via.placeholder.com/35' : 'https://via.placeholder.com/35';
            
            messageDiv.innerHTML = `
                <img src="${avatarSrc}" alt="فرستنده" class="message-avatar">
                <div class="message-content">
                    <div class="message-text">${text}</div>
                    <div class="message-time">${time || getCurrentTime()}</div>
                </div>
            `;
            
            messagesContainer.appendChild(messageDiv);
        }

        // Get Current Time
        function getCurrentTime() {
            const now = new Date();
            return now.getHours().toString().padStart(2, '0') + ':' + 
                   now.getMinutes().toString().padStart(2, '0');
        }

        // Send Message
        function sendMessage() {
            const input = document.getElementById('messageInput');
            const text = input.value.trim();
            
            if (text) {
                addMessageToChat('sent', text);
                input.value = '';
                
                // Scroll to bottom
                const messagesContainer = document.getElementById('chatMessages');
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
                
                // Simulate reply after 2 seconds
                setTimeout(() => {
                    addMessageToChat('received', 'پیام شما دریافت شد. در اسرع وقت پاسخ خواهم داد.');
                    messagesContainer.scrollTop = messagesContainer.scrollHeight;
                }, 2000);
            }
        }

        // Handle Enter Key
        function handleKeyPress(event) {
            if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                sendMessage();
            }
        }

        // Form submission
        document.querySelector('form').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('پیام با موفقیت ارسال شد!');
            closeModal('newMessageModal');
        });
  