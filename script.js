// script.js

document.addEventListener('DOMContentLoaded', function() {
    const appointmentForm = document.getElementById('appointmentForm');

    if (appointmentForm) {
        appointmentForm.addEventListener('submit', async function(event) {
            event.preventDefault(); // Prevent the default form submission

            const submitButton = appointmentForm.querySelector('button[type="submit"]');
            submitButton.disabled = true; // Disable button to prevent multiple submissions
            submitButton.textContent = 'Submitting...'; // Change button text

            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const service = document.getElementById('service').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const message = document.getElementById('message').value;

            // Prepare data for the backend
            const appointmentData = {
                name: name,
                email: email,
                phone: phone,
                service: service,
                date: date,
                time: time,
                message: message
            };

            try {
                // Send data to the backend
                const response = await fetch('http://localhost:3000/api/appointments', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(appointmentData)
                });

                const result = await response.json(); // Parse the JSON response from the server

                if (response.ok) { // Check if the HTTP status code is 2xx (success)
                    alert('Success! ' + result.message);
                    appointmentForm.reset(); // Clear the form on success
                } else {
                    // Server responded with an error (e.g., 400 Bad Request, 500 Internal Server Error)
                    alert('Error: ' + (result.error || 'Something went wrong.'));
                    console.error('Server error:', result.error);
                }
            } catch (error) {
                // Network error or other issues
                alert('Failed to connect to the server. Please try again later.');
                console.error('Fetch error:', error);
            } finally {
                submitButton.disabled = false; // Re-enable button
                submitButton.textContent = 'Request Appointment'; // Reset button text
            }
        });
    }
});