document.addEventListener('DOMContentLoaded', function() {
    // DOM elements
    const countElement = document.getElementById('count');
    const incrementBtn = document.getElementById('increment');
    const decrementBtn = document.getElementById('decrement');
    const resetBtn = document.getElementById('reset');
    const saveBtn = document.getElementById('save');
    const historyElement = document.getElementById('history');
    const statusElement = document.getElementById('status');
    
    // Current count
    let currentCount = 0;
    
    // Load saved data from localStorage
    function loadSavedData() {
        const savedData = localStorage.getItem('pushupData');
        if (savedData) {
            return JSON.parse(savedData);
        }
        return {};
    }
    
    // Save data to localStorage
    function saveData() {
        const today = new Date().toDateString();
        const data = loadSavedData();
        data[today] = currentCount;
        localStorage.setItem('pushupData', JSON.stringify(data));
    }
    
    // Update the display
    function updateDisplay() {
        countElement.textContent = currentCount;
    }
    
    // Increment count
    incrementBtn.addEventListener('click', function() {
        currentCount++;
        updateDisplay();
    });
    
    // Decrement count
    decrementBtn.addEventListener('click', function() {
        if (currentCount > 0) {
            currentCount--;
            updateDisplay();
        }
    });
    
    // Reset count
    resetBtn.addEventListener('click', function() {
        currentCount = 0;
        updateDisplay();
    });
    
    // Save today's record
    saveBtn.addEventListener('click', function() {
        saveData();
        showStatus('Record saved successfully!', 'success');
        
        // Update history display
        updateHistory();
    });
    
    // Show status message
    function showStatus(message, type) {
        statusElement.textContent = message;
        statusElement.className = `status ${type}`;
        
        // Clear status after 3 seconds
        setTimeout(() => {
            statusElement.textContent = '';
            statusElement.className = 'status';
        }, 3000);
    }
    
    // Format date for display
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric' 
        });
    }
    
    // Update history display
    function updateHistory() {
        const data = loadSavedData();
        historyElement.innerHTML = '';
        
        // Get the last 7 days of data
        const today = new Date();
        const lastWeek = [];
        
        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(today.getDate() - i);
            const dateStr = date.toDateString();
            lastWeek.push({
                date: dateStr,
                dateFormatted: formatDate(dateStr),
                count: data[dateStr] || 0
            });
        }
        
        // Create history items
        lastWeek.forEach(item => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            
            const dateElement = document.createElement('h3');
            dateElement.textContent = item.dateFormatted;
            
            const countElement = document.createElement('p');
            countElement.textContent = item.count;
            
            historyItem.appendChild(dateElement);
            historyItem.appendChild(countElement);
            historyElement.appendChild(historyItem);
        });
    }
    
    // Initialize the page
    function init() {
        // Load any saved count for today
        const today = new Date().toDateString();
        const savedData = loadSavedData();
        if (savedData[today]) {
            currentCount = savedData[today];
        }
        
        updateDisplay();
        updateHistory();
    }
    
    // Initialize the app
    init();
});