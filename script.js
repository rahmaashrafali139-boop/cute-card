console.log("SCRIPT IS WORKING ❤️");


document.addEventListener("DOMContentLoaded", function () {

    console.log("DOM LOADED");


    const startScreen = document.getElementById("startScreen");
    const startButton = document.getElementById("startButton");

    const page = document.getElementById("page");

    const envelope = document.getElementById("envelope");

    const music = document.getElementById("music");
    const musicButton = document.getElementById("musicButton");

    const instruction = document.getElementById("instruction");


    // =====================================
    // زر الدخول
    // =====================================

    startButton.addEventListener("click", function () {

        console.log("START BUTTON CLICKED ❤️");


        // تشغيل الموسيقى
        music.volume = 0.7;

        const playPromise = music.play();


        if (playPromise !== undefined) {

            playPromise
                .then(function () {

                    console.log("MUSIC PLAYING 🎵");

                    musicButton.textContent = "🔊";

                    musicButton.classList.add("playing");

                })
                .catch(function (error) {

                    console.log(
                        "MUSIC ERROR:",
                        error
                    );

                });
        }


        // إخفاء شاشة البداية

        startScreen.classList.add("hide");


        // إظهار الصفحة

        page.classList.add("show");


        // فتح الظرف

        setTimeout(function () {

            envelope.classList.add("open");

            instruction.textContent =
                "❤️ الرسالة دي مخصوص ليكي ❤️";

        }, 700);

    });


    // =====================================
    // الظرف
    // =====================================

    envelope.addEventListener("click", function () {

        envelope.classList.toggle("open");


        if (envelope.classList.contains("open")) {

            instruction.textContent =
                "❤️ الرسالة دي مخصوص ليكي ❤️";

        } else {

            instruction.textContent =
                "اضغطي على الختم لفتح الرسالة 💌";

        }

    });


    // =====================================
    // زر الموسيقى
    // =====================================

    musicButton.addEventListener("click", function (event) {

        event.stopPropagation();


        if (music.paused) {

            music.play()
                .then(function () {

                    musicButton.textContent = "🔊";

                    musicButton.classList.add("playing");

                })
                .catch(function (error) {

                    console.log(
                        "Music error:",
                        error
                    );

                });

        } else {

            music.pause();

            musicButton.textContent = "🎵";

            musicButton.classList.remove("playing");

        }

    });

});