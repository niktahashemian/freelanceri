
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

        // Form submission
        document.querySelector('form').addEventListener('submit', function(e) {
            e.preventDefault();
            // Here you would normally send the form data to a server
            alert('پروژه با موفقیت ثبت شد!');
            closeModal('projectModal');
        });

        // Notification click
        document.querySelector('.notifications').addEventListener('click', function() {
            // In a real application, this would show a dropdown with notifications
            alert('شما 3 اعلان خوانده نشده دارید');
        });

        // User profile click
        document.querySelector('.user-profile').addEventListener('click', function() {
            // In a real application, this would show a dropdown with user options
            alert('منوی کاربر');
        });
    