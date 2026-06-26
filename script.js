/* ============================================
   DEAR CHELLAME - BIRTHDAY WEBSITE
   Premium Emotional Digital Scrapbook
   JavaScript
   ============================================ */

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
    initIntroScreen();
    initScrollAnimations();
    initLetters();
    initHiddenHeart();
    initMusicButton();
    initBucketList();
});

/* ============================================
   INTRO SCREEN
   ============================================ */

function initIntroScreen() {
    const introScreen = document.getElementById('intro-screen');
    const introStars = document.getElementById('intro-stars');
    const introTyping = document.getElementById('intro-typing');
    const giftContainer = document.getElementById('gift-container');
    const giftBox = document.getElementById('gift-box');
    const floatingHearts = document.getElementById('floating-hearts');
    const mainContent = document.getElementById('main-content');
    
    // Create stars
    createStars(introStars, 100);
    
    // Typing lines
    const typingLines = [
        "Dear Chellame...",
        "Before you became my best friend...",
        "You were just another little girl sitting somewhere in my classroom...",
        "I never knew...",
        "You'd become one of the greatest blessings of my life."
    ];
    
    // Start typing animation
    typeLines(introTyping, typingLines, 0, function() {
        // Show gift box after typing completes
        setTimeout(function() {
            giftContainer.classList.add('visible');
        }, 500);
    });
    
    // Gift box click handler
    giftContainer.addEventListener('click', function() {
        if (giftContainer.classList.contains('opening')) return;
        
        giftContainer.classList.add('opening');
        
        // Create floating hearts
        for (let i = 0; i < 30; i++) {
            setTimeout(function() {
                createFloatingHeart(floatingHearts);
            }, i * 100);
        }
        
        // Transition to main content
        setTimeout(function() {
            introScreen.classList.add('fade-out');
            mainContent.classList.remove('hidden');
            
            setTimeout(function() {
                mainContent.classList.add('visible');
                introScreen.style.display = 'none';
                document.body.style.overflow = 'auto';
                
                // Initialize finale section
                initFinaleSection();
            }, 500);
        }, 1500);
    });
}

function createStars(container, count) {
    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = star.style.height = (Math.random() * 2 + 1) + 'px';
        star.style.setProperty('--duration', (Math.random() * 3 + 2) + 's');
        star.style.animationDelay = Math.random() * 3 + 's';
        container.appendChild(star);
    }
}

function typeLines(container, lines, index, callback) {
    if (index >= lines.length) {
        callback();
        return;
    }
    
    const line = document.createElement('div');
    line.className = 'typing-line typing';
    container.appendChild(line);
    
    let charIndex = 0;
    const text = lines[index];
    
    function typeChar() {
        if (charIndex < text.length) {
            line.textContent = text.substring(0, charIndex + 1);
            charIndex++;
            setTimeout(typeChar, 50 + Math.random() * 30);
        } else {
            line.classList.remove('typing');
            setTimeout(function() {
                typeLines(container, lines, index + 1, callback);
            }, 800);
        }
    }
    
    setTimeout(typeChar, 500);
}

function createFloatingHeart(container) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = '❤';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.bottom = '0';
    heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
    container.appendChild(heart);
    
    setTimeout(function() {
        heart.remove();
    }, 3000);
}

/* ============================================
   SCROLL ANIMATIONS
   ============================================ */

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-animate]');
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                // Optionally unobserve after animation
                // observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(function(el) {
        observer.observe(el);
    });
    
    // Add stagger delay to grouped elements
    const polaroids = document.querySelectorAll('.polaroid');
    polaroids.forEach(function(polaroid, index) {
        polaroid.style.transitionDelay = (index * 0.1) + 's';
    });
    
    const reasonCards = document.querySelectorAll('.reason-card');
    reasonCards.forEach(function(card, index) {
        card.style.transitionDelay = (index * 0.05) + 's';
    });
}

/* ============================================
   OPEN WHEN LETTERS
   ============================================ */

const letterContent = {
    happy: {
        title: "Open When You're Happy",
        body: `<p>My Dearest Chellame,</p>

<p>You're happy right now. I can feel it, even if I'm not there beside you. There's probably that beautiful smile on your face—the one that could light up the darkest room, the one that has been lighting up my life since we were little girls in LKG. And I just want you to know: your happiness is my happiness. It always has been. It always will be.</p>

<p>I'm writing this letter hoping you'll read it during one of those perfect moments. Maybe you just received good news. Maybe someone made you laugh until your stomach hurt. Maybe you're surrounded by people who love you, or maybe you're alone, savoring a quiet kind of joy that doesn't need an audience. Whatever it is, I hope you're letting yourself feel it fully. You deserve every ounce of happiness that comes your way.</p>

<p>Do you remember all those times in school when we'd burst out laughing over absolutely nothing? When the teacher would glare at us and we'd try to compose ourselves, only to catch each other's eyes and start all over again? Those moments were pure happiness. Uncomplicated, ridiculous, wonderful happiness. We didn't need reasons to be joyful back then. We just were. And I want that for you always—that ability to find joy in the smallest things, that capacity to laugh until you cry.</p>

<p>I know life gets complicated as we grow older. Happiness becomes something we chase rather than something we simply experience. We start attaching conditions to it: "I'll be happy when I get this job," or "I'll be happy when I achieve this goal." But here's what I've learned, Chellame: happiness isn't a destination. It's those tiny moments scattered throughout our days. It's a warm cup of chai on a cold morning. It's a song that takes you back to a memory. It's a text from someone who loves you. It's being alive and breathing and having people who care about you.</p>

<p>You have so much to be happy about, even on the hard days. You are loved—deeply, fiercely, unconditionally. You have a family that adores you. You have friends who would do anything for you. You have me, always and forever, no matter the distance or the time that passes between our conversations. You are talented, you are kind, you are beautiful inside and out. You are making your way through this world, one step at a time, and you're doing an incredible job.</p>

<p>So right now, in this happy moment, I want you to do something for me. I want you to take a deep breath and really soak it in. Don't let this feeling slip away without acknowledging it. Tell yourself: "I am happy. I deserve this happiness. This moment is mine." Let it fill you up. Let it become a memory you can return to when things get tough.</p>

<p>And remember: I'm celebrating with you. Wherever I am, whatever I'm doing, a part of me is always with you, cheering you on, loving you, grateful that you exist. Your happiness adds to the happiness of everyone who knows you. When you shine, we all feel warmer.</p>

<p>Keep being happy, my love. Keep smiling that smile. Keep laughing that laugh. Keep finding joy in the big things and the small things and everything in between. You make the world a brighter place just by being you.</p>

<p>I love you to the moon and back, today and every day.</p>`
    },
    sad: {
        title: "Open When You're Sad",
        body: `<p>My Dearest Chellame,</p>

<p>If you're reading this, your heart is heavy right now. And mine is heavy too, knowing that you're hurting. I wish I could be there beside you, holding your hand, letting you cry on my shoulder, doing everything in my power to take the pain away. But since I can't be there physically, I hope these words can wrap around you like a warm hug.</p>

<p>First, I want you to know that it's okay to be sad. It's okay to cry. It's okay to not be okay. You don't have to pretend to be strong right now. You don't have to put on a brave face or force a smile. Whatever you're feeling, let yourself feel it. Sadness isn't weakness—it's proof that you're human, that you care, that you have a heart big enough to hurt.</p>

<p>I don't know what's causing this sadness. Maybe something happened. Maybe you received bad news. Maybe you're missing someone, or mourning something, or just feeling that inexplicable heaviness that sometimes settles over us without warning. Whatever it is, I want you to know: you're not alone. Even if you feel alone right now, you're not. I'm with you. I've always been with you. And I always will be.</p>

<p>Remember all those times in school when one of us was upset? We'd find a quiet corner, and we'd just sit together. Sometimes we'd talk, sometimes we wouldn't. Sometimes just being near each other was enough. That's what I want you to feel right now—that sense of companionship, of having someone in your corner, of being understood without having to explain.</p>

<p>Sadness is temporary, Chellame. I know it doesn't feel that way right now. When you're in the middle of it, sadness feels like it's going to last forever. But it won't. I've watched you go through hard times before, and I've watched you come out the other side, stronger and braver than ever. You have survived every single bad day you've ever had. You have a 100% success rate. And you'll survive this one too.</p>

<p>While you're going through this, be gentle with yourself. Don't beat yourself up for feeling sad. Don't compare your struggles to others or tell yourself you should be handling this better. You're doing the best you can. That's all any of us can do. Take things one moment at a time. Breathe. Drink some water. Eat something, even if you don't feel like it. Let yourself rest. Let yourself be taken care of.</p>

<p>And when you're ready—not before, but when you're ready—reach out. Call me. Text me. I don't care what time it is. I don't care if you think it's not important enough. If you're sad, it's important. You are important. I want to hear from you. I want to listen. I want to help in whatever way I can, even if that's just sitting on the phone in silence while you cry.</p>

<p>Here's something I want you to remember: you are not defined by this sadness. You are not your bad days. You are the girl who lights up every room she enters. You are the friend who makes everyone feel special. You are kind, compassionate, resilient, and so, so strong—even when you don't feel strong. This moment of sadness is just that: a moment. It will pass. And when it does, you'll still be you, the beautiful, wonderful you that I love more than words can say.</p>

<p>So cry if you need to. Scream if you need to. Sleep it off if that's what helps. But don't forget that brighter days are coming. Don't forget that you are loved beyond measure. Don't forget that this sadness, no matter how overwhelming it feels right now, is not the end of your story.</p>

<p>I'm sending you all my love, all my strength, and the biggest virtual hug in the history of hugs. You're going to be okay. I promise. And I'll be right here, waiting for you on the other side.</p>`
    },
    miss: {
        title: "Open When You Miss Me",
        body: `<p>My Dearest Chellame,</p>

<p>So you're missing me, huh? Well, I miss you too. I miss you more than I could ever put into words, more than you could ever know. If missing someone were an Olympic sport, I'd have gold medals from every single day since we stopped seeing each other regularly.</p>

<p>I know the distance is hard. It's one of the hardest things we've ever had to deal with in our friendship. After years of seeing each other every day, sharing every lunch, passing notes in class, walking home together—suddenly, we're living separate lives in separate places. It's a kind of loss that not everyone understands. People think, "You can still call and text, what's the big deal?" But we know it's not the same. Nothing compares to being physically present with the person who makes you feel most at home.</p>

<p>When I miss you, I think about all our memories. I think about the last bench and all its secrets. I think about Annual Day, dancing in matching costumes, nervous and excited and so alive. I think about those endless conversations during lunch breaks, about the way we could communicate with just a look. I think about matching sarees at farewell, about being class leaders together, about being the notorious duo that everyone in school knew.</p>

<p>Sometimes, when I miss you really badly, I scroll through our old photos. I look at our younger selves, those innocent faces with no idea of how much life would change, but also no idea of how strong our bond would prove to be. Those photos remind me that what we have isn't just a regular friendship. It's something rare, something precious, something that has stood the test of time and distance.</p>

<p>Here's what I want you to know when you're missing me: the distance hasn't changed anything important. Yes, we can't see each other every day. Yes, phone calls and texts aren't the same as being together in person. But the love? The connection? The understanding we have of each other? That's all still there. It's as strong as it ever was, maybe even stronger. Distance has a way of showing us what truly matters, and you, my dear, truly matter.</p>

<p>I also want you to know that missing me means you're carrying me with you. It means our bond is alive, our memories are treasured, our friendship is real. Missing someone is hard, but it's also a privilege. It means you have someone worth missing. It means you've experienced a love worth longing for. Not everyone gets that.</p>

<p>So when you're missing me, here's what I want you to do. Close your eyes. Take a deep breath. And imagine I'm right there with you. Imagine we're sitting on our favorite bench, sharing lunch, laughing about something stupid. Imagine my voice, my laugh, my presence. I'm there with you in spirit, always. The physical distance is just geography. It has no power over what we have.</p>

<p>And remember: this distance is temporary. One day, we'll be together again. We'll hug so tight that we'll make up for all the hugs we've missed. We'll talk for hours, catching up on everything, falling back into our rhythm like no time has passed at all. We'll make new memories to add to our collection. We'll travel together, recreate our school photos, check off items on our bucket list. The future is full of possibilities, Chellame. And all of them include you and me, together.</p>

<p>Until then, carry me in your heart the way I carry you in mine. Know that whenever you're missing me, I'm probably missing you too, at that exact same moment, in some strange cosmic coincidence that proves we're connected beyond physical space.</p>

<p>I love you, I miss you, and I can't wait until we're together again.</p>`
    },
    hard: {
        title: "Open When Life Feels Hard",
        body: `<p>My Dearest Chellame,</p>

<p>Life is being difficult right now, isn't it? I can tell, because you've opened this letter. And if you're anything like me, you only turn to "emergency supplies" when things are truly tough. So here I am, your emergency supply, ready to remind you of some things you might have forgotten in the chaos of whatever you're going through.</p>

<p>First and foremost: you are so much stronger than you think you are. I know, I know—you've probably heard this a thousand times, and it probably feels hollow right now. But hear me out. Think about everything you've already survived. Think about every challenge you've faced, every obstacle you've overcome, every hard day that turned into a hard week that turned into a hard month—and here you are, still standing. You have a track record of surviving. You have evidence that you can make it through. This difficult time is just one more thing you're going to add to that list of things you conquered.</p>

<p>I wish I could make it easier for you. I wish I could wave a magic wand and take away whatever's troubling you. But I can't. What I can do is remind you that you don't have to carry this alone. Whatever you're going through, whatever is weighing on you, you can share it with me. That's what I'm here for. That's what I've always been here for. You don't have to protect me from your pain or pretend everything's fine. I can handle it. More importantly, I want to handle it with you.</p>

<p>Life has a way of throwing unexpected curveballs. Just when we think we have everything figured out, something comes along and shakes our foundation. But here's the thing: those shaky moments don't last forever. They feel eternal when you're in the middle of them, but they always, always pass. And when they do, you're left with wisdom you didn't have before, strength you didn't know you possessed, and a deeper appreciation for the good times.</p>

<p>I want you to think about the hardest thing you've ever been through before this. Remember how impossible it felt? Remember how you wondered if things would ever be okay again? And yet, here you are. You made it through. Time passed, wounds healed, and life went on. The same will happen with whatever you're facing now. I don't know the timeline. I don't know exactly how or when things will get better. But I know they will. They always do.</p>

<p>In the meantime, here's what I want you to focus on: taking care of yourself. When life is hard, we often forget to do the basics. We skip meals. We don't sleep. We push ourselves beyond our limits. Don't do that. Your body and mind need extra care right now, not less. Eat something nourishing. Drink water. Get some rest, even if you can't sleep properly. Take a shower. Step outside for fresh air. These small things might feel insignificant, but they add up. They're the foundation of survival.</p>

<p>Also, don't be afraid to ask for help. You don't have to be a hero. You don't have to prove anything to anyone. If you need support—whether it's emotional, practical, or just someone to distract you—reach out. Call your family. Call your friends. Call me. We're all here for you. We all want to help. Letting people in isn't a sign of weakness; it's a sign of wisdom.</p>

<p>And finally, remember this: you are not alone. You never have been, and you never will be. Even when it feels like the whole world is against you, there are people in your corner, people who love you unconditionally, people who are rooting for you every single day. I am one of those people. I have been since we were little girls, and I will be until the very end.</p>

<p>You're going to make it through this, Chellame. I believe in you with every fiber of my being. And when you come out the other side—because you will—I'll be right here, ready to celebrate your victory with you.</p>

<p>Stay strong. But also, let yourself be weak when you need to. Both are okay. Both are human. Both are you.</p>`
    },
    birthday: {
        title: "Open On Your Birthday",
        body: `<p>My Dearest Chellame,</p>

<p>HAPPY BIRTHDAY, my favourite girl in the whole wide world!</p>

<p>Can you believe another year has passed? It feels like just yesterday we were little kids, running around the school compound, blissfully unaware of how quickly time would fly. And now here we are, another year older, another year wiser, another year more grateful that fate put us in the same classroom all those years ago.</p>

<p>On your birthday, I always find myself getting emotional. Because birthdays aren't just about celebrating the day you were born—they're about celebrating who you are, everything you've become, and everything you mean to the people who love you. And you, my dear, mean the world to me. You mean more than I could ever express in a letter, more than any words in any language could capture.</p>

<p>Let me tell you about the person I see when I look at you. I see someone with a heart so big, it constantly amazes me. You care about everyone, sometimes to a fault. You put others before yourself. You go out of your way to make people feel special, to make them feel seen. That's rare, Chellame. In a world where people are often too caught up in themselves, you're out there spreading kindness like it costs nothing—because to you, it doesn't.</p>

<p>I see someone who is incredibly strong. You've faced challenges that would break most people, and you've come through them with grace. You don't always see your own strength, but I do. I see how you keep going even when you're tired. I see how you push through even when it would be easier to give up. I see a warrior, dressed in kindness, fighting battles most people don't even know about.</p>

<p>I see someone who is beautiful, inside and out. Your smile could light up the darkest room. Your laugh is one of my favorite sounds in the entire world. Your presence makes everything better. When you walk into a room, it's brighter. When you leave, there's a void. That's the impact you have, just by being you.</p>

<p>On this birthday, I have so many wishes for you. I wish you joy—the kind that bubbles up from inside, the kind that doesn't depend on external circumstances. I wish you peace—the kind that settles in your heart and stays there, even when life gets chaotic. I wish you love—not just romantic love, but love in all its forms, from family, from friends, from the universe itself.</p>

<p>I wish you adventures. I wish you experiences that take your breath away. I wish you moments that make you feel alive, truly alive, in ways you never expected. I wish you the courage to chase your dreams, the wisdom to know which dreams are worth chasing, and the faith to believe that everything will work out.</p>

<p>I wish you health. This one is so important to me, Chellame. I pray for your health more than you know. I want you to live a long, healthy, happy life. I want us to be old ladies together, sitting somewhere beautiful, still laughing at the same jokes, still finishing each other's sentences, still being the duo we've always been.</p>

<p>Most of all, I wish you the ability to see yourself the way I see you. Because if you could see yourself through my eyes, you'd never doubt your worth again. You'd know, without question, that you are extraordinary. You'd know that you are loved beyond measure. You'd know that your existence makes this world a better place.</p>

<p>Happy Birthday, my Chellame. Here's to another year of life, another year of growth, another year of memories. Here's to us, to our friendship, to everything we've been through and everything that's yet to come. Here's to you—the most wonderful person I've ever had the privilege of calling my best friend.</p>

<p>Celebrate yourself today. You deserve it more than anyone I know.</p>

<p>I love you to infinity and beyond.</p>`
    }
};

function initLetters() {
    const envelopes = document.querySelectorAll('.letter-envelope');
    const modal = document.getElementById('letter-modal');
    const closeBtn = modal.querySelector('.letter-close');
    const letterHeader = modal.querySelector('.letter-header');
    const letterBody = modal.querySelector('.letter-body');
    
    envelopes.forEach(function(envelope) {
        envelope.addEventListener('click', function() {
            const letterKey = this.getAttribute('data-letter');
            const content = letterContent[letterKey];
            
            if (content) {
                letterHeader.textContent = content.title;
                letterBody.innerHTML = content.body;
                modal.classList.add('open');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    closeBtn.addEventListener('click', closeLetter);
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeLetter();
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeLetter();
        }
    });
    
    function closeLetter() {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    }
}

/* ============================================
   HIDDEN HEART
   ============================================ */

function initHiddenHeart() {
    const heart = document.getElementById('hidden-heart');
    const modal = document.getElementById('heart-modal');
    const closeBtn = modal.querySelector('.heart-close');
    
    heart.addEventListener('click', function() {
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
    });
    
    closeBtn.addEventListener('click', closeHeart);
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeHeart();
        }
    });
    
    function closeHeart() {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    }
}

/* ============================================
   MUSIC BUTTON
   ============================================ */

function initMusicButton() {
    const button = document.getElementById('music-button');
    
    button.addEventListener('click', function() {
        // Replace this URL with the actual song link
        const songUrl = 'https://youtu.be/DScFlfN9vDk?si=ZgKyl0qY_h7E4_9Z';
        
        // For now, show a message
window.open(songUrl, '_blank');
           });
}

/* ============================================
   BUCKET LIST
   ============================================ */

function initBucketList() {
    const checkboxes = document.querySelectorAll('.bucket-item input');
    
    // Load saved state
    checkboxes.forEach(function(checkbox) {
        const saved = localStorage.getItem('bucket-' + checkbox.id);
        if (saved === 'true') {
            checkbox.checked = true;
        }
    });
    
    // Save state on change
    checkboxes.forEach(function(checkbox) {
        checkbox.addEventListener('change', function() {
            localStorage.setItem('bucket-' + this.id, this.checked);
        });
    });
}

/* ============================================
   FINALE SECTION
   ============================================ */

function initFinaleSection() {
    const finaleSection = document.getElementById('finale');
    const finaleStars = document.getElementById('finale-stars');
    const finaleTyping = document.getElementById('finale-typing');
    const confettiContainer = document.getElementById('confetti');
    
    // Create stars
    createStars(finaleStars, 150);
    
    // Finale typing lines
    const finaleLines = [
        "Some friendships happen by chance...",
        "Ours became home.",
        "",
        "No matter where life takes us...",
        "You'll always be my favourite girl in the whole world.",
        "",
        "Happy Birthday Chellame ❤️",
        "",
        "Forever,",
        "Lakshmi"
    ];
    
    let finaleTriggered = false;
    
    // Trigger finale when section is in view
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting && !finaleTriggered) {
                finaleTriggered = true;
                startFinale();
            }
        });
    }, {
        threshold: 0.3
    });
    
    observer.observe(finaleSection);
    
    function startFinale() {
        let lineIndex = 0;
        
        function showNextLine() {
            if (lineIndex >= finaleLines.length) {
                // Trigger confetti after all lines are shown
                setTimeout(createConfetti, 500);
                return;
            }
            
            const line = document.createElement('div');
            line.className = 'finale-line';
            
            if (finaleLines[lineIndex] === '') {
                line.innerHTML = '&nbsp;';
            } else if (finaleLines[lineIndex].includes('Lakshmi')) {
                line.classList.add('signature');
                line.textContent = finaleLines[lineIndex];
            } else {
                line.textContent = finaleLines[lineIndex];
            }
            
            finaleTyping.appendChild(line);
            
            lineIndex++;
            setTimeout(showNextLine, 1000);
        }
        
        setTimeout(showNextLine, 500);
    }
    
    function createConfetti() {
        const colors = ['#D4A574', '#E8C9A0', '#B8956A', '#FDF8F3', '#8B7355'];
        
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.setProperty('--duration', (Math.random() * 3 + 2) + 's');
            confetti.style.setProperty('--delay', (Math.random() * 2) + 's');
            confetti.style.width = (Math.random() * 10 + 5) + 'px';
            confetti.style.height = confetti.style.width;
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confettiContainer.appendChild(confetti);
        }
    }
}

/* ============================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   ============================================ */

document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* ============================================
   PARALLAX EFFECT FOR SECTIONS
   ============================================ */

window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    
    // Subtle parallax for paper textures
    document.querySelectorAll('.paper-texture').forEach(function(texture) {
        const section = texture.parentElement;
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrolled > sectionTop - window.innerHeight && scrolled < sectionTop + sectionHeight) {
            const parallaxValue = (scrolled - sectionTop) * 0.05;
            texture.style.transform = 'translateY(' + parallaxValue + 'px)';
        }
    });
});

/* ============================================
   IMAGE ERROR HANDLING
   ============================================ */

document.querySelectorAll('.polaroid-image img').forEach(function(img) {
    img.addEventListener('error', function() {
        this.style.display = 'none';
    });
});
