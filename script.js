$(document).ready(function() {
    
    // Function to perform the GST calculation
    function calculateGST() {
        // Get the values from the input fields
        const amount = parseFloat($('#amount').val());
        const gstRate = parseFloat($('#gst-rate').val());

        // Check if the amount is a valid number
        if (!isNaN(amount) && amount >= 0) {
            // Calculate GST and Total
            const gstAmount = (amount * (gstRate / 100));
            const totalAmount = amount + gstAmount;

            // Display the results, formatted to two decimal places
            $('#actual-amount').text(amount.toFixed(2));
            $('#gst-amount').text(gstAmount.toFixed(2));
            $('#total-amount').text(totalAmount.toFixed(2));
        } else {
            // Reset to default values if the amount is not a valid number
            $('#actual-amount').text('0.00');
            $('#gst-amount').text('0.00');
            $('#total-amount').text('0.00');
        }
    }

    // Bind the calculation function to both input and change events
    // This allows real-time calculation as the user types or selects a GST rate
    $('#amount, #gst-rate').on('input change', calculateGST);

    // Reset button functionality
    $('#reset-btn').on('click', function() {
        // Reset input fields to their initial state
        $('#amount').val('0');
        $('#gst-rate').val('5');
        
        // Recalculate and display the initial state
        calculateGST();
    });

    // Initial calculation when the page loads
    calculateGST();
});