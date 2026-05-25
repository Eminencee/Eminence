
document.addEventListener('DOMContentLoaded', () => {

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {

                entry.target.classList.remove('hidden');
                entry.target.classList.add('visible');
            } else {

                entry.target.classList.remove('visible');
                entry.target.classList.add('hidden');
            }
        });
    }, observerOptions);


    const achievementCard = document.getElementById('achievementCard');
    if (achievementCard) {
        observer.observe(achievementCard);
    }


    const clipItems = document.querySelectorAll('.clip-item');
    clipItems.forEach(item => {
        observer.observe(item);
    });




    const avatarImg = document.querySelector('.avatar');
    if (avatarImg) {
        avatarImg.addEventListener('error', function () {

            const glow = document.querySelector('.avatar-glow');
            if (glow) {
                glow.style.display = 'none';
            }
        });
    }


    const playBtn = document.getElementById('playBtn');
    const bgMusic = document.getElementById('bgMusic');
    const playIcon = document.getElementById('playIcon');
    const discIcon = document.getElementById('discIcon');
    const volumeSlider = document.getElementById('volumeSlider');
    const volumeIcon = document.getElementById('volumeIcon');

    if (playBtn && bgMusic) {

        bgMusic.volume = volumeSlider ? volumeSlider.value : 0.4;

        if (volumeSlider) {
            volumeSlider.addEventListener('input', (e) => {
                const vol = parseFloat(e.target.value);
                bgMusic.volume = vol;


                if (vol === 0) {
                    volumeIcon.className = 'fas fa-volume-mute';
                } else if (vol < 0.5) {
                    volumeIcon.className = 'fas fa-volume-down';
                } else {
                    volumeIcon.className = 'fas fa-volume-up';
                }
            });
        }


        const timeSlider = document.getElementById('timeSlider');
        const currentTimeDisplay = document.getElementById('currentTimeDisplay');
        const durationDisplay = document.getElementById('durationDisplay');

        const formatTime = (time) => {
            if (!Number.isFinite(time) || isNaN(time)) return "0:00";
            const min = Math.floor(time / 60);
            const sec = Math.floor(time % 60);
            return `${min}:${sec < 10 ? '0' : ''}${sec}`;
        };

        const updatePlayerUI = () => {
            if (bgMusic.duration && Number.isFinite(bgMusic.duration)) {
                timeSlider.max = bgMusic.duration;
                durationDisplay.textContent = formatTime(bgMusic.duration);
            }
            timeSlider.value = bgMusic.currentTime;
            currentTimeDisplay.textContent = formatTime(bgMusic.currentTime);
        };

        const initAudio = () => {
            updatePlayerUI();
        };

        bgMusic.addEventListener('loadedmetadata', initAudio);
        bgMusic.addEventListener('canplay', initAudio);


        bgMusic.addEventListener('error', () => {
            currentTimeDisplay.textContent = "ERR";
            durationDisplay.textContent = "No MP3";
        });

        bgMusic.addEventListener('timeupdate', updatePlayerUI);

        timeSlider.addEventListener('input', () => {
            bgMusic.currentTime = timeSlider.value;
            currentTimeDisplay.textContent = formatTime(timeSlider.value);
        });

        bgMusic.addEventListener('ended', () => {
            bgMusic.currentTime = 0;
            bgMusic.play();
        });

        playBtn.addEventListener('click', () => {
            if (bgMusic.error) {
                alert("يرجى التأكد من إضافة الأغنية باسم song.mp3 في المجلد.");
                return;
            }

            if (bgMusic.paused) {
                bgMusic.play();
                playIcon.classList.remove('fa-play');
                playIcon.classList.add('fa-pause');
                discIcon.classList.add('spin-animation');
            } else {
                bgMusic.pause();
                playIcon.classList.remove('fa-pause');
                playIcon.classList.add('fa-play');
                discIcon.classList.remove('spin-animation');
            }
        });
    }
});
