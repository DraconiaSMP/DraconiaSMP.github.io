// script.js

// No login/register functionality in this version.
window.addEventListener('DOMContentLoaded', () => {
    const playerListLink = document.getElementById('playerListLink');
    const playerList = document.querySelector('.player-list');
    const homeLink = document.getElementById('homeLink');

    const heroBtn = document.querySelector('.hero-button');
    const serverModal = document.getElementById('serverModal');
    const closeServerModal = document.getElementById('closeServerModal');
    const copyIpBtn = document.getElementById('copyIpBtn');

    if (playerListLink && playerList) {
        playerListLink.addEventListener('click', (e) => {
            e.preventDefault();
            playerList.style.display = (playerList.style.display === 'block') ? 'none' : 'block';
        });
    }

    if (homeLink && playerList) {
        homeLink.addEventListener('click', (e) => {
            e.preventDefault();
            playerList.style.display = 'none';
        });
    }

    if (heroBtn && serverModal) {
        heroBtn.addEventListener('click', (e) => {
            e.preventDefault();
            serverModal.classList.remove('hidden');
        });

        if (closeServerModal) {
            closeServerModal.addEventListener('click', () => {
                serverModal.classList.add('hidden');
            });
        }

        serverModal.addEventListener('click', (e) => {
            if (e.target === serverModal) serverModal.classList.add('hidden');
        });
    }

    if (copyIpBtn) {
        copyIpBtn.addEventListener('click', () => {
            const ip = document.getElementById('serverIp').value || '';
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(ip).then(() => {
                    const orig = copyIpBtn.textContent;
                    copyIpBtn.textContent = 'Copié !';
                    setTimeout(() => copyIpBtn.textContent = orig, 1500);
                });
            } else {
                const ta = document.createElement('textarea');
                ta.value = ip;
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
                const orig = copyIpBtn.textContent;
                copyIpBtn.textContent = 'Copié !';
                setTimeout(() => copyIpBtn.textContent = orig, 1500);
            }
        });
    }

    // YouTube modal
    const youtubeLink = document.getElementById('youtubeLink');
    const youtubeModal = document.getElementById('youtubeModal');
    const closeYoutubeModal = document.getElementById('closeYoutubeModal');
    const channelWhymycat = document.getElementById('channelWhymycat');
    const channelMrpinguin = document.getElementById('channelMrpinguin');

    if (youtubeLink && youtubeModal) {
        youtubeLink.addEventListener('click', (e) => {
            e.preventDefault();
            youtubeModal.classList.remove('hidden');
        });

        if (closeYoutubeModal) {
            closeYoutubeModal.addEventListener('click', () => {
                youtubeModal.classList.add('hidden');
            });
        }

        youtubeModal.addEventListener('click', (e) => {
            if (e.target === youtubeModal) youtubeModal.classList.add('hidden');
        });

        if (channelWhymycat) {
            channelWhymycat.addEventListener('click', () => {
                window.open('https://www.youtube.com/@WhymycatMC', '_blank');
                youtubeModal.classList.add('hidden');
            });
        }

        if (channelMrpinguin) {
            channelMrpinguin.addEventListener('click', () => {
                window.open('https://www.youtube.com/@MrPinguin8354/shorts', '_blank');
                youtubeModal.classList.add('hidden');
            });
        }
    }
});