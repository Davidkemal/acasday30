"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const music = document.getElementById("background-music");
  const tapPrompt = document.getElementById("tap");
  const timerContainer = document.getElementById("timer");
  const slideOne = document.getElementById("slideSatu");
  const slideTwo = document.getElementById("slideDua");
  const slideThree = document.getElementById("slideTiga");
  const slideFour = document.getElementById("slideEmpat");
  const slideFive = document.getElementById("slideLima");
  const slideSix = document.getElementById("slideEnam");
  const trims = document.getElementById("trims");
  const gakButton = document.getElementById("gak");
  const sukaButton = document.getElementById("suka");
  const video = document.getElementById("birthday-video");
  const nameTarget = document.getElementById("name");

  if (nameTarget && !nameTarget.textContent.trim()) {
    nameTarget.textContent = "your";
  }

  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  const targetDate = new Date("Sep 30, 2025 00:00:00").getTime();

  let countdownInterval = null;
  let celebrationStarted = false;
  let awaitingUserForMusic = false;
  let tapHandler = null;
  let questionBound = false;
  let slideFiveHandled = false;

  function playMusic() {
    if (!music) {
      return;
    }

    const playPromise = music.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        requestMusicOnInteraction();
      });
    }
  }

  function requestMusicOnInteraction() {
    if (awaitingUserForMusic) {
      return;
    }

    awaitingUserForMusic = true;
    const handler = () => {
      awaitingUserForMusic = false;
      document.body.removeEventListener("click", handler);
      playMusic();
    };

    document.body.addEventListener("click", handler, { once: true });
  }

  function clearTapHandler() {
    if (tapHandler) {
      document.body.removeEventListener("click", tapHandler);
      tapHandler = null;
    }
  }

  function promptTap(callback, delay = 0) {
    if (!tapPrompt) {
      setTimeout(callback, delay);
      return;
    }

    setTimeout(() => {
      tapPrompt.classList.remove("d-none");

      clearTapHandler();
      tapHandler = () => {
        tapPrompt.classList.add("d-none");
        clearTapHandler();
        callback();
      };
      document.body.addEventListener("click", tapHandler, { once: true });
    }, delay);
  }

  function startCelebration() {
    if (celebrationStarted) {
      return;
    }

    celebrationStarted = true;

    if (timerContainer) {
      timerContainer.classList.add("d-none");
    }

    playMusic();
    confetti();
    showSlideOne();
  }

  function updateCountdown() {
    const now = Date.now();
    const distance = targetDate - now;

    const daysElem = document.getElementById("days");
    const hoursElem = document.getElementById("hours");
    const minutesElem = document.getElementById("minutes");
    const secondsElem = document.getElementById("seconds");

    if (distance > 0) {
      if (daysElem) {
        daysElem.innerText = Math.floor(distance / day);
      }
      if (hoursElem) {
        hoursElem.innerText = Math.floor((distance % day) / hour);
      }
      if (minutesElem) {
        minutesElem.innerText = Math.floor((distance % hour) / minute);
      }
      if (secondsElem) {
        secondsElem.innerText = Math.floor((distance % minute) / second);
      }
      return;
    }

    if (daysElem) {
      daysElem.innerText = 0;
    }
    if (hoursElem) {
      hoursElem.innerText = 0;
    }
    if (minutesElem) {
      minutesElem.innerText = 0;
    }
    if (secondsElem) {
      secondsElem.innerText = 0;
    }

    if (countdownInterval) {
      clearInterval(countdownInterval);
    }

    startCelebration();
  }

  function showSlideOne() {
    if (!slideOne) {
      return;
    }

    slideOne.classList.remove("d-none");
    promptTap(() => {
      slideOne.classList.replace(
        "animate__slideInDown",
        "animate__backOutDown"
      );
      setTimeout(() => {
        slideOne.classList.add("d-none");
        showSlideTwo();
      }, 900);
    }, 6000);
  }

  function showSlideTwo() {
    if (!slideTwo) {
      return;
    }

    slideTwo.classList.remove("d-none");

    promptTap(() => {
      slideTwo.classList.replace("animate__zoomInDown", "animate__fadeOutLeft");
      slideTwo.classList.remove("animate__delay-2s", "animate__slow");
      setTimeout(() => {
        slideTwo.remove();
        showSlideThree();
      }, 900);
    }, 45000);
  }

  function showSlideThree() {
    if (!slideThree) {
      return;
    }

    slideThree.classList.remove("d-none");

    promptTap(() => {
      slideThree.classList.remove("animate__delay-2s", "animate__slow");
      slideThree.classList.replace("animate__fadeInRight", "animate__fadeOut");
      setTimeout(() => {
        slideThree.remove();
        showSlideFour();
      }, 900);
    }, 42000);
  }

  function showSlideFour() {
    if (!slideFour) {
      return;
    }

    slideFour.classList.remove("d-none");

    if (!questionBound && gakButton && sukaButton) {
      questionBound = true;

      gakButton.addEventListener("click", () => {
        const xy = getRandomPosition(slideFour);
        slideFour.style.top = xy[0] + "px";
      });

      sukaButton.addEventListener(
        "click",
        () => {
          slideFour.classList.replace(
            "animate__fadeInDown",
            "animate__bounceOut"
          );
          slideFour.classList.remove("animate__delay-2s");
          setTimeout(() => {
            slideFour.remove();
            setTimeout(() => {
              showSlideFive();
            }, 500);
          }, 900);
        },
        { once: true }
      );
    }
  }

  function showSlideFive() {
    if (!slideFive) {
      showSlideSix();
      return;
    }

    slideFive.classList.remove("d-none");

    if (trims) {
      setTimeout(() => {
        trims.classList.remove("d-none");
      }, 1000);
    }

    if (!slideFiveHandled) {
      slideFiveHandled = true;
      slideFive.addEventListener(
        "animationend",
        () => {
          slideFive.classList.add("animate__delay-3s");
          slideFive.classList.replace("animate__bounceIn", "animate__fadeOut");
          if (trims) {
            trims.classList.add(
              "animate__animated",
              "animate__fadeOut",
              "animate__delay-3s"
            );
          }
          setTimeout(() => {
            if (trims) {
              trims.remove();
            }
            setTimeout(() => {
              slideFive.remove();
              showSlideSix();
            }, 900);
          }, 6000);
        },
        { once: true }
      );
    }
  }

  function showSlideSix() {
    if (!slideSix) {
      return;
    }

    slideSix.classList.remove("d-none");

    if (video) {
      video.currentTime = 0;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          video.controls = true;
        });
      }
    }
  }

  function getRandomPosition(element) {
    const bodyHeight = document.body.offsetHeight;
    const bodyWidth = document.body.offsetWidth;
    const maxX = Math.max(0, bodyHeight - element.clientHeight);
    const maxY = Math.max(0, bodyWidth - element.clientWidth);
    const randomX = Math.floor(Math.random() * Math.max(200, maxX + 1));
    const randomY = Math.floor(Math.random() * Math.max(200, maxY + 1));
    return [randomX, randomY];
  }

  function initTypewriters() {
    if (typeof TypeIt === "undefined") {
      return;
    }

    new TypeIt("#teks1", {
      strings: [
        "Hyyy sayangg met ulang tahun yaaa semogaa hari ini jadi hari paling Bahagia buat kamu yaa dan jangan hirauin hal hal yang bikin kamu bt hari enihhh pokonyaa harusss heppyyyyyy yaahh xixi.<br><br>Pertama tama aku mau minta maaf yaa bby karna tahun ini dan tahun kemarin ku gabisa ada di samping kamu pas kamu lagi ngerayain hari Bahagia kamu, ku takut kamu kecewa sama aku karna belum bisa ngasih yang terbaik buat kamu byy, tapi semoga ada sedikit hadiah dari aku ini bisa berkesan yaa buat kamu walaupun ga seberapa dan kita masih jauh jauhan disinii :( semoga kedepannya kita bisa jadi lebih dewasa lagii yaaa.",
      ],
      startDelay: 3500,
      speed: 60,
      waitUntilVisible: true,
      html: true,
      breakLines: false,
    }).go();

    new TypeIt("#teks2", {
      strings: [
        "Semogaaa semua yang kamu doakan dikabulkan oleh Allah SWT yaaa, kamu jangan pernah berubahh yaa bby ttp sayang sama akuuu ttp cintaa sama akuu xixiix.<br><br>Pokonyaa this is your day bbyyy jangan pernah lupain aku yaaa walaupun aku gabisa selalu disamping kamu, maaf yaa sekali lagii bbyy aku belum bisa nemenin kamu mam ke delibakes buat hari inii  Loveee uu sayangggg -Kemal",
      ],
      startDelay: 2500,
      speed: 60,
      waitUntilVisible: true,
      html: true,
      breakLines: false,
    }).go();

    new TypeIt("#trims", {
      strings: ["Hehe Maaciw yaa."],
      startDelay: 2000,
      speed: 150,
      loop: false,
      waitUntilVisible: true,
    }).go();
  }

  countdownInterval = setInterval(updateCountdown, second);
  updateCountdown();
  initTypewriters();
});

var onlyOnKonami = false;

function confetti() {
  // Globals
  var $window = $(window),
    random = Math.random,
    cos = Math.cos,
    sin = Math.sin,
    PI = Math.PI,
    PI2 = PI * 2,
    timer = undefined,
    frame = undefined,
    confetti = [];

  var runFor = 2000;
  var isRunning = true;

  setTimeout(() => {
    isRunning = false;
  }, runFor);

  // Settings
  var konami = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65],
    pointer = 0;

  var particles = 150,
    spread = 20,
    sizeMin = 5,
    sizeMax = 12 - sizeMin,
    eccentricity = 10,
    deviation = 100,
    dxThetaMin = -0.1,
    dxThetaMax = -dxThetaMin - dxThetaMin,
    dyMin = 0.13,
    dyMax = 0.18,
    dThetaMin = 0.4,
    dThetaMax = 0.7 - dThetaMin;

  var colorThemes = [
    function () {
      return color(
        (200 * random()) | 0,
        (200 * random()) | 0,
        (200 * random()) | 0
      );
    },
    function () {
      var black = (200 * random()) | 0;
      return color(200, black, black);
    },
    function () {
      var black = (200 * random()) | 0;
      return color(black, 200, black);
    },
    function () {
      var black = (200 * random()) | 0;
      return color(black, black, 200);
    },
    function () {
      return color(200, 100, (200 * random()) | 0);
    },
    function () {
      return color((200 * random()) | 0, 200, 200);
    },
    function () {
      var black = (256 * random()) | 0;
      return color(black, black, black);
    },
    function () {
      return colorThemes[random() < 0.5 ? 1 : 2]();
    },
    function () {
      return colorThemes[random() < 0.5 ? 3 : 5]();
    },
    function () {
      return colorThemes[random() < 0.5 ? 2 : 4]();
    },
  ];

  function color(r, g, b) {
    return "rgb(" + r + "," + g + "," + b + ")";
  }

  // Cosine interpolation
  function interpolation(a, b, t) {
    return ((1 - cos(PI * t)) / 2) * (b - a) + a;
  }

  // Create a 1D Maximal Poisson Disc over [0, 1]
  var radius = 1 / eccentricity,
    radius2 = radius + radius;

  function createPoisson() {
    // domain is the set of points which are still available to pick from
    // D = union{ [d_i, d_i+1] | i is even }
    var domain = [radius, 1 - radius],
      measure = 1 - radius2,
      spline = [0, 1];
    while (measure) {
      var dart = measure * random(),
        i,
        l,
        interval,
        a,
        b,
        c,
        d;

      // Find where dart lies
      for (i = 0, l = domain.length, measure = 0; i < l; i += 2) {
        (a = domain[i]), (b = domain[i + 1]), (interval = b - a);
        if (dart < measure + interval) {
          spline.push((dart += a - measure));
          break;
        }
        measure += interval;
      }
      (c = dart - radius), (d = dart + radius);

      for (i = domain.length - 1; i > 0; i -= 2) {
        (l = i - 1), (a = domain[l]), (b = domain[i]);
        // c---d          c---d  Do nothing
        //   c-----d  c-----d    Move interior
        //   c--------------d    Delete interval
        //         c--d          Split interval
        //       a------b
        if (a >= c && a < d)
          if (b > d) domain[l] = d; // Move interior (Left case)
          else domain.splice(l, 2);
        // Delete interval
        else if (a < c && b > c)
          if (b <= d) domain[i] = c; // Move interior (Right case)
          else domain.splice(i, 0, c, d); // Split interval
      }

      for (i = 0, l = domain.length, measure = 0; i < l; i += 2)
        measure += domain[i + 1] - domain[i];
    }

    return spline.sort();
  }

  var container = document.createElement("div");
  container.style.position = "fixed";
  container.style.top = "0";
  container.style.left = "0";
  container.style.width = "100%";
  container.style.height = "0";
  container.style.overflow = "visible";
  container.style.zIndex = "9999";

  // Confetto constructor
  function Confetto(theme) {
    this.frame = 0;
    this.outer = document.createElement("div");
    this.inner = document.createElement("div");
    this.outer.appendChild(this.inner);

    var outerStyle = this.outer.style,
      innerStyle = this.inner.style;
    outerStyle.position = "absolute";
    outerStyle.width = sizeMin + sizeMax * random() + "px";
    outerStyle.height = sizeMin + sizeMax * random() + "px";
    innerStyle.width = "100%";
    innerStyle.height = "100%";
    innerStyle.backgroundColor = theme();

    outerStyle.perspective = "50px";
    outerStyle.transform = "rotate(" + 360 * random() + "deg)";
    this.axis =
      "rotate3D(" + cos(360 * random()) + "," + cos(360 * random()) + ",0,";
    this.theta = 360 * random();
    this.dTheta = dThetaMin + dThetaMax * random();
    innerStyle.transform = this.axis + this.theta + "deg)";

    this.x = $window.width() * random();
    this.y = -deviation;
    this.dx = sin(dxThetaMin + dxThetaMax * random());
    this.dy = dyMin + dyMax * random();
    outerStyle.left = this.x + "px";
    outerStyle.top = this.y + "px";

    // Create the periodic spline
    this.splineX = createPoisson();
    this.splineY = [];
    for (var i = 1, l = this.splineX.length - 1; i < l; ++i)
      this.splineY[i] = deviation * random();
    this.splineY[0] = this.splineY[l] = deviation * random();

    this.update = function (height, delta) {
      this.frame += delta;
      this.x += this.dx * delta;
      this.y += this.dy * delta;
      this.theta += this.dTheta * delta;

      // Compute spline and convert to polar
      var phi = (this.frame % 7777) / 7777,
        i = 0,
        j = 1;
      while (phi >= this.splineX[j]) i = j++;
      var rho = interpolation(
        this.splineY[i],
        this.splineY[j],
        (phi - this.splineX[i]) / (this.splineX[j] - this.splineX[i])
      );
      phi *= PI2;

      outerStyle.left = this.x + rho * cos(phi) + "px";
      outerStyle.top = this.y + rho * sin(phi) + "px";
      innerStyle.transform = this.axis + this.theta + "deg)";
      return this.y > height + deviation;
    };
  }

  function poof() {
    if (!frame) {
      // Append the container
      document.body.appendChild(container);

      // Add confetti

      var theme =
          colorThemes[onlyOnKonami ? (colorThemes.length * random()) | 0 : 0],
        count = 0;

      (function addConfetto() {
        if (onlyOnKonami && ++count > particles) return (timer = undefined);

        if (isRunning) {
          var confetto = new Confetto(theme);
          confetti.push(confetto);

          container.appendChild(confetto.outer);
          timer = setTimeout(addConfetto, spread * random());
        }
      })(0);

      // Start the loop
      var prev = undefined;
      requestAnimationFrame(function loop(timestamp) {
        var delta = prev ? timestamp - prev : 0;
        prev = timestamp;
        var height = $window.height();

        for (var i = confetti.length - 1; i >= 0; --i) {
          if (confetti[i].update(height, delta)) {
            container.removeChild(confetti[i].outer);
            confetti.splice(i, 1);
          }
        }

        if (timer || confetti.length)
          return (frame = requestAnimationFrame(loop));

        // Cleanup
        document.body.removeChild(container);
        frame = undefined;
      });
    }
  }

  $window.keydown(function (event) {
    pointer =
      konami[pointer] === event.which
        ? pointer + 1
        : +(event.which === konami[0]);
    if (pointer === konami.length) {
      pointer = 0;
      poof();
    }
  });

  if (!onlyOnKonami) poof();
}
