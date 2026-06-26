/* ========================================================================
   RICARDO ALBUQUERQUE — CONSULTORIA PATRIMONIAL
   script.js — Interações da landing page
   ------------------------------------------------------------------------
   Módulos:
     1. Header dinâmico ao rolar
     2. Menu mobile (toggle)
     3. Scroll suave + fechamento do menu ao clicar em link
     4. Animação reveal-on-scroll (IntersectionObserver)
     5. Contadores animados (estatísticas)
     6. Máscara de telefone brasileira
     7. Validação e envio simulado do formulário
   ======================================================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  /* ====================================================================
       1. HEADER DINÂMICO
       Adiciona classe 'is-scrolled' quando o usuário rola a página.
    ==================================================================== */
  const header = document.getElementById("header");

  const handleScroll = () => {
    if (window.scrollY > 30) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll(); // estado inicial

  /* ====================================================================
       1.5. BOTÃO SCROLL-TO-TOP + AÇÃO FLUTUANTE
    ==================================================================== */
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  const showButtonOffset = 260;

  const handleFloatingActions = () => {
    if (!scrollTopBtn) return;
    const shouldShow = window.scrollY > showButtonOffset;
    scrollTopBtn.classList.toggle("is-visible", shouldShow);
  };

  if (scrollTopBtn) {
    window.addEventListener("scroll", handleFloatingActions, { passive: true });
    handleFloatingActions();

    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ====================================================================
       2. MENU MOBILE
    ==================================================================== */
  const menuToggle = document.getElementById("menuToggle");
  const navList = document.getElementById("navList");

  menuToggle.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("is-open");
    menuToggle.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Fechar menu" : "Abrir menu",
    );
  });

  /* ====================================================================
       3. SCROLL SUAVE + fechar menu ao clicar em link interno
    ==================================================================== */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      // Fecha o menu mobile se estiver aberto
      if (navList.classList.contains("is-open")) {
        navList.classList.remove("is-open");
        menuToggle.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  /* ====================================================================
       4. REVEAL ON SCROLL
       Adiciona elementos à classe '.reveal' automaticamente e observa
       quando entram no viewport para revelá-los.
    ==================================================================== */
  const revealSelectors = [
    ".section__header",
    ".service-card",
    ".benefit",
    ".testimonial",
    ".pillar",
    ".about__media",
    ".about__content > *",
    ".contact__info > *",
    ".form",
    ".stats",
    ".cta-banner__inner > *",
  ];

  const revealElements = document.querySelectorAll(revealSelectors.join(", "));
  revealElements.forEach((el) => el.classList.add("reveal"));

  // Stagger sutil para grids de cards
  document
    .querySelectorAll(".service-card, .benefit, .testimonial, .pillar")
    .forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
    });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -50px 0px",
    },
  );

  revealElements.forEach((el) => observer.observe(el));

  /* ====================================================================
       5. CONTADORES ANIMADOS (estatísticas)
    ==================================================================== */
  const stats = document.querySelectorAll(".stat");

  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || "";
    const valueEl = el.querySelector(".stat__value");
    const duration = 1600;
    const startTime = performance.now();

    // Para números decimais (como 2.4), mantém uma casa decimal
    const isDecimal = !Number.isInteger(target);

    const update = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Easing: ease-out-cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      valueEl.textContent = isDecimal
        ? current.toFixed(1) + suffix
        : Math.floor(current) + suffix;

      if (progress < 1) requestAnimationFrame(update);
      else
        valueEl.textContent = (isDecimal ? target.toFixed(1) : target) + suffix;
    };
    requestAnimationFrame(update);
  };

  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          statObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 },
  );

  stats.forEach((stat) => statObserver.observe(stat));

  /* ====================================================================
       6. MÁSCARA DE TELEFONE BRASILEIRA
       Formato: (XX) XXXXX-XXXX  (celular) ou  (XX) XXXX-XXXX (fixo)
    ==================================================================== */
  const phoneInput = document.getElementById("telefone");

  if (phoneInput) {
    phoneInput.addEventListener("input", (e) => {
      let value = e.target.value.replace(/\D/g, "").substring(0, 11);
      let formatted = value;

      if (value.length > 0) formatted = "(" + value;
      if (value.length >= 3)
        formatted = "(" + value.substring(0, 2) + ") " + value.substring(2);
      if (value.length >= 7) {
        if (value.length <= 10) {
          // Fixo: (XX) XXXX-XXXX
          formatted =
            "(" +
            value.substring(0, 2) +
            ") " +
            value.substring(2, 6) +
            "-" +
            value.substring(6, 10);
        } else {
          // Celular: (XX) XXXXX-XXXX
          formatted =
            "(" +
            value.substring(0, 2) +
            ") " +
            value.substring(2, 7) +
            "-" +
            value.substring(7, 11);
        }
      }
      e.target.value = formatted;
    });
  }

  /* ====================================================================
       7. VALIDAÇÃO E SUBMISSÃO DO FORMULÁRIO
       Simula um envio bem-sucedido (substitua por integração real)
    ==================================================================== */
  const form = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");

  /**
   * Define uma mensagem de erro para um campo.
   * @param {string} fieldName - nome do campo
   * @param {string} message - mensagem (vazia para limpar)
   */
  const setError = (fieldName, message) => {
    const field = form.querySelector(`[name="${fieldName}"]`);
    const errorEl = form.querySelector(`.form__error[data-for="${fieldName}"]`);
    const group = field.closest(".form__group");

    if (message) {
      group.classList.add("has-error");
      errorEl.textContent = message;
    } else {
      group.classList.remove("has-error");
      errorEl.textContent = "";
    }
  };

  /**
   * Valida o formulário completo.
   * @returns {boolean}
   */
  const validateForm = () => {
    let isValid = true;
    const data = new FormData(form);

    // Limpa erros anteriores
    ["nome", "email", "telefone", "patrimonio", "mensagem"].forEach((f) =>
      setError(f, ""),
    );

    // Nome
    const nome = data.get("nome").trim();
    if (nome.length < 3) {
      setError("nome", "Por favor, informe seu nome completo.");
      isValid = false;
    }

    // E-mail
    const email = data.get("email").trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("email", "Informe um e-mail válido.");
      isValid = false;
    }

    // Telefone (mínimo 10 dígitos numéricos)
    const tel = data.get("telefone").replace(/\D/g, "");
    if (tel.length < 10) {
      setError("telefone", "Informe um telefone válido com DDD.");
      isValid = false;
    }

    // Faixa de patrimônio
    if (!data.get("patrimonio")) {
      setError("patrimonio", "Selecione uma faixa.");
      isValid = false;
    }

    // Mensagem
    const msg = data.get("mensagem").trim();
    if (msg.length < 10) {
      setError(
        "mensagem",
        "Conte um pouco mais sobre seu momento (mín. 10 caracteres).",
      );
      isValid = false;
    }

    return isValid;
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    // Estado: enviando
    submitBtn.disabled = true;
    submitBtn.innerHTML =
      '<i class="fa-solid fa-spinner fa-spin"></i> <span>Enviando...</span>';

    // Simula chamada de API (substitua por fetch real)
    setTimeout(() => {
      form.reset();
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;

      // Exibe mensagem de sucesso
      formSuccess.hidden = false;
      formSuccess.scrollIntoView({ behavior: "smooth", block: "center" });

      // Esconde após 6 segundos
      setTimeout(() => {
        formSuccess.hidden = true;
      }, 6000);
    }, 1200);
  });

  // Limpa erro do campo ao digitar
  form.querySelectorAll("input, select, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      const group = field.closest(".form__group");
      if (group.classList.contains("has-error")) {
        setError(field.name, "");
      }
    });
  });

  /* ====================================================================
       8. ATUALIZAÇÃO DO ANO NO RODAPÉ (caso necessário)
    ==================================================================== */
  // Caso queira automatizar o ano, basta adicionar id="year" no HTML.
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
