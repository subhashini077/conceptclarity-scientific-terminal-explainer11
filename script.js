// shared utilities
function $(id) { return document.getElementById(id); }

const fallbackTerms = (() => {
    if (typeof window !== 'undefined' && Array.isArray(window.terms)) {
        return window.terms.map((term) => ({ ...term }));
    }
    if (typeof terms !== 'undefined' && Array.isArray(terms)) {
        return terms.map((term) => ({ ...term }));
    }
    return [];
})();

let conceptTerms = fallbackTerms.map((term) => ({ ...term }));
const API_BASE = 'http://localhost:9000/api';

function getConceptTerms() {
    return conceptTerms;
}

function setConceptTerms(nextTerms) {
    conceptTerms = Array.isArray(nextTerms)
        ? nextTerms.filter(Boolean)
        : [];
    return conceptTerms;
}

function normalizeConcept(term, fallbackId = '') {
    if (!term || typeof term !== 'object') return null;

    return {
        id: term.id || fallbackId,
        name: String(term.name || '').trim(),
        category: String(term.category || 'General').trim(),
        simple: String(term.simple || term.description || '').trim(),
        detailed: String(term.detailed || term.details || term.simple || '').trim(),
        example: String(term.example || 'No example added yet.').trim()
    };
}

function sortConceptList(list) {
    return [...list].sort((a, b) => a.name.localeCompare(b.name));
}

function loadFallbackConcepts() {
    return setConceptTerms(sortConceptList(
        fallbackTerms
            .map((term, index) => normalizeConcept(term, `local-${index}`))
            .filter((term) => term && term.name)
    ));
}

function updateConnectionBadge(element, text, isConnected) {
    if (!element) return;
    element.textContent = text;
    element.classList.toggle('connected', Boolean(isConnected));
    element.classList.toggle('disconnected', !isConnected);
}

async function fetchTermsFromAPI() {
    try {
        const resp = await fetch(`${API_BASE}/terms`);
        if (!resp.ok) throw new Error(`API status ${resp.status}`);
        const data = await resp.json();
        if (Array.isArray(data) && data.length > 0) {
            return setConceptTerms(sortConceptList(
                data
                    .map((term, index) => normalizeConcept(term, `api-${index}`))
                    .filter((term) => term && term.name)
            ));
        }
        return getConceptTerms();
    } catch (err) {
        console.warn('Could not fetch terms from Node API, falling back to local terms:', err);
        return loadFallbackConcepts();
    }
}

async function loginViaAPI(username, password) {
    try {
        const resp = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        if (!resp.ok) {
            const err = await resp.json();
            throw new Error(err.error || 'Login failed');
        }
        return await resp.json();
    } catch (err) {
        console.warn('API login failed, fallback to local storage', err);
        return null;
    }
}

async function signupViaAPI(username, email, password) {
    try {
        const resp = await fetch(`${API_BASE}/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        });
        if (!resp.ok) {
            const err = await resp.json();
            throw new Error(err.error || 'Signup failed');
        }
        return await resp.json();
    } catch (err) {
        console.warn('API signup failed, fallback to local storage', err);
        return null;
    }
}

async function submitContactViaAPI(contactData) {
    try {
        const resp = await fetch(`${API_BASE}/contact`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(contactData)
        });
        if (!resp.ok) {
            const err = await resp.json();
            throw new Error(err.error || 'Contact submit failed');
        }
        return await resp.json();
    } catch (err) {
        console.warn('API contact submit failed, using alert fallback', err);
        return null;
    }
}

function getFirebaseDb() {
    if (typeof window === 'undefined' || !window.firebaseDb) {
        console.warn('Firebase Firestore is not available on this page.');
        return null;
    }

    return window.firebaseDb;
}

async function saveContactToFirebase(contactData) {
    const db = getFirebaseDb();
    if (!db) return null;

    try {
        return await db.collection('contacts').add({
            ...contactData,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
    } catch (err) {
        console.warn('Could not save contact to Firebase:', err);
        return null;
    }
}

async function fetchProfileFromFirebase(username) {
    const db = getFirebaseDb();
    if (!db || !username) return null;

    try {
        const doc = await db.collection('profiles').doc(username).get();
        return doc.exists ? doc.data() : null;
    } catch (err) {
        console.warn('Could not fetch profile from Firebase:', err);
        return null;
    }
}

async function saveProfileToFirebase(username, profileData) {
    const db = getFirebaseDb();
    if (!db || !username) return null;

    try {
        await db.collection('profiles').doc(username).set({
            username,
            ...profileData,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
        return true;
    } catch (err) {
        console.warn('Could not save profile to Firebase:', err);
        return null;
    }
}

async function saveSignupUserToFirebase(username, email) {
    const db = getFirebaseDb();
    if (!db || !username || !email) return null;

    try {
        const userRef = db.collection('users').doc(username);
        const existingUser = await userRef.get();

        if (existingUser.exists) {
            return { exists: true };
        }

        await userRef.set({
            username,
            email,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });

        return { exists: false };
    } catch (err) {
        console.warn('Could not save signup user to Firebase:', err);
        return null;
    }
}

async function fetchProfileFromAPI(username) {
    try {
        const resp = await fetch(`${API_BASE}/profile/${username}`);
        if (!resp.ok) throw new Error(`Profile fetch failed: ${resp.status}`);
        return await resp.json();
    } catch (err) {
        console.warn('Could not fetch profile from API:', err);
        return null;
    }
}

async function updateProfileViaAPI(username, profileData) {
    try {
        const resp = await fetch(`${API_BASE}/profile/${username}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                firstName: profileData.firstName,
                lastName: profileData.lastName,
                grade: profileData.grade,
                school: profileData.school,
                bio: profileData.bio,
                enrolledCourses: profileData.enrolledCourses
            })
        });
        if (!resp.ok) throw new Error(`Profile update failed: ${resp.status}`);
        return await resp.json();
    } catch (err) {
        console.warn('Could not update profile via API:', err);
        return null;
    }
}

/* login and signup logic */
if (document.body.contains($('loginForm'))) {
    // Tab switching
    const loginTab = $('loginTab');
    const signupTab = $('signupTab');
    const loginForm = $('loginForm');
    const signupForm = $('signupForm');

    loginTab.addEventListener('click', () => {
        loginTab.classList.add('active');
        signupTab.classList.remove('active');
        loginForm.classList.add('active');
        signupForm.classList.remove('active');
    });

    signupTab.addEventListener('click', () => {
        signupTab.classList.add('active');
        loginTab.classList.remove('active');
        signupForm.classList.add('active');
        loginForm.classList.remove('active');
    });

    // Login form
    const toggle = $('togglePassword');
    const pwd = $('password');
    const remember = $('rememberMe');
    const errorDiv = $('loginError');

    // toggle password visibility for login
    toggle.addEventListener('click', () => {
        if (pwd.type === 'password') {
            pwd.type = 'text';
            toggle.textContent = 'Hide';
        } else {
            pwd.type = 'password';
            toggle.textContent = 'Show';
        }
    });

    // check if already remembered
    if (localStorage.getItem('conceptUser')) {
        window.location.href = 'dashboard.html';
    }

    loginForm.addEventListener('submit', async e => {
        e.preventDefault();
        const user = $('username').value.trim();
        const pass = pwd.value.trim();
        if (user === '' || pass === '') {
            errorDiv.textContent = 'Both fields are required.';
            return;
        }

        const apiResult = await loginViaAPI(user, pass);
        if (apiResult) {
            // Always keep active user so Profile page can load student details.
            localStorage.setItem('conceptUser', apiResult.username);
            localStorage.setItem('conceptRememberMe', remember.checked ? 'true' : 'false');
            window.location.href = 'dashboard.html';
            return;
        }

        // Fallback local storage login
        const users = JSON.parse(localStorage.getItem('conceptUsers') || '[]');
        const foundUser = users.find(u => u.username === user && u.password === pass);
        if (!foundUser) {
            errorDiv.textContent = 'Invalid username or password.';
            return;
        }
        // Always keep active user so Profile page can load student details.
        localStorage.setItem('conceptUser', user);
        localStorage.setItem('conceptRememberMe', remember.checked ? 'true' : 'false');
        window.location.href = 'dashboard.html';
    });

    // Signup form
    const signupUsername = $('signupUsername');
    const signupEmail = $('signupEmail');
    const signupPassword = $('signupPassword');
    const confirmPassword = $('confirmPassword');
    const signupError = $('signupError');
    const toggleSignupPassword = $('toggleSignupPassword');
    const toggleConfirmPassword = $('toggleConfirmPassword');

    // toggle password visibility for signup
    toggleSignupPassword.addEventListener('click', () => {
        if (signupPassword.type === 'password') {
            signupPassword.type = 'text';
            toggleSignupPassword.textContent = 'Hide';
        } else {
            signupPassword.type = 'password';
            toggleSignupPassword.textContent = 'Show';
        }
    });

    toggleConfirmPassword.addEventListener('click', () => {
        if (confirmPassword.type === 'password') {
            confirmPassword.type = 'text';
            toggleConfirmPassword.textContent = 'Hide';
        } else {
            confirmPassword.type = 'password';
            toggleConfirmPassword.textContent = 'Show';
        }
    });

    signupForm.addEventListener('submit', async e => {
        e.preventDefault();
        const user = signupUsername.value.trim();
        const email = signupEmail.value.trim();
        const pass = signupPassword.value.trim();
        const confirm = confirmPassword.value.trim();

        if (user === '' || email === '' || pass === '' || confirm === '') {
            signupError.textContent = 'All fields are required.';
            return;
        }
        if (pass !== confirm) {
            signupError.textContent = 'Passwords do not match.';
            return;
        }
        if (pass.length < 6) {
            signupError.textContent = 'Password must be at least 6 characters.';
            return;
        }

        const firebaseSignupResult = await saveSignupUserToFirebase(user, email);
        if (firebaseSignupResult && firebaseSignupResult.exists) {
            signupError.textContent = 'Username already exists.';
            return;
        }
        if (firebaseSignupResult) {
            window.location.href = 'index.html';
            return;
        }

        const apiResult = await signupViaAPI(user, email, pass);
        if (apiResult) {
            // After signup, go to login instead of auto-login
            window.location.href = 'index.html';
            return;
        }

        // Fallback local storage signup
        const users = JSON.parse(localStorage.getItem('conceptUsers') || '[]');
        if (users.find(u => u.username === user)) {
            signupError.textContent = 'Username already exists.';
            return;
        }

        users.push({ username: user, email: email, password: pass });
        localStorage.setItem('conceptUsers', JSON.stringify(users));

        // After local fallback signup, go to login page
        window.location.href = 'index.html';
    });
}

/* dark/light mode and logout */
function setupDarkLogout(toggleId, logoutIds) {
    const darkToggle = $(toggleId);
    const logoutButtons = document.querySelectorAll(logoutIds);
    darkToggle && darkToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        darkToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
    });
    logoutButtons.forEach(btn => btn.addEventListener('click', () => {
        localStorage.removeItem('conceptUser');
        window.location.href = 'index.html';
    }));
}
// initialize dark/logout for pages that include the elements
if (document.body.contains($('darkModeToggle')) || document.body.contains($('logoutBtn2'))) {
    setupDarkLogout('darkModeToggle', '#logoutBtn, #logoutBtn2');
}
if (document.body.contains($('darkModeToggle2')) || document.body.contains($('logoutBtn3'))) {
    setupDarkLogout('darkModeToggle2', '#logoutBtn3');
}

/* search and display terms on dashboard */
if (document.body.contains($('searchInput'))) {
    (async () => {
        await fetchTermsFromAPI();

        const searchInput = $('searchInput');
        const clearBtn = $('clearSearch');
        const searchResults = $('searchResults');
    const categoriesGallery = document.querySelector('.categories-gallery');
    const allTermsSection = $('allTermsSection');
    const allTermsContainer = $('allTermsContainer');
    const filterButtons = document.querySelectorAll('.filter-btn');

    let selectedCategory = 'all';

    function renderResults(list) {
        searchResults.innerHTML = '';
        if (list.length === 0) {
            searchResults.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 30px; color: #7f8c8d;">No terms found. Try a different search or category.</p>';
            searchResults.style.display = 'grid';
            return;
        }
        list.forEach(t => {
            const card = document.createElement('div');
            card.className = 'card term-card';
            card.innerHTML = `
                <div class="badge">${t.category}</div>
                <h3>${t.name}</h3>
                <div class="explanation-buttons">
                    <button class="btn explanation-btn active" data-mode="normal">📘 Normal Explanation</button>
                    <button class="btn explanation-btn" data-mode="simple">🧠 Explain Simply</button>
                </div>
                <div class="explanation-container">
                    <div class="explanation normal-explanation active">
                        <h4>Normal Definition</h4>
                        <p>${t.detailed}</p>
                    </div>
                    <div class="explanation simple-explanation">
                        <h4>🧠 Explain Like I'm 10</h4>
                        <p>${t.simple}</p>
                        <div class="real-life-example">
                            <h5>Real-Life Example:</h5>
                            <p>${t.example}</p>
                        </div>
                    </div>
                </div>
            `;
            // Add event listeners for toggle buttons
            const buttons = card.querySelectorAll('.explanation-btn');
            const explanations = card.querySelectorAll('.explanation');
            buttons.forEach(btn => {
                btn.addEventListener('click', () => {
                    // Remove active class from all buttons
                    buttons.forEach(b => b.classList.remove('active'));
                    // Add active to clicked button
                    btn.classList.add('active');
                    // Hide all explanations
                    explanations.forEach(exp => exp.classList.remove('active'));
                    // Show the corresponding explanation
                    const mode = btn.dataset.mode;
                    card.querySelector(`.${mode}-explanation`).classList.add('active');
                });
            });
            searchResults.appendChild(card);
        });
        searchResults.style.display = 'grid';
    }

    function filterAndSearch() {
        let query = searchInput.value.toLowerCase().trim();
        
        // Filter by category first
        let filtered = getConceptTerms();
        if (selectedCategory !== 'all') {
            filtered = filtered.filter(t => t.category === selectedCategory);
        }

        // Then filter by search query
        if (query !== '') {
            filtered = filtered.filter(t =>
                (t.name.toLowerCase().includes(query) || 
                 t.simple.toLowerCase().includes(query) ||
                 t.detailed.toLowerCase().includes(query))
            );
            // Hide main content and show search results
            if (categoriesGallery) categoriesGallery.style.display = 'none';
            if (allTermsSection) allTermsSection.style.display = 'none';
            renderResults(filtered);
        } else if (selectedCategory !== 'all') {
            // Show results if category is selected but no search query
            if (categoriesGallery) categoriesGallery.style.display = 'none';
            if (allTermsSection) {
                // On categories page, filter the all terms section
                allTermsSection.style.display = 'block';
                renderAllTerms(filtered, allTermsContainer);
            } else {
                // On dashboard, show search results
                renderResults(filtered);
            }
        } else {
            // Show main content if no search and no category filter
            if (categoriesGallery) categoriesGallery.style.display = 'grid';
            if (allTermsSection) allTermsSection.style.display = 'block';
            searchResults.style.display = 'none';
        }
    }

    function refreshVisibleContent() {
        if (searchInput.value.trim() || selectedCategory !== 'all') {
            filterAndSearch();
            return;
        }

        if (categoriesGallery) categoriesGallery.style.display = 'grid';
        if (allTermsSection) allTermsSection.style.display = 'block';
        searchResults.style.display = 'none';
    }
    refreshVisibleContent();

    // Setup category filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update active state
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update selected category
            selectedCategory = btn.dataset.filter;

            // Trigger search/filter
            filterAndSearch();
        });
    });

    searchInput.addEventListener('input', filterAndSearch);
    clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        selectedCategory = 'all';
        filterButtons.forEach(b => b.classList.remove('active'));
        if (filterButtons[0]) {
            filterButtons[0].classList.add('active');
        }
        if (categoriesGallery) categoriesGallery.style.display = 'grid';
        if (allTermsSection) allTermsSection.style.display = 'block';
        searchResults.style.display = 'none';
    });

})();
}

/* display all terms on categories page */
if (document.body.contains($('allTermsContainer'))) {
    (async () => {
        await fetchTermsFromAPI();

        const allTermsContainer = $('allTermsContainer');
        const filterButtons = document.querySelectorAll('.filter-btn');

        let selectedCategory = 'all';

        function renderAllTerms(list, container = allTermsContainer) {
            container.innerHTML = '';
            if (list.length === 0) {
                container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 30px; color: #7f8c8d;">No terms found in this category.</p>';
                return;
            }
            list.forEach(t => {
                const card = document.createElement('div');
                card.className = 'card term-card';
                card.innerHTML = `
                    <div class="badge">${t.category}</div>
                    <h3>${t.name}</h3>
                    <div class="explanation-buttons">
                        <button class="btn explanation-btn active" data-mode="normal">📘 Normal Explanation</button>
                        <button class="btn explanation-btn" data-mode="simple">🧠 Explain Simply</button>
                    </div>
                    <div class="explanation-container">
                        <div class="explanation normal-explanation active">
                            <h4>Normal Definition</h4>
                            <p>${t.detailed}</p>
                        </div>
                        <div class="explanation simple-explanation">
                            <h4>🧠 Explain Like I'm 10</h4>
                            <p>${t.simple}</p>
                            <div class="real-life-example">
                                <h5>Real-Life Example:</h5>
                                <p>${t.example}</p>
                            </div>
                        </div>
                    </div>
                `;
                // Add event listeners for toggle buttons
                const buttons = card.querySelectorAll('.explanation-btn');
                const explanations = card.querySelectorAll('.explanation');
                buttons.forEach(btn => {
                    btn.addEventListener('click', () => {
                        // Remove active class from all buttons
                        buttons.forEach(b => b.classList.remove('active'));
                        // Add active to clicked button
                        btn.classList.add('active');
                        // Hide all explanations
                        explanations.forEach(exp => exp.classList.remove('active'));
                        // Show the corresponding explanation
                        const mode = btn.dataset.mode;
                        card.querySelector(`.${mode}-explanation`).classList.add('active');
                    });
                });
                container.appendChild(card);
            });
        }

        function filterTerms() {
            let filtered = getConceptTerms();
            if (selectedCategory !== 'all') {
                filtered = filtered.filter(t => t.category === selectedCategory);
            }
            renderAllTerms(filtered);
        }

        // Initial render of all terms
        renderAllTerms(getConceptTerms());

        // Setup category filter buttons
        filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Update active state
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Update selected category
                selectedCategory = btn.dataset.filter;

                // Filter terms
                filterTerms();
            });
        });
    })();
}

/* quiz logic */
if (document.body.contains($('quizContainer'))) {
    (async () => {
        await fetchTermsFromAPI();

        const qBox = $('questionBox');
        const oBox = $('optionsBox');
        const timerDiv = $('timer');
    const scoreDiv = $('scoreBox');
    const restartBtn = $('restartBtn');
    const scoreDisplay = $('scoreDisplay');
    const progressDisplay = $('progressDisplay');
    const percentageDisplay = $('percentageDisplay');

    let quizQuestions = [];
    let current = 0;
    let score = 0;
    let countdown;
    const totalTime = 15;

    function shuffle(a) { return a.sort(() => Math.random() - 0.5); }

    function updateScoreboard() {
        const totalQuestions = quizQuestions.length;
        const percent = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
        progressDisplay.textContent = `${current}/${totalQuestions}`;
        scoreDisplay.textContent = score;
        percentageDisplay.textContent = `${percent}%`;
    }

    function prepareQuestions() {
        const currentTerms = getConceptTerms();

        if (currentTerms.length === 0) {
            qBox.textContent = 'No quiz data is available right now.';
            oBox.innerHTML = '';
            return;
        }

        // generate at least 20 MCQs from terms
        const pool = [];
        currentTerms.forEach(t => {
            pool.push({
                question: `What is the simple definition of "${t.name}"?`,
                correct: t.simple,
                options: shuffle([t.simple, ...shuffle(currentTerms.filter(x => x !== t).slice(0,3).map(x=>x.simple))])
            });
        });
        // duplicate until 20
        while (pool.length < 20) {
            const t = currentTerms[Math.floor(Math.random()*currentTerms.length)];
            pool.push({
                question: `What is the simple definition of "${t.name}"?`,
                correct: t.simple,
                options: shuffle([t.simple, ...shuffle(currentTerms.filter(x => x !== t).slice(0,3).map(x=>x.simple))])
            });
        }
        quizQuestions = shuffle(pool).slice(0,20);
        updateScoreboard();
    }

    function showQuestion() {
        if (current >= quizQuestions.length) {
            finishQuiz();
            return;
        }
        const q = quizQuestions[current];
        qBox.textContent = q.question;
        oBox.innerHTML = '';
        q.options.forEach(opt => {
            const div = document.createElement('div');
            div.className = 'option';
            div.textContent = opt;
            div.addEventListener('click', () => selectOption(div, q.correct));
            oBox.appendChild(div);
        });
        startTimer();
    }

    function selectOption(element, correct) {
        stopTimer();
        if (element.textContent === correct) {
            element.classList.add('correct');
            score++;
        } else {
            element.classList.add('wrong');
            // mark the correct one
            Array.from(oBox.children).forEach(c => {
                if (c.textContent === correct) c.classList.add('correct');
            });
        }
        updateScoreboard();
        setTimeout(() => {
            current++;
            updateScoreboard();
            showQuestion();
        }, 1000);
    }

    function startTimer() {
        let timeLeft = totalTime;
        timerDiv.textContent = `Time: ${timeLeft}s`;
        countdown = setInterval(() => {
            timeLeft--;
            timerDiv.textContent = `Time: ${timeLeft}s`;
            if (timeLeft <= 0) {
                clearInterval(countdown);
                // reveal correct
                Array.from(oBox.children).forEach(c => {
                    if (c.textContent === quizQuestions[current].correct) c.classList.add('correct');
                });
                setTimeout(() => {
                    current++;
                    updateScoreboard();
                    showQuestion();
                }, 1000);
            }
        }, 1000);
    }

    function stopTimer() {
        clearInterval(countdown);
    }

    function finishQuiz() {
        qBox.innerHTML = `Quiz finished! Your score: ${score}/${quizQuestions.length}`;
        oBox.innerHTML = '';
        timerDiv.textContent = '';
        const percent = Math.round((score/quizQuestions.length)*100);
        scoreDiv.innerHTML = `<p>Percentage: ${percent}%</p><p>${performanceMessage(percent)}</p>`;
        restartBtn.style.display = 'inline-block';
    }

    function performanceMessage(p) {
        if (p >= 80) return 'Excellent!';
        if (p >= 50) return 'Good job!';
        return 'Keep practicing.';
    }

    restartBtn.addEventListener('click', () => {
        current = 0;
        score = 0;
        scoreDiv.textContent = '';
        restartBtn.style.display = 'none';
        prepareQuestions();
        showQuestion();
    });

    // init
    prepareQuestions();
    showQuestion();
})();
}

// optional: voice search for dashboard
if (window.SpeechRecognition && document.body.contains($('searchInput'))) {
    const recognition = new window.SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    const micBtn = document.createElement('button');
    micBtn.textContent = '🎤';
    micBtn.className = 'btn small';
    $('searchInput').parentElement.appendChild(micBtn);
    micBtn.addEventListener('click', () => {
        recognition.start();
    });
    recognition.addEventListener('result', e => {
        const speech = e.results[0][0].transcript;
        $('searchInput').value = speech;
        $('searchInput').dispatchEvent(new Event('input'));
    });
}

// profile page handling
if (document.body.contains($('profileForm'))) {
    const profileForm = $('profileForm');
    const profileDisplay = $('profileDisplay');
    const editBtn = $('editBtn');
    const cancelBtn = $('cancelBtn');
    const msg = $('profileMessage');
    const statusMsg = $('statusMessage');

    const currentUser = localStorage.getItem('conceptUser');
    if (!currentUser) {
        // not logged in
        window.location.href = 'index.html';
    }

    const users = JSON.parse(localStorage.getItem('conceptUsers') || '[]');
    const userInfo = users.find(u => u.username === currentUser);
    const usernameFallback = currentUser || '(Not set)';

    // Load existing profile data
    const loadProfile = async () => {
        const firebaseProfile = await fetchProfileFromFirebase(currentUser);
        const apiProfile = firebaseProfile ? null : await fetchProfileFromAPI(currentUser);
        
        let displayData = {};
        let formData = {};

        if (firebaseProfile) {
            displayData = {
                fullName: firebaseProfile.firstName && firebaseProfile.lastName
                    ? `${firebaseProfile.firstName} ${firebaseProfile.lastName}`
                    : usernameFallback,
                email: firebaseProfile.email || (userInfo ? userInfo.email : '(Not set)'),
                school: firebaseProfile.school || '(Not set)',
                grade: firebaseProfile.grade || '(Not set)',
                bio: firebaseProfile.bio || '(Not set)',
                courses: Array.isArray(firebaseProfile.enrolledCourses) && firebaseProfile.enrolledCourses.length > 0
                    ? firebaseProfile.enrolledCourses.join(', ')
                    : '(Not enrolled)'
            };

            formData = {
                firstName: firebaseProfile.firstName || '',
                lastName: firebaseProfile.lastName || '',
                email: firebaseProfile.email || (userInfo ? userInfo.email : ''),
                school: firebaseProfile.school || '',
                grade: firebaseProfile.grade || '',
                bio: firebaseProfile.bio || '',
                courses: Array.isArray(firebaseProfile.enrolledCourses)
                    ? firebaseProfile.enrolledCourses.join(', ')
                    : ''
            };
        } else if (apiProfile && apiProfile.profile) {
            // Use API profile data
            const profile = apiProfile.profile;
            displayData = {
                fullName: profile.firstName && profile.lastName
                    ? `${profile.firstName} ${profile.lastName}`
                    : usernameFallback,
                email: apiProfile.email || '(Not set)',
                school: profile.school || '(Not set)',
                grade: profile.grade || '(Not set)',
                bio: profile.bio || '(Not set)',
                courses: profile.enrolledCourses && Array.isArray(profile.enrolledCourses) && profile.enrolledCourses.length > 0
                    ? profile.enrolledCourses.join(', ')
                    : '(Not enrolled)'
            };

            formData = {
                firstName: profile.firstName || '',
                lastName: profile.lastName || '',
                email: apiProfile.email || '',
                school: profile.school || '',
                grade: profile.grade || '',
                bio: profile.bio || '',
                courses: profile.enrolledCourses && Array.isArray(profile.enrolledCourses)
                    ? profile.enrolledCourses.join(', ')
                    : ''
            };
        } else {
            // Fallback to localStorage
            const savedProfile = JSON.parse(localStorage.getItem(`studentProfile_${currentUser}`) || '{}');
            const computedName = `${savedProfile.firstName || ''} ${savedProfile.lastName || ''}`.trim();
            displayData = {
                fullName: savedProfile.fullName || computedName || usernameFallback,
                email: savedProfile.email || (userInfo ? userInfo.email : '(Not set)'),
                school: savedProfile.school || '(Not set)',
                grade: savedProfile.grade || '(Not set)',
                bio: savedProfile.bio || '(Not set)',
                courses: savedProfile.courses || '(Not enrolled)'
            };

            formData = {
                firstName: savedProfile.firstName || '',
                lastName: savedProfile.lastName || '',
                email: savedProfile.email || (userInfo ? userInfo.email : ''),
                school: savedProfile.school || '',
                grade: savedProfile.grade || '',
                bio: savedProfile.bio || '',
                courses: savedProfile.courses || ''
            };
        }

        // Display profile info
        $('displayName').textContent = displayData.fullName;
        $('displayEmail').textContent = displayData.email;
        $('displaySchool').textContent = displayData.school;
        $('displayGrade').textContent = displayData.grade;
        $('displayBio').textContent = displayData.bio;
        $('displayCourses').textContent = displayData.courses;

        // Prefill form fields
        $('firstName').value = formData.firstName;
        $('lastName').value = formData.lastName;
        $('email').value = formData.email;
        $('school').value = formData.school;
        $('grade').value = formData.grade;
        $('bio').value = formData.bio;
        $('courses').value = formData.courses;
    };

    // Load on page load
    loadProfile();

    // Edit button - show form
    editBtn.addEventListener('click', () => {
        profileDisplay.style.display = 'none';
        $('editProfileForm').style.display = 'block';
    });

    // Cancel button - hide form
    cancelBtn.addEventListener('click', () => {
        loadProfile();
        profileDisplay.style.display = 'block';
        $('editProfileForm').style.display = 'none';
        msg.textContent = '';
    });

    // Form submit - save profile
    profileForm.addEventListener('submit', async e => {
        e.preventDefault();
        
        const firstName = $('firstName').value.trim();
        const lastName = $('lastName').value.trim();
        const email = $('email').value.trim();
        const school = $('school').value.trim();
        const grade = $('grade').value.trim();
        const bio = $('bio').value.trim();
        const coursesString = $('courses').value.trim();
        const enrolledCourses = coursesString ? coursesString.split(',').map(c => c.trim()) : [];

        if (!firstName || !lastName || !email) {
            msg.textContent = 'First name, last name, and email are required.';
            msg.style.color = '#d32f2f';
            return;
        }

        const profile = {
            firstName: firstName,
            lastName: lastName,
            email: email,
            school: school,
            grade: grade,
            bio: bio,
            enrolledCourses: enrolledCourses
        };

        const firebaseResult = await saveProfileToFirebase(currentUser, profile);
        if (firebaseResult) {
            msg.textContent = 'Profile saved successfully!';
            msg.style.color = '#4caf50';
        } else {
            const apiResult = await updateProfileViaAPI(currentUser, profile);
            if (apiResult) {
                msg.textContent = 'Profile saved successfully!';
                msg.style.color = '#4caf50';
            } else {
                const localProfile = {
                    firstName: firstName,
                    lastName: lastName,
                    email: email,
                    school: school,
                    grade: grade,
                    bio: bio,
                    courses: coursesString
                };
                localStorage.setItem(`studentProfile_${currentUser}`, JSON.stringify(localProfile));
                msg.textContent = 'Profile saved locally!';
                msg.style.color = '#4caf50';
            }
        }

        setTimeout(() => {
            loadProfile();
            profileDisplay.style.display = 'block';
            $('editProfileForm').style.display = 'none';
            msg.textContent = '';
        }, 1500);
    });
}

/* contact form logic */
if (document.body.contains($('contactForm'))) {
    const contactForm = $('contactForm');

    contactForm.addEventListener('submit', async e => {
        e.preventDefault();

        const contactData = {
            name: $('contactName').value.trim(),
            email: $('contactEmail').value.trim(),
            subject: $('contactSubject').value,
            message: $('contactMessage').value.trim()
        };

        if (!contactData.name || !contactData.email || !contactData.subject || !contactData.message) {
            alert('Please fill in all fields.');
            return;
        }

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(contactData.email)) {
            alert('Please enter a valid email address.');
            return;
        }

        const firebaseResult = await saveContactToFirebase(contactData);
        if (firebaseResult) {
            alert('Thank you for your message! We will get back to you soon.');
        } else {
            const response = await submitContactViaAPI(contactData);
            if (response) {
                alert('Thank you for your message! We will get back to you soon.');
            } else {
                alert('Could not send message right now. Please check your Firebase setup.');
                return;
            }
        }

        // Clear the form
        contactForm.reset();
    });
}
