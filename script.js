// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', () => {
    // Get references to HTML elements
    const matricInput = document.getElementById('matricInput');
    const submitButton = document.getElementById('submitButton');
    const outputDiv = document.getElementById('output');

    // Simple helper to prevent API values from breaking the markup
    const esc = (value) =>
        String(value ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');

    // Event listener for the "Get Results" button
    submitButton.addEventListener('click', async () => {
        // Get the entered matric number
        const matricNo = matricInput.value.trim();

        // Ensure the user enters a matric number
        if (!matricNo) {
            outputDiv.innerHTML = '<p>Please enter a valid Matric No.</p>';
            return;
        }

        // Send a request to the backend to fetch student results
        try {
            const response = await fetch(
                `https://mrm823-01a-20252026-results.onrender.com/result/${encodeURIComponent(matricNo)}`
            );

            // Check if the response is successful
            if (response.ok) {
                const result = await response.json();

                // Display the student's result as a table,
                // with the examiner's name in the table footer
                outputDiv.innerHTML = `
                    <table class="result-table">
                        <thead>
                            <tr>
                                <th>Matric No</th>
                                <th>Name</th>
                                <th>CA/40</th>
                                <th>Q1A/20</th>
				<th>Q2A/20</th>
				<th>Q3A/20</th>
				<th>Q1B/20</th>
				<th>Q2B/20</th>
				<th>Q3B/20</th>
				<th>Total/80</th>
				<th>Total/60</th>
                                <th>Total/100</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>${esc(result['Matric No'])}</td>
                                <td>${esc(result.Name)}</td>
                                <td>${esc(result['CA/40'])}</td>
                                <td>${esc(result['Q1A/20'])}</td>
                                <td>${esc(result['Q2A/20'])}</td>
				<td>${esc(result['Q3A/20'])}</td>
				<td>${esc(result['Q1B/20'])}</td>
                                <td>${esc(result['Q2B/20'])}</td>
				<td>${esc(result['Q3B/20'])}</td>
				<td>${esc(result['Total/80'])}</td>
				<td>${esc(result['Total/60'])}</td>
                                <td>${esc(result['Total/100'])}</td>
                            </tr>
                        </tbody>
                        <tfoot>
                            <tr>
                                <td colspan="12" class="examiner-cell">
                                    <strong>Prof. Sunday ADETONA</strong><br>
				    <strong>Prof. Peter OLUSEYI</strong><br>
                                    MRM823 Examiners
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                `;
            } else {
                // If the matric number is not found
                outputDiv.innerHTML =
                    '<p>Matric No not found. Please check and try again.</p>';
            }
        } catch (error) {
            // Handle any errors during the fetch process
            console.error('Error fetching results:', error);
            outputDiv.innerHTML =
                '<p>An error occurred while fetching the results. Please try again later.</p>';
        }
    });
});