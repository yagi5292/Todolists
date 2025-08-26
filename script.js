// Data storage
let currentUser = null;
let users = JSON.parse(localStorage.getItem('users')) || [];
let members = JSON.parse(localStorage.getItem('members')) || [];
let payments = JSON.parse(localStorage.getItem('payments')) || [];

// DOM Elements
const authContainer = document.getElementById('auth-container');
const appContainer = document.getElementById('app-container');
const welcomeUser = document.getElementById('welcome-user');

// Auth Tabs
const authTabs = document.querySelectorAll('.tab-btn');
const authForms = document.querySelectorAll('.auth-form');

// Navigation
const navLinks = document.querySelectorAll('.nav-link');
const contentSections = document.querySelectorAll('.content-section');

// Forms
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const memberForm = document.getElementById('memberForm');
const paymentForm = document.getElementById('paymentForm');

// Buttons
const logoutBtn = document.getElementById('logout-btn');
const addMemberBtn = document.getElementById('add-member-btn');
const cancelMemberBtn = document.getElementById('cancel-member-btn');
const addPaymentBtn = document.getElementById('add-payment-btn');
const cancelPaymentBtn = document.getElementById('cancel-payment-btn');

// Form Containers
const memberFormContainer = document.getElementById('member-form-container');
const paymentFormContainer = document.getElementById('payment-form-container');

// Lists
const membersList = document.getElementById('members-list');
const paymentsList = document.getElementById('payments-list');

// Initialize the application
function initApp() {
    // Check if user is logged in
    const loggedInUser = localStorage.getItem('currentUser');
    if (loggedInUser) {
        currentUser = JSON.parse(loggedInUser);
        showApp();
    } else {
        showAuth();
    }
    
    // Set up event listeners
    setupEventListeners();
    
    // Load data
    loadMembers();
    loadPayments();
}

// Set up event listeners
function setupEventListeners() {
    // Auth tabs
    authTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.getAttribute('data-tab');
            switchAuthTab(tabName);
        });
    });
    
    // Auth forms
    loginForm.addEventListener('submit', handleLogin);
    signupForm.addEventListener('submit', handleSignup);
    
    // Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            switchSection(section);
        });
    });
    
    // Logout
    logoutBtn.addEventListener('click', handleLogout);
    
    // Member buttons
    addMemberBtn.addEventListener('click', () => showMemberForm());
    cancelMemberBtn.addEventListener('click', () => hideMemberForm());
    memberForm.addEventListener('submit', handleMemberSubmit);
    
    // Payment buttons
    addPaymentBtn.addEventListener('click', () => showPaymentForm());
    cancelPaymentBtn.addEventListener('click', () => hidePaymentForm());
    paymentForm.addEventListener('submit', handlePaymentSubmit);
}

// Switch between auth tabs
function switchAuthTab(tabName) {
    authTabs.forEach(tab => {
        if (tab.getAttribute('data-tab') === tabName) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });
    
    authForms.forEach(form => {
        if (form.id === `${tabName}-form`) {
            form.classList.add('active');
        } else {
            form.classList.remove('active');
        }
    });
}

// Switch between sections
function switchSection(sectionName) {
    navLinks.forEach(link => {
        if (link.getAttribute('data-section') === sectionName) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    contentSections.forEach(section => {
        if (section.id === sectionName) {
            section.classList.add('active');
        } else {
            section.classList.remove('active');
        }
    });
    
    // Hide forms when switching sections
    hideMemberForm();
    hidePaymentForm();
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showApp();
        clearAuthForms();
    } else {
        alert('Invalid username or password');
    }
}

// Handle signup
function handleSignup(e) {
    e.preventDefault();
    const username = document.getElementById('signup-username').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }
    
    if (users.some(u => u.username === username)) {
        alert('Username already exists');
        return;
    }
    
    const newUser = { username, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    showApp();
    clearAuthForms();
}

// Handle logout
function handleLogout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    showAuth();
}

// Show member form
function showMemberForm(member = null) {
    memberFormContainer.classList.remove('hidden');
    
    if (member) {
        document.getElementById('member-form-title').textContent = 'Edit Member';
        document.getElementById('member-id').value = member.id;
        document.getElementById('member-name').value = member.name;
        document.getElementById('member-email').value = member.email;
        document.getElementById('member-dob').value = member.dob;
        document.getElementById('member-description').value = member.description;
    } else {
        document.getElementById('member-form-title').textContent = 'Add New Member';
        memberForm.reset();
        document.getElementById('member-id').value = '';
    }
}

// Hide member form
function hideMemberForm() {
    memberFormContainer.classList.add('hidden');
    memberForm.reset();
}

// Handle member form submit
function handleMemberSubmit(e) {
    e.preventDefault();
    
    const memberId = document.getElementById('member-id').value;
    const name = document.getElementById('member-name').value;
    const email = document.getElementById('member-email').value;
    const dob = document.getElementById('member-dob').value;
    const description = document.getElementById('member-description').value;
    
    if (memberId) {
        // Update existing member
        const index = members.findIndex(m => m.id === memberId);
        if (index !== -1) {
            members[index] = { id: memberId, name, email, dob, description };
        }
    } else {
        // Add new member
        const newMember = {
            id: Date.now().toString(),
            name,
            email,
            dob,
            description
        };
        members.push(newMember);
    }
    
    localStorage.setItem('members', JSON.stringify(members));
    loadMembers();
    hideMemberForm();
}

// Show payment form
function showPaymentForm(payment = null) {
    paymentFormContainer.classList.remove('hidden');
    
    if (payment) {
        document.getElementById('payment-form-title').textContent = 'Edit Payment';
        document.getElementById('payment-id').value = payment.id;
        document.getElementById('payment-mode').value = payment.mode;
        document.getElementById('payment-amount').value = payment.amount;
        document.getElementById('payment-reference').value = payment.reference;
    } else {
        document.getElementById('payment-form-title').textContent = 'Add New Payment';
        paymentForm.reset();
        document.getElementById('payment-id').value = '';
    }
}

// Hide payment form
function hidePaymentForm() {
    paymentFormContainer.classList.add('hidden');
    paymentForm.reset();
}

// Handle payment form submit
function handlePaymentSubmit(e) {
    e.preventDefault();
    
    const paymentId = document.getElementById('payment-id').value;
    const mode = document.getElementById('payment-mode').value;
    const amount = document.getElementById('payment-amount').value;
    const reference = document.getElementById('payment-reference').value;
    
    if (paymentId) {
        // Update existing payment
        const index = payments.findIndex(p => p.id === paymentId);
        if (index !== -1) {
            payments[index] = { id: paymentId, mode, amount, reference };
        }
    } else {
        // Add new payment
        const newPayment = {
            id: Date.now().toString(),
            mode,
            amount,
            reference
        };
        payments.push(newPayment);
    }
    
    localStorage.setItem('payments', JSON.stringify(payments));
    loadPayments();
    hidePaymentForm();
}

// Load members
function loadMembers() {
    membersList.innerHTML = '';
    
    if (members.length === 0) {
        membersList.innerHTML = '<p class="no-items">No members added yet.</p>';
        return;
    }
    
    members.forEach(member => {
        const memberCard = document.createElement('div');
        memberCard.className = 'item-card';
        memberCard.innerHTML = `
            <div class="item-header">
                <h3 class="item-title">${member.name}</h3>
                <div class="item-actions">
                    <button class="btn-primary edit-member" data-id="${member.id}">Edit</button>
                    <button class="btn-secondary delete-member" data-id="${member.id}">Delete</button>
                </div>
            </div>
            <div class="item-details">
                <p>Email: ${member.email}</p>
                <p>Date of Birth: ${member.dob}</p>
            </div>
            <div class="item-description">${member.description}</div>
        `;
        membersList.appendChild(memberCard);
    });
    
    // Add event listeners to edit and delete buttons
    document.querySelectorAll('.edit-member').forEach(btn => {
        btn.addEventListener('click', () => {
            const memberId = btn.getAttribute('data-id');
            const member = members.find(m => m.id === memberId);
            if (member) showMemberForm(member);
        });
    });
    
    document.querySelectorAll('.delete-member').forEach(btn => {
        btn.addEventListener('click', () => {
            const memberId = btn.getAttribute('data-id');
            if (confirm('Are you sure you want to delete this member?')) {
                members = members.filter(m => m.id !== memberId);
                localStorage.setItem('members', JSON.stringify(members));
                loadMembers();
            }
        });
    });
}

// Load payments
function loadPayments() {
    paymentsList.innerHTML = '';
    
    if (payments.length === 0) {
        paymentsList.innerHTML = '<p class="no-items">No payments added yet.</p>';
        return;
    }
    
    payments.forEach(payment => {
        const paymentCard = document.createElement('div');
        paymentCard.className = 'item-card';
        paymentCard.innerHTML = `
            <div class="item-header">
                <h3 class="item-title">${payment.mode} - $${payment.amount}</h3>
                <div class="item-actions">
                    <button class="btn-primary edit-payment" data-id="${payment.id}">Edit</button>
                    <button class="btn-secondary delete-payment" data-id="${payment.id}">Delete</button>
                </div>
            </div>
            <div class="item-details">
                <p>Reference: ${payment.reference}</p>
            </div>
        `;
        paymentsList.appendChild(paymentCard);
    });
    
    // Add event listeners to edit and delete buttons
    document.querySelectorAll('.edit-payment').forEach(btn => {
        btn.addEventListener('click', () => {
            const paymentId = btn.getAttribute('data-id');
            const payment = payments.find(p => p.id === paymentId);
            if (payment) showPaymentForm(payment);
        });
    });
    
    document.querySelectorAll('.delete-payment').forEach(btn => {
        btn.addEventListener('click', () => {
            const paymentId = btn.getAttribute('data-id');
            if (confirm('Are you sure you want to delete this payment?')) {
                payments = payments.filter(p => p.id !== paymentId);
                localStorage.setItem('payments', JSON.stringify(payments));
                loadPayments();
            }
        });
    });
}

// Show app
function showApp() {
    authContainer.classList.add('hidden');
    appContainer.classList.remove('hidden');
    welcomeUser.textContent = `Welcome, ${currentUser.username}!`;
    switchSection('dashboard');
}

// Show auth
function showAuth() {
    authContainer.classList.remove('hidden');
    appContainer.classList.add('hidden');
    switchAuthTab('login');
}

// Clear auth forms
function clearAuthForms() {
    loginForm.reset();
    signupForm.reset();
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);