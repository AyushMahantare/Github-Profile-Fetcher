const GITHUB_API_URL = 'https://api.github.com/users/';

const userInput = document.getElementById('userInput');
const searchBtn = document.getElementById('searchBtn');
const errorMsg = document.getElementById('errorMsg');
const profileContainer = document.getElementById('profileContainer');
const loadingSpinner = document.getElementById('loadingSpinner');

const avatar = document.getElementById('avatar');
const userName = document.getElementById('userName');
const userLogin = document.getElementById('userLogin');
const userBio = document.getElementById('userBio');
const locationText = document.getElementById('locationText');
const repoCount = document.getElementById('repoCount');
const followerCount = document.getElementById('followerCount');
const followingCount = document.getElementById('followingCount');
const createdAt = document.getElementById('createdAt');
const updatedAt = document.getElementById('updatedAt');
const githubLink = document.getElementById('githubLink');

searchBtn.addEventListener('click', fetchProfile);

userInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        fetchProfile();
    }
});

async function fetchProfile() {
    const username = userInput.value.trim();

    if (username === '') {
        showError('Please enter a GitHub username!');
        return;
    }

    hideError();
    showLoading(true);

    try {
        const response = await fetch(GITHUB_API_URL + username);

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('User not found!');
            }

            throw new Error('Failed to fetch data');
        }

        const userData = await response.json();

        displayProfile(userData);

    } catch (error) {
        showError(error.message);
    } finally {
        showLoading(false);
    }
}

function displayProfile(userData) {
    avatar.src = userData.avatar_url;
    avatar.alt = userData.login;

    userName.textContent = userData.name || userData.login;
    userLogin.textContent = '@' + userData.login;
    userBio.textContent = userData.bio || 'No bio provided';

    locationText.textContent =
        userData.location || 'Not provided';

    repoCount.textContent = userData.public_repos;
    followerCount.textContent = userData.followers;
    followingCount.textContent = userData.following;

    createdAt.textContent =
        new Date(userData.created_at).toLocaleDateString();

    updatedAt.textContent =
        new Date(userData.updated_at).toLocaleDateString();

    githubLink.href = userData.html_url;

    profileContainer.classList.remove('hidden');
}

function showError(message) {
    errorMsg.textContent = message;
    errorMsg.classList.add('show');
}

function hideError() {
    errorMsg.textContent = '';
    errorMsg.classList.remove('show');
}

function showLoading(show) {
    if (show) {
        loadingSpinner.classList.remove('hidden');
    } else {
        loadingSpinner.classList.add('hidden');
    }
}