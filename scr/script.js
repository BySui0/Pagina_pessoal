(() => {
  "use strict";

  // atualiza o ano no rodape (meio inultil, mas e legal)
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // ---------- faz a troca das imagens ----------
  const bannerImg = document.querySelector("#bannerImg");
  const musicCover = document.querySelector("#musicCover");

  // pre carregamento 
  [bannerImg, musicCover].forEach((img) => {
    if (img && img.dataset.secret) new Image().src = img.dataset.secret;
  });

  const swapImage = (img, secret) => {
    if (!img) return;
    img.style.opacity = 0;
    setTimeout(() => {
      img.src = secret ? img.dataset.secret : img.dataset.default;
      img.style.opacity = 1;
    }, 400);
  };

  // ---------- animaçao na foto e o secret ----------
  const avatar = document.querySelector(".avatar");
  if (avatar) {
    let clicks = 0;
    let toastTimer;

    const toast = document.createElement("div");
    toast.className = "toast";
    document.body.append(toast);

    const showToast = (msg) => {
      toast.textContent = msg;
      toast.classList.add("is-on");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("is-on"), 2500);
    };

    avatar.addEventListener("mousemove", (e) => {
      const r = avatar.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      avatar.style.transition = "transform .1s linear";
      avatar.style.transform =
        `perspective(500px) rotateY(${x * 30}deg) rotateX(${-y * 30}deg) scale(1.08)`;
    });

    avatar.addEventListener("mouseleave", () => {
      avatar.style.transition = "";
      avatar.style.transform = "";
    });
    avatar.addEventListener("click", () => {

      // animaçaozinha na foto
      avatar.classList.remove("spin");
      void avatar.offsetWidth;
      avatar.classList.add("spin");

      // cliques pra ativar o secret
      clicks++;
      if (clicks === 5) {
        clicks = 0;
        const secret = document.documentElement.classList.toggle("theme-secret");
        swapImage(bannerImg, secret);
        swapImage(musicCover, secret);
        showToast(secret ? "Achou o secret do site ✦" : "De volta ao azul ✦");
      }
    });

    avatar.addEventListener("animationend", () => avatar.classList.remove("spin"));
  }

  // player spot
  const toggle = document.querySelector("#playerToggle");
  const box = document.querySelector("#playerBox");
  if (toggle && box) {
    toggle.addEventListener("click", () => {
      const opening = box.hidden;

      if (opening && !box.firstElementChild) {
        const embedSrc = box.dataset.embed;
        if (!embedSrc) {
          console.warn("O atributo data-embed está ausente em #playerBox.");
          return;
        }
        box.append(
          Object.assign(document.createElement("iframe"), {
            src: embedSrc,
            title: "Player do Spotify",
            loading: "lazy",
            allow: "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          })
        );
      }

      box.hidden = !opening;
      toggle.setAttribute("aria-expanded", String(opening));
    });
  }
})();
