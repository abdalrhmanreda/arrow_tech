import { db } from "../firebase-config.js";
import { collection, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// Basic Auth
const loginOverlay = document.getElementById('loginOverlay');
const adminPasswordInput = document.getElementById('adminPassword');
const loginBtn = document.getElementById('loginBtn');
const refreshBtn = document.getElementById('refreshBtn');

// Define loadData first so it can be used
async function loadData() {
    console.log("Loading data start...");
    try {
        await Promise.all([loadMessages(), loadSchedules(), loadApplications()]);
        console.log("All data loaded successfully");
    } catch (error) {
        console.error("Error loading data:", error);
    }
}

loginBtn.addEventListener('click', () => {
    login();
});

adminPasswordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') login();
});

function login() {
    if (adminPasswordInput.value === 'admin123') { // Simple password
        loginOverlay.classList.add('hidden');
        loadData();
    } else {
        alert('Incorrect Password');
    }
}

if (refreshBtn) {
    refreshBtn.addEventListener('click', loadData);
}

// Navigation
const navItems = document.querySelectorAll('.nav-item');
const tabContents = document.querySelectorAll('.tab-content');
const pageTitle = document.getElementById('pageTitle');

navItems.forEach(item => {
    item.addEventListener('click', () => {
        navItems.forEach(n => n.classList.remove('active'));
        item.classList.add('active');

        const tabId = item.getAttribute('data-tab');
        tabContents.forEach(tab => tab.classList.remove('active'));
        document.getElementById(`${tabId}Tab`).classList.add('active');

        pageTitle.textContent = item.textContent.trim();
    });
});

async function loadMessages() {
    const tableBody = document.querySelector('#messagesTable tbody');
    tableBody.innerHTML = '<tr><td colspan="6">Loading...</td></tr>';

    try {
        const q = query(collection(db, "messages"), orderBy("timestamp", "desc"));
        const querySnapshot = await getDocs(q);

        tableBody.innerHTML = '';
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            const date = data.timestamp ? data.timestamp.toDate().toLocaleString() : 'N/A';

            const row = `
                <tr>
                    <td>${date}</td>
                    <td>${data.name || '-'}</td>
                    <td>${data.email || '-'}</td>
                    <td>${data.service || '-'}</td>
                    <td>${data.message || '-'}</td>
                    <td><span class="status-new">${data.status || 'new'}</span></td>
                </tr>
            `;
            tableBody.innerHTML += row;
        });

        if (querySnapshot.empty) {
            tableBody.innerHTML = '<tr><td colspan="6">No messages found</td></tr>';
        }
    } catch (error) {
        console.error("Error loading messages:", error);
        tableBody.innerHTML = '<tr><td colspan="6">Error loading data</td></tr>';
    }
}

async function loadSchedules() {
    const tableBody = document.querySelector('#schedulesTable tbody');
    // Don't show loading here blindly to avoid flicker if invalid tab, but ok for now

    try {
        const q = query(collection(db, "schedules"), orderBy("timestamp", "desc"));
        const querySnapshot = await getDocs(q);

        tableBody.innerHTML = '';
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            const date = data.timestamp ? data.timestamp.toDate().toLocaleString() : 'N/A';

            const row = `
                <tr>
                    <td>${date}</td>
                    <td>${data.name || '-'}</td>
                    <td>${data.email || '-'}</td>
                    <td>${data.videoPlatform || '-'}</td>
                    <td><span class="status-new">${data.status || 'pending'}</span></td>
                </tr>
            `;
            tableBody.innerHTML += row;
        });

        if (querySnapshot.empty) {
            tableBody.innerHTML = '<tr><td colspan="5">No schedules found</td></tr>';
        }
    } catch (error) {
        console.error("Error loading schedules:", error);
        tableBody.innerHTML = '<tr><td colspan="5">Error loading data</td></tr>';
    }
}

async function loadApplications() {
    const tableBody = document.querySelector('#applicationsTable tbody');

    try {
        const q = query(collection(db, "applications"), orderBy("timestamp", "desc"));
        const querySnapshot = await getDocs(q);

        tableBody.innerHTML = '';
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            const date = data.timestamp ? data.timestamp.toDate().toLocaleString() : 'N/A';

            const row = `
                <tr>
                    <td>${date}</td>
                    <td>
                        <strong>${data.name || '-'}</strong><br>
                        <small>${data.email || ''}</small><br>
                        <small>${data.phone || ''}</small>
                    </td>
                    <td>${data.position || '-'}</td>
                    <td>${data.experience || '-'}</td>
                    <td>
                        <a href="${data.cvLink}" target="_blank" style="color: #0071E3;">View CV</a>
                        ${data.portfolioLink ? `<br><a href="${data.portfolioLink}" target="_blank" style="color: #64748B; font-size: 12px;">Portfolio</a>` : ''}
                    </td>
                </tr>
            `;
            tableBody.innerHTML += row;
        });

        if (querySnapshot.empty) {
            tableBody.innerHTML = '<tr><td colspan="5">No applications found</td></tr>';
        }
    } catch (error) {
        console.error("Error loading applications:", error);
        tableBody.innerHTML = '<tr><td colspan="5">Error loading data</td></tr>';
    }
}
