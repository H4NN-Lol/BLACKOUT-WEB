// Menú móvil
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

// Animaciones de entrada al desplazarse
const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(item => observer.observe(item));
} else {
  items.forEach(item => item.classList.add('visible'));
}

// Año automático del footer
document.querySelector('#year').textContent = new Date().getFullYear();


/* =========================================
   BLACKOUT PERSONALITY QUIZ
========================================= */

(() => {
    const startScreen = document.getElementById("quiz-start");
    const gameScreen = document.getElementById("quiz-game");
    const resultScreen = document.getElementById("quiz-result");

    const startButton = document.getElementById("start-quiz");
    const restartButton = document.getElementById("restart-quiz");

    const questionTitle = document.getElementById("question-title");
    const questionCounter = document.getElementById("question-counter");
    const questionProgress = document.getElementById("question-progress");
    const progressBar = document.getElementById("quiz-progress-bar");
    const optionsContainer = document.getElementById("quiz-options");

    const resultAnimal = document.getElementById("result-animal");
    const resultDescription = document.getElementById("result-description");
    const resultEdition = document.getElementById("result-edition");
const resultImage = document.getElementById("result-image");

    // PERSONALIDADES

    const animals = {
    PANTERA: {
        name: "PANTERA",
        code: "W",
        description: "Eres independiente, decidido y tienes madera de líder. Confías en tus capacidades y no temes tomar la iniciativa. Tu fortaleza está en tu determinación, seguridad y capacidad para enfrentar cualquier desafío.",
        image: "assets/quiz/resultado-pantera.png"
    },

    arana: {
        name: "ARAÑA",
        code: "S",
        description: "Eres creativo, paciente y estratégico. Observas antes de actuar y encuentras soluciones donde otros solamente ven problemas. Tu mayor ventaja es tu capacidad para pensar diferente.",
        image: "assets/quiz/resultado-arana.png"
    },

    alacran: {
        name: "ALACRÁN",
        code: "X",
        description: "Eres intenso, competitivo y decidido. Cuando tienes una meta, vas por ella sin perder el enfoque. No te asusta la presión y sabes convertir los obstáculos en desafíos.",
        image: "assets/quiz/resultado-alacran.png"
    },

    cuervo: {
        name: "CUERVO",
        code: "R",
        description: "Eres observador, inteligente y analítico. Te gusta comprender lo que sucede antes de tomar decisiones. Tu ventaja está en descubrir detalles que los demás pasan por alto.",
        image: "assets/quiz/resultado-cuervo.png"
    },

    serpiente: {
        name: "SERPIENTE",
        code: "V",
        description: "Eres adaptable, reservado y astuto. Sabes cuándo avanzar y cuándo esperar. Tu mayor fortaleza es cambiar de estrategia sin perder de vista lo que quieres conseguir.",
        image: "assets/quiz/resultado-serpiente.png"
    }
};

    // PREGUNTAS Y RESPUESTAS

    const questions = [
        {
            question: "1. Cuando aparece un desafío inesperado, ¿qué haces?",
            options: [
                { text: "Tomo el control y busco una solución.", animal: "PANTERA" },
                { text: "Analizo la situación antes de actuar.", animal: "cuervo" },
                { text: "Enfrento el problema directamente.", animal: "alacran" },
                { text: "Me adapto y busco otra manera.", animal: "serpiente" }
            ]
        },

        {
            question: "2. ¿Qué papel sueles tener dentro de un equipo?",
            options: [
                { text: "Soy quien organiza y guía al grupo.", animal: "PANTERA" },
                { text: "Propongo ideas diferentes y creativas.", animal: "arana" },
                { text: "Analizo los detalles y las posibilidades.", animal: "cuervo" },
                { text: "Trabajo a mi manera y encuentro soluciones.", animal: "serpiente" }
            ]
        },

        {
            question: "3. ¿Qué haces cuando las cosas no salen como esperabas?",
            options: [
                { text: "Insisto hasta conseguirlo.", animal: "alacran" },
                { text: "Cambio mi estrategia y pruebo algo nuevo.", animal: "arana" },
                { text: "Aprendo de lo ocurrido y analizo mis errores.", animal: "cuervo" },
                { text: "Reúno al equipo y buscamos otra solución.", animal: "PANTERA" }
            ]
        },

        {
            question: "4. ¿Cuál de estas cualidades te representa más?",
            options: [
                { text: "Lealtad y liderazgo.", animal: "PANTERA" },
                { text: "Creatividad y paciencia.", animal: "arana" },
                { text: "Determinación y valentía.", animal: "alacran" },
                { text: "Inteligencia y observación.", animal: "cuervo" },
                { text: "Adaptabilidad y astucia.", animal: "serpiente" }
            ]
        },

        {
            question: "5. Si tuvieras que tomar una decisión importante...",
            options: [
                { text: "Confío en mi instinto y tomo la iniciativa.", animal: "PANTERA" },
                { text: "Busco una solución poco convencional.", animal: "arana" },
                { text: "Me arriesgo y voy por lo que quiero.", animal: "alacran" },
                { text: "Investigo y analizo todas las opciones.", animal: "cuervo" }
            ]
        },

        {
            question: "6. ¿Qué harías si alguien intenta adelantarse a ti?",
            options: [
                { text: "Mantengo mi posición y sigo mi camino.", animal: "PANTERA" },
                { text: "Encuentro una manera más inteligente de avanzar.", animal: "arana" },
                { text: "Redoblo el esfuerzo y compito hasta el final.", animal: "alacran" },
                { text: "Espero el momento adecuado para actuar.", animal: "serpiente" }
            ]
        },

        {
            question: "7. ¿Cómo te gustaría conseguir una victoria?",
            options: [
                { text: "Logrando algo grande junto a mi equipo.", animal: "PANTERA" },
                { text: "Consiguiendo algo que nadie había imaginado.", animal: "arana" },
                { text: "Superando un reto que parecía imposible.", animal: "alacran" },
                { text: "Demostrando que mi estrategia era la correcta.", animal: "cuervo" },
                { text: "Encontrando una oportunidad donde nadie la vio.", animal: "serpiente" }
            ]
        }
    ];

    // PUNTUACIONES

    let currentQuestion = 0;
    let scores = {};

    function resetScores() {
        scores = {
            PANTERA: 0,
            arana: 0,
            alacran: 0,
            cuervo: 0,
            serpiente: 0
        };

        currentQuestion = 0;
    }

    // COMENZAR TEST

    function startQuiz() {
        resetScores();

        startScreen.hidden = true;
        resultScreen.hidden = true;
        gameScreen.hidden = false;

        showQuestion();
    }

    // MOSTRAR PREGUNTA

    function showQuestion() {
        const question = questions[currentQuestion];
        const questionNumber = currentQuestion + 1;
        const progress = Math.round((questionNumber / questions.length) * 100);

        questionTitle.textContent = question.question;
        questionCounter.textContent =
            `PREGUNTA ${String(questionNumber).padStart(2, "0")} / 07`;

        questionProgress.textContent = `${progress}%`;
        progressBar.style.width = `${progress}%`;

        optionsContainer.innerHTML = "";

        question.options.forEach((option) => {
            const button = document.createElement("button");

            button.className = "quiz-option";
            button.type = "button";
            button.textContent = option.text;

            button.addEventListener("click", () => {
                selectAnswer(option.animal);
            });

            optionsContainer.appendChild(button);
        });
    }

    // REGISTRAR RESPUESTA

    function selectAnswer(animal) {
        scores[animal]++;

        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            showResult();
        }
    }

    // CALCULAR Y MOSTRAR RESULTADO

    function showResult() {
    gameScreen.hidden = true;
    resultScreen.hidden = false;

    const highestScore = Math.max(...Object.values(scores));

    const tiedAnimals = Object.keys(scores).filter(
        animal => scores[animal] === highestScore
    );

    const winner = tiedAnimals[
        Math.floor(Math.random() * tiedAnimals.length)
    ];

    const result = animals[winner];

    resultAnimal.textContent = result.name;
    resultDescription.textContent = result.description;
    resultEdition.textContent = `${result.code} / ${result.name}`;

    resultImage.src = result.image;
    resultImage.alt = `BLACKOUT ${result.name}`;
}

    // REPETIR TEST

    function restartQuiz() {
        resultScreen.hidden = true;
        startScreen.hidden = false;
        gameScreen.hidden = true;
        resetScores();
    }

    // CONECTAR BOTONES

    if (
        startScreen &&
        gameScreen &&
        resultScreen &&
        startButton &&
        restartButton
    ) {
        startButton.addEventListener("click", startQuiz);
        restartButton.addEventListener("click", restartQuiz);
    } else {
        console.error("BLACKOUT: No se encontraron los elementos del quiz.");
    }
})();


// =================================
// BLACKOUT / CARRUSEL DE LATAS
// =================================

(() => {
    const cans = [
        {
            name: "SERPIENTE",
            code: "V",
            image: "assets/producto/Blackout%20serpiente.png"
        },
        {
            name: "CUERVO",
            code: "R",
            image: "assets/producto/Blackout%20cuervo.png"
        },
        {
            name: "PANTERA",
            code: "W",
            image: "assets/producto/Blackout%20pantera.png"
        },
        {
            name: "ARAÑA",
            code: "S",
            image: "assets/producto/Blackout%20araña.png"
        },
        {
            name: "ALACRÁN",
            code: "X",
            image: "assets/producto/Blackout%20alacran.png"
        }
    ];

    const image = document.getElementById("can-image");
    const name = document.getElementById("can-name");
    const code = document.getElementById("can-code");
    const counter = document.getElementById("can-counter");
    const previous = document.getElementById("can-prev");
    const next = document.getElementById("can-next");

    if (!image || !name || !code || !counter || !previous || !next) {
        return;
    }

    let currentCan = 0;

    function showCan() {
        const can = cans[currentCan];

        image.style.opacity = "0";

        setTimeout(() => {
            image.src = can.image;
            image.alt = `BLACKOUT ${can.name}`;
            name.textContent = can.name;
            code.textContent = `EDICIÓN ${can.code} / 0${currentCan + 1}`;
            counter.textContent = `0${currentCan + 1} / 05`;
            image.style.opacity = "1";
        }, 180);
    }

    previous.addEventListener("click", () => {
        currentCan = (currentCan - 1 + cans.length) % cans.length;
        showCan();
    });

    next.addEventListener("click", () => {
        currentCan = (currentCan + 1) % cans.length;
        showCan();
    });

    showCan();
})();


/* =========================================
   BLACKOUT ATHLETES / PERFILES
========================================= */

(() => {

    const section = document.getElementById("atletas");
    const athletesGrid = section?.querySelector(".athletes-grid");
    const sectionHeading = section?.querySelector(".section-heading");
    const sectionKicker = section?.querySelector(".kicker");
    const athletesNote = section?.querySelector(".athletes-note");

    const profile = document.getElementById("athlete-profile");
    const profileContent = document.getElementById("athlete-profile-content");
    const backButton = document.getElementById("profile-back");

    if (
        !section ||
        !athletesGrid ||
        !profile ||
        !profileContent ||
        !backButton
    ) {
        console.error("BLACKOUT: No se encontraron los elementos de atletas.");
        return;
    }

    // INFORMACIÓN DE LOS CINCO ATLETAS

    const athletes = {

        alejandro: {
            number: "01",
            name: "ALEJANDRO SANTOS",
            country: "🇲🇽 MÉXICO",
            sport: "BOXEO",
            animal: "PANTERA",
            biography: "La disciplina, la fuerza y la determinación definen su estilo. Dentro del ring, Alejandro representa una mentalidad competitiva que nunca pierde de vista su objetivo.",
            images: {
    profile: "assets/atletas/alejandro-perfil.png",
    action: "assets/atletas/alejandro-accion.png",
    winner: "assets/atletas/alejandro-ganador.jpg"
}
        },

        sabrina: {
            number: "02",
            name: "SABRINA CRUZ",
            country: "🇲🇽 MÉXICO",
            sport: "BMX FREESTYLE",
            animal: "SERPIENTE",
            biography: "Creatividad, equilibrio y precisión forman parte de su identidad. Sabrina lleva el BMX freestyle al límite, combinando técnica y estilo en cada movimiento.",
            images: {
    profile: "assets/atletas/sabrina-perfil.png",
    action: "assets/atletas/sabrina-accion.jpg",
    winner: "assets/atletas/sabrina-ganadora.png"
},
        },
rafael: {
    number: "03",
    name: "RAFAEL COSTA",
    country: "🇧🇷 BRASIL",
    sport: "MOTOCROSS",
    animal: "ALACRÁN",
    biography: "La velocidad y la determinación impulsan cada recorrido. Rafael enfrenta los terrenos más exigentes con una mentalidad competitiva y una actitud que no retrocede.",

    images: {
        profile: "assets/atletas/rafael-perfil.jpg",
        action: "assets/atletas/rafael-accion.jpg",
        winner: "assets/atletas/rafael-ganador.jpeg"
    }
},
    

        chloe: {
    number: "04",
    name: "CHLOE BLAKE",
    country: "🇺🇸 ESTADOS UNIDOS",
    sport: "PARKOUR",
    animal: "ARAÑA",
    biography: "Chloe Blake desafía la gravedad con velocidad, precisión y una agilidad imparable. Cada obstáculo es una oportunidad para demostrar que no hay límites cuando tienes el instinto de una araña.",

    images: {
        profile: "assets/atletas/chloe-perfil.png",
        action: "assets/atletas/chloe-accion.png",
        winner: "assets/atletas/chloe-ganadora.png"
    }
},

        jack: {
            number: "05",
            name: "JACK HARRISON",
            country: "🇦🇺 AUSTRALIA",
            sport: "SKATEBOARDING",
            animal: "CUERVO",
            biography: "Su estilo combina libertad, técnica y personalidad. Jack encuentra nuevas formas de superar cada reto sobre la tabla, manteniendo siempre su propia identidad.",
            images: {
    profile: "assets/atletas/jack-perfil.jpg",
    action: "assets/atletas/jack-accion.jpg",
    winner: "assets/atletas/jack-ganador.jpg"
}
        }

    };

  // ABRIR PERFIL

function openAthlete(athleteId) {

    const athlete = athletes[athleteId];

    if (!athlete) return;

    if (!athlete.images) {
        console.error(`BLACKOUT: Faltan las imágenes de ${athlete.name}`);
        return;
    }

    profileContent.innerHTML = `
        <div class="profile-layout">

            <div class="profile-main-image">
                <img
                    src="${athlete.images.profile}"
                    alt="${athlete.name}, atleta de BLACKOUT"
                >
            </div>

            <div class="profile-information">

                <p class="profile-number">
                    BLACKOUT ATHLETE / ${athlete.number}
                </p>

                <h2 class="profile-name">
                    ${athlete.name}
                </h2>

                <p class="profile-animal">
                    ${athlete.animal}
                </p>

                <p class="profile-sport">
                    ${athlete.country} · ${athlete.sport}
                </p>

                <p class="profile-bio">
                    ${athlete.biography}
                </p>

                <div class="profile-details">

                    <div class="profile-detail">
                        <strong>PAÍS</strong>
                        <span>${athlete.country}</span>
                    </div>

                    <div class="profile-detail">
                        <strong>DISCIPLINA</strong>
                        <span>${athlete.sport}</span>
                    </div>

                    <div class="profile-detail">
                        <strong>IDENTIDAD</strong>
                        <span>${athlete.animal}</span>
                    </div>

                </div>

            </div>

        </div>

        <div class="profile-gallery">

            <h3>GALERÍA / ${athlete.name}</h3>

            <div class="profile-gallery-grid">

                <div class="profile-gallery-item">
                    <img
                        src="${athlete.images.action}"
                        alt="${athlete.name} en acción"
                    >
                </div>

                <div class="profile-gallery-item">
                    <img
                        src="${athlete.images.winner}"
                        alt="${athlete.name} celebrando su victoria"
                    >
                </div>

            </div>

        </div>
    `;

    athletesGrid.hidden = true;
    athletesNote.hidden = true;
    profile.hidden = false;

    profile.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}

    // REGRESAR A LA GALERÍA

function closeAthlete() {

    profile.hidden = true;

    athletesGrid.hidden = false;

    if (sectionHeading) sectionHeading.hidden = false;
    if (sectionKicker) sectionKicker.hidden = false;
    if (athletesNote) athletesNote.hidden = false;

    section.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}

    // CONECTAR TARJETAS

    athletesGrid.querySelectorAll(".athlete-card").forEach(card => {

        card.addEventListener("click", () => {

            const athleteId = card.dataset.athlete;

            openAthlete(athleteId);

        });

    });

    // CONECTAR BOTÓN DE REGRESO

    backButton.addEventListener("click", closeAthlete);

})();
