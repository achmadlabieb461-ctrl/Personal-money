/* ============================================
   MAIN APPLICATION SCRIPT
   Personal Finance Management System
   ============================================ */

// Initialize app on DOM ready
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupThemeToggle();
    loadThemePreference();
    initializeStorageIfEmpty();
});

/**
 * Initialize the entire application
 */
function initializeApp() {
    console.log('🚀 Initializing Personal Finance App...');
    
    // Initialize localStorage if empty
    initializeStorageIfEmpty();
    
    // Setup active navigation
    setActiveNavigation();
    
    // Load and apply theme
    loadThemePreference();
}

/**
 * Initialize localStorage with default data if empty
 */
function initializeStorageIfEmpty() {
    if (!localStorage.getItem('financeData')) {
        const defaultData = {
            appVersion: '1.0.0',
            transactions: [],
            categories: [
                {
                    id: 'food',
                    name: 'Makanan & Minuman',
                    type: 'expense',
                    icon: '🍽️',
                    budget: 500000,
                    color: '#FFB3BA'
                },
                {
                    id: 'transport',
                    name: 'Transportasi',
                    type: 'expense',
                    icon: '🚗',
                    budget: 300000,
                    color: '#BAFFC9'
                },
                {
                    id: 'entertainment',
                    name: 'Hiburan',
                    type: 'expense',
                    icon: '🎬',
                    budget: 200000,
                    color: '#BAE1FF'
                },
                {
                    id: 'utilities',
                    name: 'Tagihan & Listrik',
                    type: 'expense',
                    icon: '💡',
                    budget: 400000,
                    color: '#FFFFBA'
                },
                {
                    id: 'health',
                    name: 'Kesehatan',
                    type: 'expense',
                    icon: '⚕️',
                    budget: 250000,
                    color: '#FFD9BA'
                },
                {
                    id: 'shopping',
                    name: 'Belanja',
                    type: 'expense',
                    icon: '🛍️',
                    budget: 300000,
                    color: '#E0BBE4'
                },
                {
                    id: 'salary',
                    name: 'Gaji',
                    type: 'income',
                    icon: '💰',
                    color: '#90EE90'
                },
                {
                    id: 'freelance',
                    name: 'Freelance',
                    type: 'income',
                    icon: '💻',
                    color: '#87CEEB'
                },
                {
                    id: 'investment',
                    name: 'Investasi',
                    type: 'income',
                    icon: '📈',
                    color: '#FFD700'
                }
            ],
            settings: {
                darkMode: false,
                currency: 'IDR',
                savingsTarget: 10000000,
                dateFormat: 'DD/MM/YYYY'
            }
        };

        localStorage.setItem('financeData', JSON.stringify(defaultData));
        console.log('✅ Default data initialized');
    }

    // Ensure settings object exists
    const data = JSON.parse(localStorage.getItem('financeData')) || {};
    if (!data.transactions) data.transactions = [];
    if (!data.categories) data.categories = [];
    if (!data.settings) data.settings = {};
    localStorage.setItem('financeData', JSON.stringify(data));
}

/**
 * Setup theme toggle button
 */
function setupThemeToggle() {
    const toggleButtons = document.querySelectorAll('#themeToggle');
    
    toggleButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            toggleTheme();
        });
    });
}

/**
 * Toggle between light and dark theme
 */
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update all theme toggle buttons
    updateThemeToggleIcons(newTheme);
    
    console.log(`🌓 Theme switched to: ${newTheme}`);
}

/**
 * Update theme toggle button icons
 */
function updateThemeToggleIcons(theme) {
    const toggleButtons = document.querySelectorAll('#themeToggle i');
    toggleButtons.forEach(icon => {
        if (theme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });
}

/**
 * Load and apply saved theme preference
 */
function loadThemePreference() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeToggleIcons(savedTheme);
}

/**
 * Set active navigation based on current page
 */
function setActiveNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href === currentPage) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

/**
 * Format number to Indonesian Rupiah currency format
 * @param {number} amount - The amount to format
 * @returns {string} Formatted currency string
 */
function formatCurrency(amount) {
    return Math.abs(amount).toLocaleString('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).replace('Rp', '').trim();
}

/**
 * Format date to Indonesian format
 * @param {string|Date} dateString - The date to format
 * @returns {string} Formatted date
 */
function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

/**
 * Get all transactions from storage
 * @returns {Array} Array of transactions
 */
function getAllTransactions() {
    const data = JSON.parse(localStorage.getItem('financeData')) || { transactions: [] };
    return data.transactions || [];
}

/**
 * Get all categories from storage
 * @returns {Array} Array of categories
 */
function getAllCategories() {
    const data = JSON.parse(localStorage.getItem('financeData')) || { categories: [] };
    return data.categories || [];
}

/**
 * Get category by ID
 * @param {string} categoryId - The category ID
 * @returns {Object|null} The category object or null
 */
function getCategoryById(categoryId) {
    const categories = getAllCategories();
    return categories.find(c => c.id === categoryId) || null;
}

/**
 * Calculate total income
 * @returns {number} Total income amount
 */
function calculateTotalIncome() {
    return getAllTransactions()
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
}

/**
 * Calculate total expenses
 * @returns {number} Total expense amount
 */
function calculateTotalExpenses() {
    return getAllTransactions()
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
}

/**
 * Calculate total balance
 * @returns {number} Balance amount
 */
function calculateBalance() {
    return calculateTotalIncome() - calculateTotalExpenses();
}

/**
 * Get transactions for a specific month
 * @param {number} month - Month (0-11)
 * @param {number} year - Year
 * @returns {Array} Filtered transactions
 */
function getMonthTransactions(month, year) {
    return getAllTransactions().filter(t => {
        const date = new Date(t.date);
        return date.getMonth() === month && date.getFullYear() === year;
    });
}

/**
 * Get current month's transactions
 * @returns {Array} Current month's transactions
 */
function getCurrentMonthTransactions() {
    const now = new Date();
    return getMonthTransactions(now.getMonth(), now.getFullYear());
}

/**
 * Calculate monthly summary
 * @param {number} month - Month (0-11)
 * @param {number} year - Year
 * @returns {Object} Monthly summary with income, expenses, and balance
 */
function calculateMonthlySummary(month, year) {
    const transactions = getMonthTransactions(month, year);
    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
    const expenses = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

    return {
        income,
        expenses,
        balance: income - expenses,
        savingsRate: income > 0 ? Math.round((income - expenses) / income * 100) : 0
    };
}

/**
 * Add a new transaction
 * @param {Object} transaction - Transaction object with date, category, description, amount, type
 * @returns {boolean} Success status
 */
function addTransaction(transaction) {
    try {
        const data = JSON.parse(localStorage.getItem('financeData')) || { transactions: [] };
        
        const newTransaction = {
            id: Date.now(),
            date: transaction.date,
            category: transaction.category,
            description: transaction.description,
            amount: parseInt(transaction.amount),
            type: transaction.type
        };

        data.transactions.push(newTransaction);
        localStorage.setItem('financeData', JSON.stringify(data));
        
        return true;
    } catch (error) {
        console.error('Error adding transaction:', error);
        return false;
    }
}

/**
 * Delete a transaction
 * @param {number} transactionId - The transaction ID
 * @returns {boolean} Success status
 */
function deleteTransaction(transactionId) {
    try {
        const data = JSON.parse(localStorage.getItem('financeData')) || { transactions: [] };
        data.transactions = data.transactions.filter(t => t.id !== transactionId);
        localStorage.setItem('financeData', JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('Error deleting transaction:', error);
        return false;
    }
}

/**
 * Update a transaction
 * @param {number} transactionId - The transaction ID
 * @param {Object} updates - Object with fields to update
 * @returns {boolean} Success status
 */
function updateTransaction(transactionId, updates) {
    try {
        const data = JSON.parse(localStorage.getItem('financeData')) || { transactions: [] };
        const transaction = data.transactions.find(t => t.id === transactionId);
        
        if (transaction) {
            Object.assign(transaction, updates);
            localStorage.setItem('financeData', JSON.stringify(data));
            return true;
        }
        return false;
    } catch (error) {
        console.error('Error updating transaction:', error);
        return false;
    }
}

/**
 * Add a new category
 * @param {Object} category - Category object
 * @returns {boolean} Success status
 */
function addCategory(category) {
    try {
        const data = JSON.parse(localStorage.getItem('financeData')) || { categories: [] };
        
        const newCategory = {
            id: category.id || Date.now().toString(),
            name: category.name,
            type: category.type,
            icon: category.icon,
            budget: category.budget || 0,
            color: category.color || '#9B88E8'
        };

        data.categories.push(newCategory);
        localStorage.setItem('financeData', JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('Error adding category:', error);
        return false;
    }
}

/**
 * Delete a category
 * @param {string} categoryId - The category ID
 * @returns {boolean} Success status
 */
function deleteCategory(categoryId) {
    try {
        const data = JSON.parse(localStorage.getItem('financeData')) || { categories: [] };
        data.categories = data.categories.filter(c => c.id !== categoryId);
        localStorage.setItem('financeData', JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('Error deleting category:', error);
        return false;
    }
}

/**
 * Update category
 * @param {string} categoryId - The category ID
 * @param {Object} updates - Object with fields to update
 * @returns {boolean} Success status
 */
function updateCategory(categoryId, updates) {
    try {
        const data = JSON.parse(localStorage.getItem('financeData')) || { categories: [] };
        const category = data.categories.find(c => c.id === categoryId);
        
        if (category) {
            Object.assign(category, updates);
            localStorage.setItem('financeData', JSON.stringify(data));
            return true;
        }
        return false;
    } catch (error) {
        console.error('Error updating category:', error);
        return false;
    }
}

/**
 * Get category spending for current month
 * @param {string} categoryId - The category ID
 * @returns {number} Total spending in category for current month
 */
function getCategoryMonthlySpending(categoryId) {
    const currentMonth = getCurrentMonthTransactions();
    return currentMonth
        .filter(t => t.type === 'expense' && t.category === categoryId)
        .reduce((sum, t) => sum + t.amount, 0);
}

/**
 * Check if category budget is exceeded
 * @param {string} categoryId - The category ID
 * @returns {boolean} True if budget exceeded
 */
function isCategoryBudgetExceeded(categoryId) {
    const category = getCategoryById(categoryId);
    if (!category || !category.budget) return false;
    
    const spending = getCategoryMonthlySpending(categoryId);
    return spending > category.budget;
}

/**
 * Get remaining budget for a category
 * @param {string} categoryId - The category ID
 * @returns {number} Remaining budget amount
 */
function getCategoryRemainingBudget(categoryId) {
    const category = getCategoryById(categoryId);
    if (!category || !category.budget) return 0;
    
    const spending = getCategoryMonthlySpending(categoryId);
    return Math.max(0, category.budget - spending);
}

/**
 * Export data to JSON
 * @returns {string} JSON string of all data
 */
function exportDataToJSON() {
    const data = JSON.parse(localStorage.getItem('financeData')) || {};
    return JSON.stringify(data, null, 2);
}

/**
 * Clear all data
 * @returns {boolean} Success status
 */
function clearAllData() {
    try {
        localStorage.removeItem('financeData');
        initializeStorageIfEmpty();
        return true;
    } catch (error) {
        console.error('Error clearing data:', error);
        return false;
    }
}

/**
 * Log all transactions to console (for debugging)
 */
function debugTransactions() {
    const transactions = getAllTransactions();
    console.table(transactions);
}

/**
 * Log all categories to console (for debugging)
 */
function debugCategories() {
    const categories = getAllCategories();
    console.table(categories);
}

/**
 * Log financial summary to console (for debugging)
 */
function debugSummary() {
    console.log('=== Financial Summary ===');
    console.log('Total Income:', formatCurrency(calculateTotalIncome()));
    console.log('Total Expenses:', formatCurrency(calculateTotalExpenses()));
    console.log('Balance:', formatCurrency(calculateBalance()));
    console.log('Transactions:', getAllTransactions().length);
}

// Make debug functions available globally
window.debugTransactions = debugTransactions;
window.debugCategories = debugCategories;
window.debugSummary = debugSummary;

// Log app initialization
console.log('📊 Personal Finance App v1.0.0 initialized successfully!');
console.log('Use debugTransactions(), debugCategories(), debugSummary() for debugging');
