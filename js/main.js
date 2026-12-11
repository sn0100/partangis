document.addEventListener('DOMContentLoaded', () => {

    /* ============================================================
       KONFIGURASI UTAMA
       ============================================================ */
    const WA_NUMBER = "6282170626721"; // GANTI DENGAN NOMOR LEO
    const SENDER_NAME = "Leo";

    /* ============================================================
       0. AUDIO MANAGER (LAGU LATAR)
       ============================================================ */
    const bgmUltah = document.getElementById('bgmUltah');
    const bgmStarla = document.getElementById('bgmStarla');
    
    bgmUltah.volume = 0.5;
    bgmStarla.volume = 0;

    const playUltah = () => {
        bgmUltah.play().then(() => {
            document.removeEventListener('click', playUltah);
            document.removeEventListener('touchstart', playUltah);
        }).catch((e) => {
            console.log("Autoplay diblokir browser. Menunggu interaksi pengguna.");
        });
    };

    playUltah();
    document.addEventListener('click', playUltah);
    document.addEventListener('touchstart', playUltah);

    function switchToStarla() {
        document.removeEventListener('click', playUltah);
        document.removeEventListener('touchstart', playUltah);

        let fadeOutInterval = setInterval(() => {
            if (bgmUltah.volume > 0.05) {
                bgmUltah.volume -= 0.05;
            } else {
                bgmUltah.volume = 0;
                bgmUltah.pause();
                bgmUltah.currentTime = 0;
                clearInterval(fadeOutInterval);
            }
        }, 100);

        bgmStarla.currentTime = 0;
        bgmStarla.play().catch(e => console.log("Gagal memutar starla:", e));
        
        let fadeInInterval = setInterval(() => {
            if (bgmStarla.volume < 0.5) {
                bgmStarla.volume += 0.05;
            } else {
                bgmStarla.volume = 0.5;
                clearInterval(fadeInInterval);
            }
        }, 100);
    }

    /* ============================================================
       1. STAGE NAVIGATION
       ============================================================ */
    const coverStage = document.getElementById('coverStage');
    const contentStage = document.getElementById('contentStage');
    const openBtn = document.getElementById('openBtn');
    const backBtn = document.getElementById('backBtn');

    function switchStage(fromStage, toStage) {
        fromStage.classList.remove('active');
        setTimeout(() => {
            toStage.classList.add('active');
            if (toStage === contentStage) {
                toStage.scrollTop = 0;
                setTimeout(() => fireConfetti(40), 300);
            }
        }, 400);
    }
    openBtn.addEventListener('click', () => switchStage(coverStage, contentStage));
    backBtn.addEventListener('click', () => switchStage(contentStage, coverStage));

    /* ============================================================
       2. FLIP GALLERY CARDS (OTOMATIS SEMUA FOTO)
       ============================================================ */
    document.querySelectorAll('.gallery-card').forEach(card => {
        const caption = card.getAttribute('data-caption') || '';
        const captionEl = card.querySelector('.caption-text');
        if (captionEl) captionEl.textContent = caption;
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
            if (card.classList.contains('flipped')) fireConfetti(8, card.getBoundingClientRect());
        });
    });

    /* ============================================================
       3. TYPEWRITER CONFESSION
       ============================================================ */
    const confessionLock = document.getElementById('confessionLock');
    const openConfessionBtn = document.getElementById('openConfessionBtn');
    const confessionContent = document.getElementById('confessionContent');
    const typewriterContainer = document.getElementById('typewriterLines');
    const proposalSection = document.getElementById('proposalSection');

    const confessionLines = [
       { text: "Aku tak ingin hari ini menjelma beban, cukup resapi pelan-pelan, tanpa tergesa, biar setiap barisnya jatuh ringan di dada, laksana angin senja yang menyapa tanpa menuntut jawaban.", type: "normal" },
{ text: "Aku tak ingin hari ini menjelma beban, cukup resapi pelan-pelan, tanpa tergesa, biar setiap barisnya jatuh ringan di dada, laksana angin senja yang menyapa tanpa menuntut jawaban.", type: "normal" },
{ text: "Aku cuma ingin jujur, sebab rasa ini tak lagi sudi bersembunyi di balik sunyi, saat hati sudah terlalu letih berpura-pura tak peduli.", type: "normal" },
{ text: "Aku suka caramu merangkai cerita, menyukai senyummu yang meneduhkan, caramu tetap bertahan meski rintik air mata jatuh tanpa suara, dan caramu utuh menjadi dirimu sendiri.", type: "normal" },
{ text: "Jika kelak ada lelah yang terlalu berat kau pikul seorang diri, aku di sini—menjadi ruang teduh yang mendengar tanpa menghakimi, menjaga tiap kisahmu dengan tulus.", type: "normal" },
{ text: "Tanpa paksa, tanpa seutas pun tuntutan, cukup kau tahu di suatu sudut waktu, ada seseorang yang diam-diam memeluk bahagiamu dalam doa.", type: "normal" },
{ text: "Sungguh, ada kagum yang tumbuh diam-diam melihat caramu bertahan dan tetap lembut di tengah dunia yang tak selalu ramah—bagiku, keberadaanmu saja sudah menjadi hal indah yang patut disyukuri.", type: "normal" },
        { text: "Selamat ulang tahun, Sengg... Naolongan roaku tuho....", type: "highlight" }
    ];

    let typingStarted = false;
    let currentLineIndex = 0;

    function startTypewriter() {
        if (typingStarted) return;
        typingStarted = true;
        
        switchToStarla();
        
        confessionLock.style.display = 'none';
        confessionContent.classList.add('visible');
        setTimeout(() => fireConfetti(80), 200);
        typeNextLine();
    }

    function typeNextLine() {
        if (currentLineIndex >= confessionLines.length) {
            setTimeout(() => {
                proposalSection.classList.add('visible');
                proposalSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
                fireConfetti(30);
            }, 500);
            return;
        }
        const lineData = confessionLines[currentLineIndex];
        const lineEl = document.createElement('p');
        lineEl.className = 'tw-line' + (lineData.type === 'highlight' ? ' highlight' : '');
        typewriterContainer.appendChild(lineEl);
        const text = lineData.text;
        let charIndex = 0;
        const cursor = document.createElement('span');
        cursor.className = 'tw-cursor';
        lineEl.appendChild(cursor);

        const typeInterval = setInterval(() => {
            if (charIndex < text.length) {
                cursor.insertAdjacentText('beforebegin', text.charAt(charIndex));
                charIndex++;
            } else {
                clearInterval(typeInterval);
                cursor.remove();
                currentLineIndex++;
                setTimeout(typeNextLine, 350);
            }
        }, 28);
    }
    openConfessionBtn.addEventListener('click', startTypewriter);

    /* ============================================================
       4. TOMBOL "GAMAU" YANG SUPER TENGIL
       ============================================================ */
    const btnGamau = document.getElementById('btnGamau');
    const btnMau = document.getElementById('btnMau');
    const proposalButtons = document.getElementById('proposalButtons');
    let dodgeCount = 0;

    function dodgeButton() {
        dodgeCount++;

        const containerW = proposalButtons.offsetWidth;
        const containerH = proposalButtons.offsetHeight;
        const btnW = btnGamau.offsetWidth || 120;
        const btnH = btnGamau.offsetHeight || 50;

        const maxX = containerW - btnW - 10;
        const maxY = containerH - btnH - 10;

        const prevX = parseFloat(btnGamau.style.left) || 0;
        const prevY = parseFloat(btnGamau.style.top) || 0;

        const minDistance = 50;
        let newX, newY, tries = 0, valid = false;
        
        while (tries < 20) {
            newX = Math.max(10, Math.random() * maxX);
            newY = Math.max(10, Math.random() * maxY);
            const dist = Math.hypot(newX - prevX, newY - prevY);
            
            if (dist >= minDistance) { 
                valid = true; 
                break; 
            }
            tries++;
        }
        
        if (!valid) {
            newX = Math.random() * maxX;
            newY = Math.random() * maxY;
        }

        btnGamau.style.left = newX + 'px';
        btnGamau.style.top = newY + 'px';

        const rot = (Math.random() - 0.5) * 30;
        const scale = 0.85 + Math.random() * 0.3;
        btnGamau.style.transform = `rotate(${rot}deg) scale(${scale})`;

        fireConfetti(6);
    }

    btnGamau.addEventListener('mouseenter', dodgeButton);
    btnGamau.addEventListener('mousemove', dodgeButton);

    btnGamau.addEventListener('touchstart', (e) => {
        e.preventDefault();
        dodgeButton();
    }, { passive: false });

    btnGamau.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        dodgeButton();
    });

    btnMau.addEventListener('click', () => {
        proposalSection.style.display = 'none';
        const reasonForm = document.getElementById('reasonForm');
        reasonForm.classList.add('visible');
        reasonForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
        fireConfetti(60);
    });

    /* ============================================================
       5. FORM SUBMIT → GENERATE GAMBAR REKAP → WA
       ============================================================ */
    const theForm = document.getElementById('theForm');
    const reasonInput = document.getElementById('reasonInput');
    const sinceInput = document.getElementById('sinceInput');
    const likeInput = document.getElementById('likeInput');
    const formWarning = document.getElementById('formWarning');
    const reasonForm = document.getElementById('reasonForm');
    const resultSection = document.getElementById('resultSection');
    const resultCanvas = document.getElementById('resultCanvas');
    const waLink = document.getElementById('waLink');
    const downloadBtn = document.getElementById('downloadBtn');

    theForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const reason = reasonInput.value.trim();
        const since = sinceInput.value.trim();
        const like = likeInput.value.trim();

        if (!reason || !since || !like) {
            formWarning.style.display = 'block';
            fireConfetti(10);
            return;
        }
        formWarning.style.display = 'none';

        reasonForm.style.display = 'none';
        resultSection.classList.add('visible');

        const dataUrl = await generateResultImage(reason, since, like);

        const waMessage = encodeURIComponent(
            `Hai ${SENDER_NAME}... 🌷\n\n` +
            `Aku baru selesai baca semuanya. Terima kasih ya, sudah sejujur itu dan nggak maksa apa-apa. Aku benar-benar menghargai itu.\n\n` +
            `Dan... aku mau jawab di sini, biar nggak cuma lewat web. 💌\n\n` +
            `💖 Alasan aku menerima:\n"${reason}"\n\n` +
            `📅 Sejak kapan aku suka:\n"${since}"\n\n` +
            `✨ Yang paling aku suka dari kamu:\n"${like}"\n\n` +
            `Aku lampirkan juga gambar rekapnya ya, biar kamu simpan sebagai kenangan kecil dari hari ulang tahunku. 🤍\n\n` +
            `Selamat ya, ${SENDER_NAME}. Semoga kita sama-sama baik-baik aja. ✨`
        );
        waLink.href = `https://wa.me/${WA_NUMBER}?text=${waMessage}`;

        setTimeout(() => autoDownloadImage(dataUrl), 500);

        setTimeout(() => {
            resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            fireConfetti(100);
        }, 200);
    });

    /* ============================================================
       6. FUNGSI GENERATE GAMBAR REKAP (Canvas)
       ============================================================ */
    function loadImage(src) {
        return new Promise((resolve) => {
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = () => resolve(img);
            img.onerror = () => resolve(null);
            img.src = src;
        });
    }

    async function generateResultImage(reason, since, like) {
        const canvas = resultCanvas;
        const ctx = canvas.getContext('2d');
        const W = canvas.width;
        const H = canvas.height;

        const tiaraImg = await loadImage('assets/images/tiara7.jpg'); // Foto di Rekap pakai tiara7 (sama seperti cover)

        const bgGrad = ctx.createLinearGradient(0, 0, W, H);
        bgGrad.addColorStop(0, '#fff7f4');
        bgGrad.addColorStop(0.5, '#ffffff');
        bgGrad.addColorStop(1, '#f0f7fd');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, W, H);

        ctx.strokeStyle = 'rgba(240, 122, 106, 0.4)';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, W - 36, H - 36);
        ctx.strokeStyle = 'rgba(240, 122, 106, 0.15)';
        ctx.lineWidth = 2;
        ctx.strokeRect(30, 30, W - 60, H - 60);

        drawSparkle(ctx, 70, 80, 20, '#F4A698');
        drawSparkle(ctx, W - 70, 80, 14, '#A3C4DB');
        drawSparkle(ctx, 60, H - 80, 14, '#D8B4E2');
        drawSparkle(ctx, W - 60, H - 80, 20, '#F4A698');

        const photoSize = 150;
        const photoX = W / 2;
        const photoY = 150;

        ctx.beginPath();
        ctx.arc(photoX, photoY, photoSize / 2 + 8, 0, Math.PI * 2);
        ctx.fillStyle = '#F4A698';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(photoX, photoY, photoSize / 2 + 3, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();

        ctx.save();
        ctx.beginPath();
        ctx.arc(photoX, photoY, photoSize / 2, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();

        if (tiaraImg) {
            const scale = Math.max(photoSize / tiaraImg.width, photoSize / tiaraImg.height);
            const dw = tiaraImg.width * scale;
            const dh = tiaraImg.height * scale;
            const dx = photoX - dw / 2;
            const dy = photoY - dh / 2 - (dh - photoSize) * 0.25;
            ctx.drawImage(tiaraImg, dx, dy, dw, dh);
        } else {
            const fallback = ctx.createLinearGradient(photoX - photoSize/2, photoY - photoSize/2, photoX + photoSize/2, photoY + photoSize/2);
            fallback.addColorStop(0, '#F4A698');
            fallback.addColorStop(1, '#A3C4DB');
            ctx.fillStyle = fallback;
            ctx.fillRect(photoX - photoSize/2, photoY - photoSize/2, photoSize, photoSize);
        }
        ctx.restore();

        ctx.textAlign = 'center';
        ctx.fillStyle = '#F07A6A';
        ctx.font = 'italic 20px Georgia, serif';
        ctx.fillText('— Rekap Perasaan —', W / 2, 265);

        ctx.fillStyle = '#333';
        ctx.font = 'bold 32px Georgia, serif';
        ctx.fillText('Tiara Fitri Damayanti', W / 2, 305);

        ctx.fillStyle = '#82B1D8';
        ctx.font = 'italic 19px Georgia, serif';
        ctx.fillText(`untuk ${SENDER_NAME} Sn`, W / 2, 335);

        ctx.strokeStyle = 'rgba(240, 122, 106, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(120, 358);
        ctx.lineTo(W - 120, 358);
        ctx.stroke();

        let y = 400;
        y = drawSectionBox(ctx, W, y, '💖', 'Alasan Menerima', reason);
        y = drawSectionBox(ctx, W, y, '📅', 'Sejak Kapan Suka', since);
        y = drawSectionBox(ctx, W, y, '✨', `Yang Paling Disuka dari ${SENDER_NAME}`, like);

        ctx.textAlign = 'center';
        ctx.fillStyle = '#F07A6A';
        ctx.font = 'italic 32px "Great Vibes", cursive, Georgia, serif';
        ctx.fillText(`Happy Birthday, Tiara 🤍`, W / 2, H - 75);

        ctx.fillStyle = '#999';
        ctx.font = '13px Georgia, serif';
        ctx.fillText(
            `Dari ${SENDER_NAME} • ` + new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
            W / 2, H - 42
        );

        return canvas.toDataURL('image/png');
    }

    function drawSectionBox(ctx, W, startY, emoji, label, text) {
        const padding = 60;
        const boxPadding = 22;
        const maxWidth = W - padding * 2 - boxPadding * 2;

        ctx.font = '18px Georgia, serif';
        const lines = wrapText(ctx, text, maxWidth);
        const lineHeight = 26;
        const textHeight = lines.length * lineHeight;
        const boxHeight = boxPadding * 2 + 30 + textHeight;

        const boxX = padding;
        const boxY = startY;
        ctx.save();
        roundRect(ctx, boxX, boxY, W - padding * 2, boxHeight, 16);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(240, 122, 106, 0.25)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();

        ctx.textAlign = 'left';
        ctx.font = '22px Georgia, serif';
        ctx.fillStyle = '#F07A6A';
        ctx.fillText(emoji + '  ' + label, boxX + boxPadding, boxY + boxPadding + 8);

        ctx.strokeStyle = 'rgba(240, 122, 106, 0.3)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(boxX + boxPadding, boxY + boxPadding + 22);
        ctx.lineTo(boxX + boxPadding + 60, boxY + boxPadding + 22);
        ctx.stroke();

        ctx.font = '18px Georgia, serif';
        ctx.fillStyle = '#555';
        let ty = boxY + boxPadding + 50;
        lines.forEach(line => {
            ctx.fillText(line, boxX + boxPadding, ty);
            ty += lineHeight;
        });

        return boxY + boxHeight + 26;
    }

    function roundRect(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
    }

    function wrapText(ctx, text, maxWidth) {
        const words = text.split(' ');
        const lines = [];
        let current = '';
        words.forEach(word => {
            const test = current ? current + ' ' + word : word;
            if (ctx.measureText(test).width > maxWidth && current) {
                lines.push(current);
                current = word;
            } else {
                current = test;
            }
        });
        if (current) lines.push(current);
        return lines;
    }

    function drawSparkle(ctx, cx, cy, r, color) {
        ctx.save();
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r);
        ctx.quadraticCurveTo(cx + r * 0.2, cy - r * 0.2, cx + r, cy);
        ctx.quadraticCurveTo(cx + r * 0.2, cy + r * 0.2, cx, cy + r);
        ctx.quadraticCurveTo(cx - r * 0.2, cy + r * 0.2, cx - r, cy);
        ctx.quadraticCurveTo(cx - r * 0.2, cy - r * 0.2, cx, cy - r);
        ctx.fill();
        ctx.restore();
    }

    /* ============================================================
       7. AUTO-DOWNLOAD GAMBAR
       ============================================================ */
    function autoDownloadImage(dataUrl) {
        const link = document.createElement('a');
        link.download = 'Rekap-Perasaan-Tiara-' + Date.now() + '.png';
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    downloadBtn.addEventListener('click', () => {
        const dataUrl = resultCanvas.toDataURL('image/png');
        autoDownloadImage(dataUrl);
        fireConfetti(20);
    });

    /* ============================================================
       8. CONFETTI ENGINE
       ============================================================ */
    const canvas = document.getElementById('confettiCanvas');
    const ctx2 = canvas.getContext('2d');
    let particles = [];
    let animationId = null;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const pastelColors = ['#F4A698', '#F07A6A', '#F5E6D3', '#A3C4DB', '#D8B4E2', '#82B1D8', '#FFD6A5', '#FDCFDF'];

    function createParticle(x, y) {
        const size = Math.random() * 8 + 4;
        return {
            x, y,
            vx: (Math.random() - 0.5) * 8,
            vy: (Math.random() - 0.7) * 10 - 2,
            gravity: 0.15 + Math.random() * 0.1,
            size,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.3,
            color: pastelColors[Math.floor(Math.random() * pastelColors.length)],
            shape: Math.random() > 0.5 ? 'circle' : 'star',
            life: 1,
            decay: 0.008 + Math.random() * 0.006
        };
    }

    function drawStarShape(c, cx, cy, spikes, outerR, innerR) {
        let rot = Math.PI / 2 * 3;
        const step = Math.PI / spikes;
        c.beginPath();
        c.moveTo(cx, cy - outerR);
        for (let i = 0; i < spikes; i++) {
            c.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
            rot += step;
            c.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
            rot += step;
        }
        c.lineTo(cx, cy - outerR);
        c.closePath();
        c.fill();
    }

    function fireConfetti(count = 50, originRect = null) {
        let originX = canvas.width / 2;
        let originY = canvas.height / 2;
        if (originRect) {
            originX = originRect.left + originRect.width / 2;
            originY = originRect.top + originRect.height / 2;
        } else {
            originY = canvas.height * 0.3;
        }
        for (let i = 0; i < count; i++) {
            const p = createParticle(originX, originY);
            p.vx = (Math.random() - 0.5) * 10;
            p.vy = (Math.random() - 0.8) * 12;
            particles.push(p);
        }
        if (!animationId) animateConfetti();
    }

    function animateConfetti() {
        ctx2.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += p.gravity;
            p.vx *= 0.99;
            p.rotation += p.rotationSpeed;
            p.life -= p.decay;
            if (p.life <= 0 || p.y > canvas.height + 50) {
                particles.splice(i, 1);
                continue;
            }
            ctx2.save();
            ctx2.globalAlpha = Math.max(0, p.life);
            ctx2.translate(p.x, p.y);
            ctx2.rotate(p.rotation);
            ctx2.fillStyle = p.color;
            if (p.shape === 'circle') {
                ctx2.beginPath();
                ctx2.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                ctx2.fill();
            } else {
                drawStarShape(ctx2, 0, 0, 4, p.size, p.size / 2.5);
            }
            ctx2.restore();
        }
        if (particles.length > 0) {
            animationId = requestAnimationFrame(animateConfetti);
        } else {
            animationId = null;
            ctx2.clearRect(0, 0, canvas.width, canvas.height);
        }
    }

    setInterval(() => {
        if (contentStage.classList.contains('active') && particles.length < 20) {
            const x = Math.random() * canvas.width;
            const p = createParticle(x, -20);
            p.vy = 2 + Math.random() * 2;
            p.vx = (Math.random() - 0.5) * 2;
            p.decay = 0.004;
            p.size = Math.random() * 6 + 3;
            particles.push(p);
            if (!animationId) animateConfetti();
        }
    }, 2500);

});
