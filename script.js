// Expense data storage
let expenses = [];

// Load expenses from localStorage on page load
window.addEventListener('DOMContentLoaded', () => {
    loadExpenses();
    setDefaultDate();
    updateMonthFilter();
    displayExpenses();
    updateSummary();
    updateCategoryBreakdown();
    updateMonthComparison();
});

// Set today's date as default
function setDefaultDate() {
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
}

// Load expenses from localStorage
function loadExpenses() {
    const saved = localStorage.getItem('expenses');
    if (saved) {
        expenses = JSON.parse(saved);
    }
}

// Save expenses to localStorage
function saveExpenses() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

// Handle form submission
document.getElementById('expenseForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const description = document.getElementById('description').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const category = document.getElementById('category').value;
    const date = document.getElementById('date').value;
    
    const expense = {
        id: Date.now(),
        description,
        amount,
        category,
        date,
        timestamp: new Date().getTime()
    };
    
    expenses.push(expense);
    saveExpenses();
    
    // Reset form
    document.getElementById('expenseForm').reset();
    setDefaultDate();
    
    // Update displays
    updateMonthFilter();
    displayExpenses();
    updateSummary();
    updateCategoryBreakdown();
    updateMonthComparison();
    
    // Show success message
    alert('Expense added successfully!');
});

// Handle CSV file upload
document.getElementById('fileUpload').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    document.getElementById('fileName').textContent = `Selected: ${file.name}`;
    
    const reader = new FileReader();
    reader.onload = (event) => {
        const csv = event.target.result;
        parseCSV(csv);
    };
    reader.readAsText(file);
});

// Parse CSV file
function parseCSV(csv) {
    const lines = csv.split('\n');
    let imported = 0;
    
    // Skip header row (index 0)
    for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        
        const parts = line.split(',');
        if (parts.length < 3) continue;
        
        const date = parts[0].trim();
        const description = parts[1].trim();
        const amount = parseFloat(parts[2].trim());
        const category = parts.length > 3 ? parts[3].trim() : 'Other';
        
        // Validate data
        if (!date || !description || isNaN(amount)) continue;
        
        const expense = {
            id: Date.now() + i,
            description,
            amount,
            category: category || 'Other',
            date,
            timestamp: new Date().getTime()
        };
        
        expenses.push(expense);
        imported++;
    }
    
    if (imported > 0) {
        saveExpenses();
        updateMonthFilter();
        displayExpenses();
        updateSummary();
        updateCategoryBreakdown();
        updateMonthComparison();
        alert(`Successfully imported ${imported} expenses!`);
    } else {
        alert('No valid expenses found in the CSV file.');
    }
}

// Update month filter dropdown
function updateMonthFilter() {
    const monthFilter = document.getElementById('monthFilter');
    const months = new Set();
    
    expenses.forEach(expense => {
        const date = new Date(expense.date);
        const monthYear = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        months.add(monthYear);
    });
    
    // Keep "All Time" option
    const currentValue = monthFilter.value;
    monthFilter.innerHTML = '<option value="all">All Time</option>';
    
    // Sort months in descending order
    const sortedMonths = Array.from(months).sort().reverse();
    sortedMonths.forEach(month => {
        const [year, monthNum] = month.split('-');
        const date = new Date(year, monthNum - 1);
        const monthName = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
        const option = document.createElement('option');
        option.value = month;
        option.textContent = monthName;
        monthFilter.appendChild(option);
    });
    
    // Restore previous selection if it still exists
    if (currentValue && Array.from(monthFilter.options).some(opt => opt.value === currentValue)) {
        monthFilter.value = currentValue;
    }
}

// Get filtered expenses based on selected month
function getFilteredExpenses() {
    const monthFilter = document.getElementById('monthFilter').value;
    
    if (monthFilter === 'all') {
        return expenses;
    }
    
    return expenses.filter(expense => {
        const date = new Date(expense.date);
        const monthYear = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        return monthYear === monthFilter;
    });
}

// Add event listener for month filter
document.getElementById('monthFilter').addEventListener('change', () => {
    updateSummary();
    updateCategoryBreakdown();
    displayExpenses();
});

// Display expenses in the list
function displayExpenses() {
    const expenseList = document.getElementById('expenseList');
    const filtered = getFilteredExpenses();
    
    if (filtered.length === 0) {
        expenseList.innerHTML = '<div class="empty-state">No expenses to display</div>';
        return;
    }
    
    // Sort by date (newest first)
    const sorted = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    expenseList.innerHTML = sorted.map(expense => `
        <div class="expense-item">
            <div class="expense-description">${expense.description}</div>
            <div class="expense-category">${expense.category}</div>
            <div class="expense-date">${new Date(expense.date).toLocaleDateString()}</div>
            <div class="expense-amount">$${expense.amount.toFixed(2)}</div>
            <button class="delete-btn" onclick="deleteExpense(${expense.id})">×</button>
        </div>
    `).join('');
}

// Delete an expense
function deleteExpense(id) {
    if (confirm('Are you sure you want to delete this expense?')) {
        expenses = expenses.filter(expense => expense.id !== id);
        saveExpenses();
        updateMonthFilter();
        displayExpenses();
        updateSummary();
        updateCategoryBreakdown();
        updateMonthComparison();
    }
}

// Clear all expenses
function clearAllExpenses() {
    if (confirm('Are you sure you want to delete ALL expenses? This cannot be undone!')) {
        expenses = [];
        saveExpenses();
        updateMonthFilter();
        displayExpenses();
        updateSummary();
        updateCategoryBreakdown();
        updateMonthComparison();
    }
}

// Update summary statistics
function updateSummary() {
    const filtered = getFilteredExpenses();
    
    const total = filtered.reduce((sum, expense) => sum + expense.amount, 0);
    const count = filtered.length;
    
    document.getElementById('totalSpent').textContent = `$${total.toFixed(2)}`;
    document.getElementById('expenseCount').textContent = count;
}

// Update category breakdown
function updateCategoryBreakdown() {
    const filtered = getFilteredExpenses();
    const categoryBreakdown = document.getElementById('categoryBreakdown');
    
    if (filtered.length === 0) {
        categoryBreakdown.innerHTML = '<div class="empty-state">No data to display</div>';
        return;
    }
    
    // Calculate totals by category
    const categories = {};
    filtered.forEach(expense => {
        if (!categories[expense.category]) {
            categories[expense.category] = 0;
        }
        categories[expense.category] += expense.amount;
    });
    
    // Calculate total for percentage
    const total = Object.values(categories).reduce((sum, val) => sum + val, 0);
    
    // Sort by amount (highest first)
    const sorted = Object.entries(categories).sort((a, b) => b[1] - a[1]);
    
    categoryBreakdown.innerHTML = sorted.map(([category, amount]) => {
        const percentage = (amount / total) * 100;
        return `
            <div class="category-item">
                <div class="category-name">${category}</div>
                <div class="category-bar-container">
                    <div class="category-bar" style="width: ${percentage}%"></div>
                </div>
                <div class="category-amount">$${amount.toFixed(2)}</div>
            </div>
        `;
    }).join('');
}

// Update month comparison
function updateMonthComparison() {
    const monthComparison = document.getElementById('monthComparison');
    
    // Group expenses by month
    const monthlyTotals = {};
    expenses.forEach(expense => {
        const date = new Date(expense.date);
        const monthYear = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        if (!monthlyTotals[monthYear]) {
            monthlyTotals[monthYear] = 0;
        }
        monthlyTotals[monthYear] += expense.amount;
    });
    
    if (Object.keys(monthlyTotals).length === 0) {
        monthComparison.innerHTML = '<div class="empty-state">No data to compare</div>';
        return;
    }
    
    // Sort by month (newest first)
    const sorted = Object.entries(monthlyTotals).sort((a, b) => b[0].localeCompare(a[0]));
    
    monthComparison.innerHTML = `
        <div class="comparison-grid">
            ${sorted.map(([month, total]) => {
                const [year, monthNum] = month.split('-');
                const date = new Date(year, monthNum - 1);
                const monthName = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
                return `
                    <div class="comparison-item">
                        <div class="comparison-month">${monthName}</div>
                        <div class="comparison-amount">$${total.toFixed(2)}</div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

// Export to CSV
function exportToCSV() {
    if (expenses.length === 0) {
        alert('No expenses to export!');
        return;
    }
    
    let csv = 'Date,Description,Amount,Category\n';
    
    expenses.forEach(expense => {
        csv += `${expense.date},${expense.description},${expense.amount},${expense.category}\n`;
    });
    
    // Create download link
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expenses_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}
