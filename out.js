(() => {
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });

  // src/App.tsx
  var import_react17 = __require("react");
  var import_react18 = __require("motion/react");

  // src/components/Slides0_2.tsx
  var import_react3 = __require("react");
  var import_react4 = __require("motion/react");

  // src/hooks.ts
  var import_react = __require("react");
  function useSlideControls(step, maxSteps, setStep, onNext, onPrev) {
    (0, import_react.useEffect)(() => {
      const handleKeyDown = (e) => {
        if (document.activeElement?.tagName === "INPUT" || document.activeElement?.tagName === "TEXTAREA") return;
        if (e.key === "ArrowRight" || e.key === " ") {
          e.preventDefault();
          if (step < maxSteps) {
            setStep((s) => s + 1);
          } else {
            onNext();
          }
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          if (step > 0) {
            setStep((s) => s - 1);
          } else {
            onPrev();
          }
        }
      };
      const handleClick = (e) => {
        const target = e.target;
        if (target.closest("button") || target.closest("a")) return;
        if (e.button === 0) {
          if (step < maxSteps) {
            setStep((s) => s + 1);
          } else {
            onNext();
          }
        } else if (e.button === 2) {
          if (step > 0) {
            setStep((s) => s - 1);
          } else {
            onPrev();
          }
        }
      };
      const handleContextMenu = (e) => {
        e.preventDefault();
      };
      window.addEventListener("keydown", handleKeyDown);
      window.addEventListener("mousedown", handleClick);
      window.addEventListener("contextmenu", handleContextMenu);
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        window.removeEventListener("mousedown", handleClick);
        window.removeEventListener("contextmenu", handleContextMenu);
      };
    }, [step, maxSteps, setStep, onNext, onPrev]);
  }

  // src/components/SlideContainer.tsx
  var import_react2 = __require("motion/react");
  var import_jsx_runtime = __require("react/jsx-runtime");
  function SlideContainer({ children, bg = "bg-transparent" }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_react2.motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.3 },
        className: `absolute inset-0 w-full h-full flex flex-col items-center justify-center ${bg}`,
        children
      }
    );
  }

  // src/components/Slides0_2.tsx
  var import_jsx_runtime2 = __require("react/jsx-runtime");
  function Slide0({ onNext, onPrev }) {
    const [step, setStep] = (0, import_react3.useState)(0);
    useSlideControls(step, 4, setStep, onNext, onPrev);
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(SlideContainer, { bg: "bg-white relative overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "absolute inset-0 pointer-events-none opacity-5", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { viewBox: "0 0 100 100", className: "w-full h-full text-blue-900", fill: "currentColor", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "50", cy: "50", r: "40" }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_react4.AnimatePresence, { mode: "wait", children: [
        step < 3 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          import_react4.motion.div,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, scale: 0.95 },
            transition: { duration: 0.8 },
            className: "flex flex-col items-center justify-center text-center max-w-6xl w-full h-full z-10 px-4 absolute inset-0 pt-20 pb-16",
            children: [
              step >= 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "relative text-3xl md:text-4xl lg:text-5xl font-light text-gray-800 leading-relaxed max-w-5xl mb-8", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  Typewriter,
                  {
                    text: "Una estudiante de 17 a\xF1os, en una entrevista cualitativa sobre violencia familiar, rompe en llanto y les confiesa que su padrastro la agrede.",
                    delay: 0,
                    speed: 80
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(TearsEffect, {})
              ] }),
              step >= 1 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                import_react4.motion.div,
                {
                  initial: { opacity: 0, scale: 0.9 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { duration: 1 },
                  className: "relative w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl mb-12 border-4 border-gray-100",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                      "img",
                      {
                        src: "https://observatorioviolenciajunin.pe/wp-content/uploads/2024/11/VIOLENCIA-FAMILIAR-2-768x506.jpeg",
                        alt: "Violencia Familiar",
                        className: "w-full h-[50vh] object-cover filter brightness-75 scale-105 hover:scale-100 transition-transform duration-700"
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 md:p-12 text-left", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                        import_react4.motion.p,
                        {
                          initial: { opacity: 0 },
                          animate: { opacity: 1 },
                          transition: { delay: 0.5, duration: 1 },
                          className: "text-gray-300 font-bold uppercase tracking-widest mb-4 text-sm md:text-base",
                          children: "Y les dice:"
                        }
                      ),
                      step >= 2 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "text-white text-2xl md:text-4xl font-black leading-tight italic drop-shadow-xl border-l-4 border-blue-500 pl-6", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                        Typewriter,
                        {
                          text: "\u201CNo quiero que nadie se entere. Solo quer\xEDa dec\xEDrselo a alguien.\u201D",
                          delay: 0.5,
                          speed: 50
                        }
                      ) })
                    ] })
                  ]
                }
              )
            ]
          },
          "story"
        ),
        step === 3 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          import_react4.motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            transition: { duration: 0.1 },
            className: "text-black font-extrabold text-[10rem] tracking-tighter absolute inset-0 flex items-center justify-center z-10",
            children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              import_react4.motion.div,
              {
                animate: { scale: [1, 1.05, 1] },
                transition: { repeat: Infinity, duration: 3, ease: "easeInOut" },
                children: "\xBFY T\xDA?"
              }
            )
          },
          "y-tu"
        ),
        step === 4 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          import_react4.motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            className: "flex flex-col items-center justify-center absolute inset-0 z-10",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "text-3xl md:text-4xl font-light mb-12 space-y-4 text-gray-600 text-center", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Typewriter, { text: "Hacer lo correcto", delay: 0, speed: 40 }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "h-2" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Typewriter, { text: "no siempre coincide", delay: 1, speed: 40 }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "h-2" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Typewriter, { text: "con seguir la regla.", delay: 2, speed: 40 })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                import_react4.motion.div,
                {
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 3.5, duration: 1 },
                  className: "text-blue-600 text-center space-y-2 mt-8",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-3xl md:text-4xl font-light", children: "La \xE9tica no se memoriza." }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-3xl md:text-4xl font-light", children: "No se firma." }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-7xl md:text-8xl font-black mt-6 tracking-tight", children: "Se decide." })
                  ]
                }
              )
            ]
          },
          "dilemma-end"
        )
      ] })
    ] });
  }
  function Typewriter({ text, delay, speed = 80 }) {
    const [displayed, setDisplayed] = (0, import_react3.useState)("");
    (0, import_react3.useEffect)(() => {
      let timeout;
      const startDelay = setTimeout(() => {
        let i = 0;
        const interval = setInterval(() => {
          if (i < text.length) {
            setDisplayed(text.substring(0, i + 1));
            i++;
          } else {
            clearInterval(interval);
          }
        }, speed);
        return () => clearInterval(interval);
      }, delay * 1e3);
      return () => {
        clearTimeout(startDelay);
      };
    }, [text, delay, speed]);
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
      displayed,
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        import_react4.motion.span,
        {
          animate: { opacity: [1, 0, 1] },
          transition: { repeat: Infinity, duration: 0.8 },
          className: "inline-block w-[3px] bg-blue-500 ml-1 h-[0.9em] align-middle"
        }
      )
    ] });
  }
  function TearsEffect() {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "absolute inset-0 pointer-events-none overflow-visible", children: [...Array(4)].map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      import_react4.motion.div,
      {
        className: "absolute text-blue-400 opacity-60",
        initial: { y: 0, opacity: 0, scale: 0.5 },
        animate: { y: 60, opacity: [0, 1, 0], scale: 1.2 },
        transition: {
          duration: 1.5 + Math.random(),
          repeat: Infinity,
          delay: 3 + Math.random() * 2,
          ease: "linear"
        },
        style: { left: `${20 + Math.random() * 60}%`, bottom: `-20px` },
        children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "currentColor", stroke: "currentColor", strokeWidth: "1", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M12 21.5c-3.5 0-6-3-6-6.502C6 11.238 12 3 12 3s6 8.238 6 11.998c0 3.502-2.5 6.502-6 6.502Z" }) })
      },
      i
    )) });
  }
  function Slide1({ onNext, onPrev }) {
    const [step, setStep] = (0, import_react3.useState)(0);
    const [mousePosition, setMousePosition] = (0, import_react3.useState)({ x: 0, y: 0 });
    useSlideControls(step, 0, setStep, onNext, onPrev);
    (0, import_react3.useEffect)(() => {
      const handleMouseMove = (e) => {
        setMousePosition({
          x: (e.clientX / window.innerWidth - 0.5) * 20,
          y: (e.clientY / window.innerHeight - 0.5) * 20
        });
      };
      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(SlideContainer, { bg: "bg-white relative text-black overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        import_react4.motion.div,
        {
          className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gray-50 blur-[120px] pointer-events-none z-0",
          animate: {
            x: mousePosition.x * 2 - 400,
            y: mousePosition.y * 2 - 400
          },
          transition: { type: "spring", stiffness: 40, damping: 30 }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "z-10 w-full max-w-6xl px-4 pt-16 pb-4 md:px-8 md:pt-20 md:pb-6 flex flex-col h-full justify-between relative", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          import_react4.motion.div,
          {
            className: "flex items-center justify-between w-full shrink-0",
            animate: { x: mousePosition.x * 0.5, y: mousePosition.y * 0.5 },
            transition: { type: "spring", stiffness: 100, damping: 30 },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "h-20 md:h-28 w-24 md:w-36 flex items-center justify-start shrink-0 hover:scale-110 transition-transform duration-300", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "img",
                {
                  src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsYHRx9TzBW3J9Fcw2yajYy373jaX-Iebbdg&s",
                  alt: "Matem\xE1tica y F\xEDsica",
                  className: "h-full w-full object-contain object-left drop-shadow-md mix-blend-multiply",
                  onError: (e) => {
                    e.target.style.display = "none";
                    e.target.nextElementSibling?.classList.remove("hidden");
                  }
                }
              ) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-col items-center flex-1 text-center space-y-1 md:space-y-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "text-gray-900 text-xs md:text-sm tracking-[0.4em] uppercase font-bold", children: "Universidad Nacional" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "text-black text-xl md:text-3xl lg:text-4xl tracking-widest font-black uppercase mt-1 mb-1 drop-shadow-sm", children: "Hermilio Valdiz\xE1n" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-gray-800 text-[10px] md:text-xs tracking-[0.3em] md:tracking-[0.4em] uppercase font-bold", children: "Carrera \xB7 Matem\xE1tica y F\xEDsica" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "h-20 md:h-28 w-24 md:w-36 flex items-center justify-end shrink-0 hover:scale-110 transition-transform duration-300", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "img",
                {
                  src: "https://webs.unheval.edu.pe/public/uploads/archivos/generico/147/0_147_1760999511_0.png",
                  alt: "UNHEVAL",
                  className: "h-full w-full object-contain object-right drop-shadow-md mix-blend-multiply",
                  onError: (e) => {
                    e.target.style.display = "none";
                    e.target.nextElementSibling?.classList.remove("hidden");
                  }
                }
              ) })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          import_react4.motion.div,
          {
            className: "flex flex-col items-start justify-center flex-1 w-full pl-0 min-h-[30vh]",
            animate: { x: mousePosition.x * 1.2, y: mousePosition.y * 1.2 },
            transition: { type: "spring", stiffness: 80, damping: 25 },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                import_react4.motion.h1,
                {
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 1 },
                  className: "text-[32px] md:text-[56px] xl:text-[72px] leading-[1.1] font-black text-black tracking-tight font-sans drop-shadow-sm",
                  children: [
                    "Principios \xE9ticos aplicados",
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("br", {}),
                    "a la investigaci\xF3n cualitativa."
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                import_react4.motion.div,
                {
                  initial: { opacity: 0, x: -20 },
                  animate: { opacity: 1, x: 0 },
                  transition: { duration: 1, delay: 1 },
                  className: "w-full flex justify-start md:pl-24 mt-6 md:mt-8",
                  children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-[#2563eb] text-lg md:text-[24px] italic font-serif font-bold", children: "Investigar tambi\xE9n es una forma de cuidar." })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "w-full border-t border-black/20 pt-3 md:pt-4 mt-2 md:mt-4 shrink-0 relative bg-white", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-col md:flex-row justify-between items-start gap-4 px-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            import_react4.motion.div,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: 1.5 },
              whileHover: { scale: 1.02 },
              className: "flex flex-col space-y-1 cursor-default",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h4", { className: "text-[#2563eb] text-[10px] md:text-[12px] tracking-[0.4em] md:tracking-[0.5em] font-black uppercase mb-1", children: "Docente" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-black font-black text-xs md:text-[15px] tracking-widest", children: "Dra. GAVIDIA MEDRANO JUDITH ESTHER" })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            import_react4.motion.div,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: 1.8 },
              className: "flex flex-col space-y-1 md:items-end md:text-right mt-2 md:mt-0",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h4", { className: "text-[#2563eb] text-[10px] md:text-[12px] tracking-[0.4em] md:tracking-[0.5em] font-black uppercase mb-1", children: "Estudiantes" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-col space-y-1 text-black font-black text-[11px] md:text-[14px] tracking-widest", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_react4.motion.p, { whileHover: { x: -10, color: "#2563eb" }, className: "transition-colors cursor-default uppercase", children: "CATON ALANIA FRAN" }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_react4.motion.p, { whileHover: { x: -10, color: "#2563eb" }, className: "transition-colors cursor-default uppercase", children: "ESPINOZA AQUINO CLARITA BERENICE" }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_react4.motion.p, { whileHover: { x: -10, color: "#2563eb" }, className: "transition-colors cursor-default uppercase", children: "ECHEVARRIA CARDENAS ZENOVIO" })
                ] })
              ]
            }
          )
        ] }) })
      ] })
    ] });
  }
  function Slide2({ onNext, onPrev }) {
    const [step, setStep] = (0, import_react3.useState)(0);
    useSlideControls(step, 0, setStep, onNext, onPrev);
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(SlideContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "relative flex flex-col items-center w-full max-w-5xl", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex w-full items-center justify-between", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          import_react4.motion.div,
          {
            initial: { opacity: 0, x: -50 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 1 },
            className: "text-4xl md:text-5xl lg:text-6xl font-light text-right w-5/12 text-gray-600",
            children: [
              "\xBFInvestigamos ",
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "font-extrabold text-blue-600 uppercase tracking-wide", children: "Sobre" }),
              " las personas..."
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          import_react4.motion.div,
          {
            initial: { height: 0 },
            animate: { height: "30vh" },
            transition: { duration: 1.5, delay: 0.5 },
            className: "w-[3px] bg-gray-300 mx-8 md:mx-12 lg:mx-16"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          import_react4.motion.div,
          {
            initial: { opacity: 0, x: 50 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 1, delay: 1.5 },
            className: "text-4xl md:text-5xl lg:text-6xl font-light text-left w-5/12 text-gray-600",
            children: [
              "...o ",
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "font-extrabold text-[#1565C0] uppercase tracking-wide", children: "Con" }),
              " ellas?"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        import_react4.motion.p,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1, delay: 2.5 },
          className: "mt-16 md:mt-24 text-black text-xl md:text-2xl font-bold tracking-widest uppercase",
          children: "La preposici\xF3n lo cambia todo."
        }
      )
    ] }) });
  }

  // src/components/Slides3_5.tsx
  var import_react7 = __require("react");
  var import_react8 = __require("motion/react");

  // node_modules/lucide-react/dist/esm/createLucideIcon.js
  var import_react6 = __require("react");

  // node_modules/lucide-react/dist/esm/shared/src/utils.js
  var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  var toCamelCase = (string) => string.replace(
    /^([A-Z])|[\s-_]+(\w)/g,
    (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
  );
  var toPascalCase = (string) => {
    const camelCase = toCamelCase(string);
    return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
  };
  var mergeClasses = (...classes) => classes.filter((className, index, array) => {
    return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
  }).join(" ").trim();
  var hasA11yProp = (props) => {
    for (const prop in props) {
      if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
        return true;
      }
    }
  };

  // node_modules/lucide-react/dist/esm/Icon.js
  var import_react5 = __require("react");

  // node_modules/lucide-react/dist/esm/defaultAttributes.js
  var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };

  // node_modules/lucide-react/dist/esm/Icon.js
  var Icon = (0, import_react5.forwardRef)(
    ({
      color = "currentColor",
      size = 24,
      strokeWidth = 2,
      absoluteStrokeWidth,
      className = "",
      children,
      iconNode,
      ...rest
    }, ref) => (0, import_react5.createElement)(
      "svg",
      {
        ref,
        ...defaultAttributes,
        width: size,
        height: size,
        stroke: color,
        strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
        className: mergeClasses("lucide", className),
        ...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
        ...rest
      },
      [
        ...iconNode.map(([tag, attrs]) => (0, import_react5.createElement)(tag, attrs)),
        ...Array.isArray(children) ? children : [children]
      ]
    )
  );

  // node_modules/lucide-react/dist/esm/createLucideIcon.js
  var createLucideIcon = (iconName, iconNode) => {
    const Component = (0, import_react6.forwardRef)(
      ({ className, ...props }, ref) => (0, import_react6.createElement)(Icon, {
        ref,
        iconNode,
        className: mergeClasses(
          `lucide-${toKebabCase(toPascalCase(iconName))}`,
          `lucide-${iconName}`,
          className
        ),
        ...props
      })
    );
    Component.displayName = toPascalCase(iconName);
    return Component;
  };

  // node_modules/lucide-react/dist/esm/icons/ban.js
  var __iconNode = [
    ["path", { d: "M4.929 4.929 19.07 19.071", key: "196cmz" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ];
  var Ban = createLucideIcon("ban", __iconNode);

  // node_modules/lucide-react/dist/esm/icons/check.js
  var __iconNode2 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
  var Check = createLucideIcon("check", __iconNode2);

  // node_modules/lucide-react/dist/esm/icons/circle-user.js
  var __iconNode3 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
    ["path", { d: "M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662", key: "154egf" }]
  ];
  var CircleUser = createLucideIcon("circle-user", __iconNode3);

  // node_modules/lucide-react/dist/esm/icons/earth.js
  var __iconNode4 = [
    ["path", { d: "M21.54 15H17a2 2 0 0 0-2 2v4.54", key: "1djwo0" }],
    [
      "path",
      {
        d: "M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17",
        key: "1tzkfa"
      }
    ],
    ["path", { d: "M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05", key: "14pb5j" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ];
  var Earth = createLucideIcon("earth", __iconNode4);

  // node_modules/lucide-react/dist/esm/icons/file-text.js
  var __iconNode5 = [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M10 9H8", key: "b1mrlr" }],
    ["path", { d: "M16 13H8", key: "t4e002" }],
    ["path", { d: "M16 17H8", key: "z1uh3a" }]
  ];
  var FileText = createLucideIcon("file-text", __iconNode5);

  // node_modules/lucide-react/dist/esm/icons/git-branch.js
  var __iconNode6 = [
    ["line", { x1: "6", x2: "6", y1: "3", y2: "15", key: "17qcm7" }],
    ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
    ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
    ["path", { d: "M18 9a9 9 0 0 1-9 9", key: "n2h4wq" }]
  ];
  var GitBranch = createLucideIcon("git-branch", __iconNode6);

  // node_modules/lucide-react/dist/esm/icons/heart-pulse.js
  var __iconNode7 = [
    [
      "path",
      {
        d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
        key: "mvr1a0"
      }
    ],
    ["path", { d: "M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27", key: "auskq0" }]
  ];
  var HeartPulse = createLucideIcon("heart-pulse", __iconNode7);

  // node_modules/lucide-react/dist/esm/icons/lock-open.js
  var __iconNode8 = [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
  ];
  var LockOpen = createLucideIcon("lock-open", __iconNode8);

  // node_modules/lucide-react/dist/esm/icons/lock.js
  var __iconNode9 = [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
  ];
  var Lock = createLucideIcon("lock", __iconNode9);

  // node_modules/lucide-react/dist/esm/icons/users.js
  var __iconNode10 = [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
  ];
  var Users = createLucideIcon("users", __iconNode10);

  // src/components/Slides3_5.tsx
  var import_jsx_runtime3 = __require("react/jsx-runtime");
  function Slide3({ onNext, onPrev }) {
    const [step, setStep] = (0, import_react7.useState)(0);
    useSlideControls(step, 3, setStep, onNext, onPrev);
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(SlideContainer, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "absolute top-8 w-64 flex justify-between space-x-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: `h-1 flex-1 transition-all duration-500 ${step >= 1 ? "bg-blue-1" : "bg-gray-800"}` }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: `h-1 flex-1 transition-all duration-500 ${step >= 2 ? "bg-gold" : "bg-gray-800"}` }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: `h-1 flex-1 transition-all duration-500 ${step >= 3 ? "bg-green-1" : "bg-gray-800"}` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "relative flex flex-col items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "relative z-10 flex items-center justify-center p-8 bg-blue-50 rounded-full mb-16 shadow-xl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            import_react8.motion.div,
            {
              animate: { scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] },
              transition: { repeat: Infinity, duration: 2 },
              className: "absolute inset-0 border-2 border-blue-600 rounded-full"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { className: "text-black font-black text-3xl md:text-4xl text-center", children: "\xC9tica en investigaci\xF3n" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex space-x-12 md:space-x-24 -mt-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex flex-col items-center", children: [
            step >= 1 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              import_react8.motion.div,
              {
                initial: { height: 0 },
                animate: { height: 60 },
                className: "w-[3px] bg-blue-600 mb-4"
              }
            ),
            step >= 1 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_react8.motion.div, { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, className: "space-y-4 text-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { className: "text-blue-600 font-black text-2xl md:text-3xl uppercase mb-6", children: "Reconocimiento" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Node, { text: "Autonom\xEDa" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Node, { text: "Beneficencia" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Node, { text: "No maleficencia" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex flex-col items-center mt-12", children: [
            step >= 2 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              import_react8.motion.div,
              {
                initial: { height: 0 },
                animate: { height: 60 },
                className: "w-[3px] bg-orange-500 mb-4"
              }
            ),
            step >= 2 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_react8.motion.div, { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, className: "space-y-4 text-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { className: "text-orange-500 font-black text-2xl md:text-3xl uppercase mb-6", children: "Protecci\xF3n" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Node, { text: "Consentimiento" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Node, { text: "Confidencialidad" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Node, { text: "Vulnerables" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex flex-col items-center", children: [
            step >= 3 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              import_react8.motion.div,
              {
                initial: { height: 0 },
                animate: { height: 60 },
                className: "w-[3px] bg-green-600 mb-4"
              }
            ),
            step >= 3 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_react8.motion.div, { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, className: "space-y-4 text-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { className: "text-green-600 font-black text-2xl md:text-3xl uppercase mb-6", children: "Justicia y rigor" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Node, { text: "Justicia" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Node, { text: "Integridad" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Node, { text: "Reflexividad" })
            ] })
          ] })
        ] })
      ] })
    ] });
  }
  function Node({ text }) {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "bg-white border border-gray-200 px-6 py-2 md:py-3 rounded-lg text-lg md:text-xl font-bold text-gray-800 shadow-md", children: text });
  }
  function Slide4({ onNext, onPrev }) {
    const [step, setStep] = (0, import_react7.useState)(0);
    useSlideControls(step, 4, setStep, onNext, onPrev);
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(SlideContainer, { bg: "bg-transparent relative", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "absolute inset-0 z-0 flex items-center justify-center opacity-[0.03]", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("svg", { viewBox: "0 0 24 24", fill: "currentColor", className: "w-[80vh] h-[80vh] text-blue-600", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "z-10 flex flex-col items-center justify-center w-full max-w-6xl px-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
          import_react8.motion.h1,
          {
            initial: { opacity: 0, y: -20 },
            animate: { opacity: 1, y: 0 },
            className: "text-6xl md:text-[84px] leading-[1] font-black uppercase tracking-tighter text-black mb-24 drop-shadow-sm text-center",
            children: [
              "El participante",
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("br", {}),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-blue-600", children: "no es tuyo." })
            ]
          }
        ),
        step >= 1 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center space-x-6 mb-24", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(FlowBox, { title: "SUJETO MORAL" }),
          step >= 2 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Arrow, {}),
          step >= 2 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(FlowBox, { title: "DECISI\xD3N LIBRE" }),
          step >= 3 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Arrow, {}),
          step >= 3 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(FlowBox, { title: "CONSENTIMIENTO REAL" })
        ] }),
        step >= 4 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
          import_react8.motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            className: "flex flex-col items-center space-y-12",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "text-4xl font-mono text-gray-600 bg-gray-100 px-8 py-4 rounded font-bold border border-gray-200 shadow-inner", children: [
                "[ SUJETO ] ",
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-red-500 font-black mx-4", children: "\u2260" }),
                " [ OBJETO ]"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "text-blue-600 text-3xl font-light tracking-wide mt-8", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "font-bold", children: "Investigar sin autonom\xEDa" }),
                " = explotar, no estudiar."
              ] })
            ]
          }
        )
      ] })
    ] });
  }
  function FlowBox({ title }) {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      import_react8.motion.div,
      {
        initial: { opacity: 0, scale: 0.9 },
        animate: { opacity: 1, scale: 1 },
        className: "border-2 border-blue-500 bg-blue-50 px-8 py-4 rounded-xl shadow-md",
        children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "font-bold text-blue-900 tracking-widest text-lg", children: title })
      }
    );
  }
  function Arrow() {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      import_react8.motion.div,
      {
        initial: { width: 0, opacity: 0 },
        animate: { width: 60, opacity: 1 },
        className: "h-[3px] bg-blue-500 relative",
        children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "absolute right-0 -top-[5px] border-[6px] border-transparent border-l-blue-500" })
      }
    );
  }
  function Slide5({ onNext, onPrev }) {
    const [step, setStep] = (0, import_react7.useState)(0);
    useSlideControls(step, 2, setStep, onNext, onPrev);
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(SlideContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex w-full h-full relative p-12", children: [
      step >= 1 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        import_react8.motion.div,
        {
          initial: { height: 0 },
          animate: { height: "100%" },
          className: "absolute left-1/2 top-0 w-[2px] bg-gray-300 z-20"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "w-1/2 flex flex-col items-center justify-center p-16 relative", children: step >= 1 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_react8.motion.div, { initial: { opacity: 0, x: -30 }, animate: { opacity: 1, x: 0 }, className: "flex flex-col items-center text-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(HeartPulse, { className: "w-24 h-24 md:w-32 md:h-32 text-green-600 mb-8", strokeWidth: 1.5 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { className: "text-4xl md:text-5xl lg:text-6xl font-black text-black mb-12 uppercase tracking-tight", children: "Investigar para sumar." }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex flex-col items-center w-full", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-end justify-center space-x-12 mb-4 h-40 border-b border-gray-300 w-full relative", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_react8.motion.div, { initial: { height: 0 }, animate: { height: "120px" }, className: "w-20 bg-green-500 border-2 border-green-600 rounded-t-sm flex items-start justify-center pt-2 shadow-lg", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-sm font-bold text-white transform -rotate-90 mt-10", children: "BENEFICIO" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_react8.motion.div, { initial: { height: 0 }, animate: { height: "40px" }, className: "w-20 bg-red-500 border-2 border-red-600 rounded-t-sm flex items-start justify-center pt-2 shadow-sm", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-sm font-bold text-white transform -rotate-90 mt-8", children: "RIESGO" }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "text-green-600 font-bold text-xl md:text-2xl mt-6 italic", children: "El bien debe superar el riesgo." })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "w-1/2 flex flex-col items-center justify-center p-16 relative", children: step >= 2 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_react8.motion.div, { initial: { opacity: 0, x: 30 }, animate: { opacity: 1, x: 0 }, className: "flex flex-col items-center text-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Ban, { className: "w-24 h-24 md:w-32 md:h-32 text-orange-600 mb-8", strokeWidth: 1.5 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { className: "text-4xl md:text-5xl lg:text-6xl font-black text-black mb-12 uppercase tracking-tight", children: "El da\xF1o invisible tambi\xE9n duele." }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "w-full flex flex-col items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center justify-between w-full text-sm md:text-base font-black text-orange-600 tracking-wider mb-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "F\xCDSICO" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-gray-400", children: "\u2014" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "EMOCIONAL" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-gray-400", children: "\u2014" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "SIMB\xD3LICO" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "w-full h-[4px] bg-gradient-to-r from-orange-300 via-orange-500 to-red-600 rounded-full mb-8 shadow-sm" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "text-orange-600 font-bold text-xl md:text-2xl italic", children: "No todo da\xF1o deja marca visible." })
        ] })
      ] }) })
    ] }) });
  }

  // src/components/Slides6_8.tsx
  var import_react9 = __require("react");
  var import_react10 = __require("motion/react");
  var import_jsx_runtime4 = __require("react/jsx-runtime");
  function Slide6({ onNext, onPrev }) {
    const [step, setStep] = (0, import_react9.useState)(0);
    useSlideControls(step, 4, setStep, onNext, onPrev);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(SlideContainer, { bg: "bg-transparent relative overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "absolute inset-0 z-0 opacity-10 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("svg", { viewBox: "0 0 100 100", className: "w-[120vw] h-[120vh] filter blur-xl text-blue-300 transform -rotate-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { fill: "none", stroke: "currentColor", strokeWidth: "0.5", d: "M10,50 Q30,10 50,50 T90,50" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { fill: "none", stroke: "currentColor", strokeWidth: "0.2", d: "M20,60 Q40,90 60,40" })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "z-10 flex flex-col items-center max-w-5xl w-full", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
          import_react10.motion.h1,
          {
            initial: { opacity: 0, y: -20 },
            animate: { opacity: 1, y: 0 },
            className: "text-6xl md:text-[84px] leading-[1] font-black uppercase tracking-tighter text-black mb-20 drop-shadow-sm text-center",
            children: [
              "No es una firma.",
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("br", {}),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-blue-600", children: "Es un proceso." })
            ]
          }
        ),
        step >= 1 && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "relative mb-32 flex justify-center w-full", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex items-center space-x-8", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(PhaseNode, { text: "LIBRE" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Arrow2, {}),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(PhaseNode, { text: "VOLUNTARIO" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Arrow2, {}),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(PhaseNode, { text: "INFORMADO" })
          ] }),
          step >= 2 && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
            import_react10.motion.div,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              className: "absolute -bottom-16 w-3/4 left-1/8 flex flex-col items-center",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "w-full h-[2px] border-b-2 border-dashed border-gray-400 relative", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "absolute -left-2 -top-1 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-r-[8px] border-r-gray-400" }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "absolute left-0 top-0 h-4 border-l-2 border-dashed border-gray-400 w-full rounded-b-xl", style: { borderTop: "none" } })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-gray-600 mt-4 text-base md:text-lg font-bold", children: "Puede revocarse en cualquier momento" })
              ]
            }
          )
        ] }),
        step >= 3 && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
          import_react10.motion.div,
          {
            initial: { opacity: 0, y: 50 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 1 },
            className: "w-full max-w-2xl flex flex-col items-center relative",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "w-full h-[2px] bg-blue-300 mb-0 opacity-100 relative", children: step >= 4 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_react10.motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, className: "absolute -top-12 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-8 py-3 shadow-lg font-black text-xl rounded-t-md", children: "La firma" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "w-3/4 h-56 bg-gradient-to-b from-blue-100 to-transparent clip-path-iceberg flex flex-col pt-16 items-center text-center px-8 border-x border-b border-blue-200 rounded-b-[100px]", children: step >= 4 && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_react10.motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.5 }, className: "text-blue-900 font-bold text-xl md:text-2xl leading-relaxed", children: [
                "Explicaci\xF3n real \xB7 Comprensi\xF3n",
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("br", {}),
                "Confianza \xB7 Tiempo"
              ] }) })
            ]
          }
        )
      ] })
    ] });
  }
  function PhaseNode({ text }) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      import_react10.motion.div,
      {
        initial: { scale: 0.8, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        className: "bg-blue-600 text-white font-black px-8 py-4 rounded-full flex items-center justify-center min-w-[160px] text-lg shadow-lg",
        children: text
      }
    );
  }
  function Arrow2() {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_react10.motion.div, { initial: { width: 0 }, animate: { width: 40 }, className: "h-[3px] bg-blue-600 relative", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "absolute right-0 -top-[5px] border-[6px] border-transparent border-l-blue-600" }) });
  }
  function Slide7({ onNext, onPrev }) {
    const [step, setStep] = (0, import_react9.useState)(0);
    useSlideControls(step, 5, setStep, onNext, onPrev);
    const handleLockClick = (e) => {
      e.stopPropagation();
      if (step === 0) setStep(1);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(SlideContainer, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
        import_react10.motion.h1,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          className: "text-5xl md:text-[84px] leading-[1] font-black uppercase tracking-tighter text-black mb-16 text-center",
          children: [
            "La confianza no se firma.",
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-blue-600", children: "Se construye." })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-col items-center mb-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          import_react10.motion.button,
          {
            onClick: handleLockClick,
            className: "text-blue-600 focus:outline-none mb-8 cursor-pointer hover:scale-110 transition-transform",
            children: step === 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(LockOpen, { size: 100, strokeWidth: 1.5 }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Lock, { size: 100, strokeWidth: 2 })
          }
        ),
        step === 0 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-sm text-blue-600/70 font-bold uppercase tracking-widest", children: "Clic para proteger" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-col items-center space-y-4 w-full max-w-md", children: [
        step >= 2 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(DataNode, { text: "Datos del participante" }),
        step >= 3 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(DownArrow, {}),
        step >= 3 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(DataNode, { text: "Seud\xF3nimos / anonimizaci\xF3n" }),
        step >= 4 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(DownArrow, {}),
        step >= 4 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(DataNode, { text: "Custodia segura" }),
        step >= 5 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(DownArrow, {}),
        step >= 5 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(DataNode, { text: "Publicaci\xF3n protegida" })
      ] }),
      step >= 5 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        import_react10.motion.p,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.5 },
          className: "mt-16 text-2xl md:text-3xl text-blue-600 font-bold tracking-wide",
          children: "Identidad protegida. Confianza garantizada."
        }
      )
    ] });
  }
  function DataNode({ text }) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      import_react10.motion.div,
      {
        initial: { opacity: 0, y: -10 },
        animate: { opacity: 1, y: 0 },
        className: "w-full border-2 border-blue-600 bg-blue-50 py-4 text-center rounded-lg text-blue-900 font-bold text-lg tracking-widest shadow-md",
        children: text
      }
    );
  }
  function DownArrow() {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_react10.motion.div, { initial: { height: 0 }, animate: { height: 24 }, className: "w-[3px] bg-blue-600 relative", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "absolute -bottom-1 -left-[5px] border-[6px] border-transparent border-t-blue-600" }) });
  }
  function Slide8({ onNext, onPrev }) {
    const [step, setStep] = (0, import_react9.useState)(0);
    useSlideControls(step, 3, setStep, onNext, onPrev);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(SlideContainer, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
        import_react10.motion.h1,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          className: "text-5xl md:text-[72px] lg:text-[84px] leading-[1] font-black uppercase tracking-tighter text-black mb-20 text-center",
          children: [
            "Proteger m\xE1s a quienes",
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-green-600", children: "m\xE1s lo necesitan." })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "relative flex justify-center items-end h-48 w-full max-w-lg mb-20 border-b-2 border-gray-300", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex space-x-6 mb-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("svg", { viewBox: "0 0 24 24", fill: "currentColor", className: "w-20 h-20 text-blue-600 opacity-90", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("svg", { viewBox: "0 0 24 24", fill: "currentColor", className: "w-20 h-20 text-blue-600 opacity-90", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" }) })
        ] }),
        step >= 1 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          import_react10.motion.svg,
          {
            initial: { pathLength: 0 },
            animate: { pathLength: 1 },
            transition: { duration: 1.5, ease: "easeInOut" },
            className: "absolute top-0 w-full h-full text-green-600",
            viewBox: "0 0 100 50",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "3",
            preserveAspectRatio: "none",
            children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M 10 50 Q 50 0 90 50", strokeDasharray: "1", strokeDashoffset: "0" })
          }
        )
      ] }),
      step >= 2 && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_react10.motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, className: "grid grid-cols-2 gap-8 w-full max-w-3xl mb-16", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(VulnNode, { text: "Ni\xF1os" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(VulnNode, { text: "Migrantes" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(VulnNode, { text: "Sobrevivientes de trauma" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(VulnNode, { text: "Comunidades ind\xEDgenas" })
      ] }),
      step >= 3 && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_react10.motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, className: "w-full max-w-3xl flex flex-col items-center mt-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex justify-between w-full text-sm md:text-base font-bold text-gray-500 mb-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "BAJA" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-green-600", children: "ALTA" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "relative w-full h-2 bg-gray-200 mb-6 rounded-full overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          import_react10.motion.div,
          {
            initial: { width: "0%" },
            animate: { width: "100%" },
            transition: { duration: 2, ease: "easeOut" },
            className: "absolute left-0 top-0 h-full bg-green-600"
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { className: "text-black font-medium text-xl md:text-2xl text-center", children: [
          "A mayor vulnerabilidad \u2192 ",
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-green-600 font-black", children: "mayor responsabilidad \xE9tica" })
        ] })
      ] })
    ] });
  }
  function VulnNode({ text }) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "border border-gray-300 bg-gray-50 py-4 text-center rounded-lg text-lg md:text-xl font-bold tracking-wide text-gray-800 shadow-sm", children: text });
  }

  // src/components/Slides9_11.tsx
  var import_react11 = __require("react");
  var import_react12 = __require("motion/react");
  var import_jsx_runtime5 = __require("react/jsx-runtime");
  function Slide9({ onNext, onPrev }) {
    const [step, setStep] = (0, import_react11.useState)(0);
    useSlideControls(step, 4, setStep, onNext, onPrev);
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(SlideContainer, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "absolute inset-0 z-0 bg-gradient-to-br from-green-50 to-transparent opacity-100" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        import_react12.motion.h1,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          className: "text-5xl md:text-[72px] font-black text-black leading-[1] mb-24 z-10 text-center tracking-tighter uppercase",
          children: [
            "\xBFQui\xE9n se queda con",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-green-600", children: "lo que t\xFA das?" })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "relative flex justify-between items-start w-full max-w-5xl z-10", children: [
        step >= 1 && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_react12.motion.div, { initial: { opacity: 0, x: -30 }, animate: { opacity: 1, x: 0 }, className: "w-1/3 flex flex-col items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { className: "text-xl md:text-2xl font-black bg-blue-600 text-white px-8 py-3 rounded-full mb-6 shadow-md tracking-widest", children: "INVESTIGADOR" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "text-center text-gray-500 font-bold text-sm md:text-base mb-4 uppercase tracking-widest", children: "extrae:" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("ul", { className: "space-y-4 text-center text-black font-bold text-lg md:text-xl", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: "historias" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: "vivencias" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { children: "datos" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "w-1/3 flex flex-col items-center justify-center mt-16 px-4 h-full relative", children: [
          step >= 2 && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_react12.motion.div, { initial: { width: 0 }, animate: { width: "100%" }, className: "h-[3px] bg-green-600 relative mb-20 w-full", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "absolute right-0 -top-[7.5px] border-[8px] border-transparent border-l-green-600" }) }),
          step >= 4 && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_react12.motion.div, { initial: { width: 0 }, animate: { width: "100%" }, transition: { duration: 1 }, className: "h-[3px] border-b-[3px] border-dashed border-blue-600 relative w-full flex justify-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "absolute left-0 -top-[7.5px] border-[8px] border-transparent border-r-blue-600" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "absolute -bottom-10 text-blue-900 text-base font-bold whitespace-nowrap bg-white px-4 border border-blue-200 rounded py-1 shadow-sm", children: "La deuda que pocos saldan" })
          ] })
        ] }),
        step >= 3 && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_react12.motion.div, { initial: { opacity: 0, x: 30 }, animate: { opacity: 1, x: 0 }, className: "w-1/3 flex flex-col items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { className: "text-xl md:text-2xl font-black bg-green-100 text-green-700 px-8 py-3 border-2 border-green-300 rounded-full mb-6 tracking-widest shadow-sm", children: "COMUNIDAD" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "text-center text-gray-500 font-bold text-sm md:text-base mb-4 uppercase tracking-widest", children: "recibe:" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "text-7xl md:text-[100px] font-black text-gray-300 mt-2", children: "?" })
        ] })
      ] })
    ] });
  }
  function Slide10({ onNext, onPrev }) {
    const [step, setStep] = (0, import_react11.useState)(0);
    useSlideControls(step, 4, setStep, onNext, onPrev);
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(SlideContainer, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        import_react12.motion.h1,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          className: "text-5xl md:text-[64px] font-black text-black leading-[1] mb-16 text-center z-10 tracking-tighter uppercase",
          children: [
            "Lo que viste.",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-green-600", children: "No lo que quer\xEDas ver." })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex flex-col items-center justify-center relative w-full max-w-4xl mb-16", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("svg", { viewBox: "0 0 24 24", className: "w-48 h-48 text-green-600 opacity-5 absolute", fill: "none", stroke: "currentColor", strokeWidth: "1", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("polygon", { points: "12 2 22 12 12 22 2 12 12 2" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "z-10 w-full flex flex-col items-center space-y-12", children: [
          step >= 1 && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "w-full flex items-center justify-center space-x-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "w-48 text-right text-black font-bold text-xl uppercase tracking-widest", children: "Lo que dijo" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_react12.motion.div, { initial: { width: 0 }, animate: { width: 400 }, className: "h-[4px] bg-gray-400 rounded-full" })
          ] }),
          step >= 2 && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "w-full flex items-center justify-center space-x-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "w-48 text-right text-red-600 font-bold text-lg uppercase tracking-wide", children: "Lo que se distorsiona" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_react12.motion.div, { initial: { width: 0 }, animate: { width: 400 }, className: "h-6 overflow-hidden relative", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("svg", { viewBox: "0 0 300 20", preserveAspectRatio: "none", className: "w-full h-full text-red-500", fill: "none", stroke: "currentColor", strokeWidth: "3", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M0,10 Q25,0 50,10 T100,10 T150,10 T200,10 T250,10 T300,10" }) }) })
          ] })
        ] })
      ] }),
      step >= 3 && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex flex-col space-y-4 mb-20 bg-gray-50 border border-gray-200 px-12 py-8 rounded-xl shadow-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CheckItem, { text: "Transcripci\xF3n fiel" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CheckItem, { text: "Sin omisiones estrat\xE9gicas", delay: 0.2 }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CheckItem, { text: "Sin adornos interpretativos", delay: 0.4 })
      ] }),
      step >= 4 && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_react12.motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, className: "w-full max-w-xl flex flex-col items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex justify-between w-full text-sm md:text-base font-bold mb-4 tracking-widest", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-red-500", children: "DISTORSI\xD3N" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-green-600", children: "FIDELIDAD" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "relative w-full h-2 bg-gray-200 rounded-full", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          import_react12.motion.div,
          {
            initial: { left: "0%" },
            animate: { left: "100%" },
            transition: { duration: 1.5, ease: "easeOut" },
            className: "absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-green-600 rounded-full shadow-md",
            style: { transform: "translate(-50%, -50%)" }
          }
        ) })
      ] })
    ] });
  }
  function CheckItem({ text, delay = 0 }) {
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
      import_react12.motion.div,
      {
        initial: { opacity: 0, x: -20 },
        animate: { opacity: 1, x: 0 },
        transition: { delay },
        className: "flex items-center space-x-4 text-black text-xl font-bold",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "bg-green-100 p-2 rounded-full text-green-700 shadow-sm border border-green-200", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Check, { size: 20, strokeWidth: 3 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "tracking-wide uppercase", children: text })
        ]
      }
    );
  }
  function Slide11({ onNext, onPrev }) {
    const [step, setStep] = (0, import_react11.useState)(0);
    useSlideControls(step, 4, setStep, onNext, onPrev);
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(SlideContainer, { bg: "bg-white relative overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        import_react12.motion.h1,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          className: "text-5xl md:text-[72px] lg:text-[84px] leading-[1] font-black uppercase tracking-tighter text-black mb-20 text-center z-10",
          children: [
            "T\xFA tambi\xE9n eres",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-green-600", children: "parte del dato." })
          ]
        }
      ),
      step >= 3 && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "absolute inset-0 z-0 overflow-hidden pointer-events-none text-black opacity-[0.03]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_react12.motion.div, { initial: { opacity: 0, y: 50 }, animate: { opacity: 1, y: 0 }, transition: { duration: 2 }, className: "absolute top-32 left-20 text-5xl font-black italic", children: "\xBFDesde d\xF3nde miro?" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_react12.motion.div, { initial: { opacity: 0, y: -50 }, animate: { opacity: 1, y: 0 }, transition: { duration: 2, delay: 0.5 }, className: "absolute bottom-40 right-20 text-5xl font-black italic", children: "\xBFQu\xE9 traigo conmigo?" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_react12.motion.div, { initial: { opacity: 0, x: -50 }, animate: { opacity: 1, x: 0 }, transition: { duration: 2, delay: 1 }, className: "absolute top-1/2 left-10 text-5xl font-black italic", children: "\xBFQu\xE9 beneficio busco?" })
      ] }),
      step >= 1 && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "relative flex flex-col items-center justify-center w-[500px] h-[500px] z-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "absolute top-0 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "text-xl md:text-2xl font-black text-green-800 bg-green-100 px-8 py-3 rounded-full border-2 border-green-300 shadow-md tracking-widest uppercase", children: "INVESTIGADOR" }) }),
        step >= 2 && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_react12.motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, className: "absolute right-0 top-1/3 flex flex-col items-center transform translate-x-12", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-sm font-bold text-gray-500 mb-2 uppercase tracking-widest", children: "observa \u2193" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "text-2xl md:text-3xl font-black text-white bg-gray-800 px-10 py-3 rounded-lg shadow-xl tracking-widest", children: "DATO" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-sm font-bold text-gray-500 mt-2 uppercase tracking-widest", children: "\u2193 contiene" })
        ] }),
        step >= 2 && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_react12.motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, className: "absolute bottom-0 text-center", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "text-xl md:text-2xl font-black text-red-700 bg-red-50 px-8 py-3 rounded-full border-2 border-red-300 shadow-md tracking-widest uppercase", children: "SESGOS / POSICI\xD3N" }) }),
        step >= 2 && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_react12.motion.svg, { initial: { opacity: 0 }, animate: { opacity: 1 }, className: "absolute inset-0 w-full h-full pb-8 pr-12 pl-4", viewBox: "0 0 100 100", fill: "none", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M 20 80 C -10 50, 10 20, 35 15", stroke: "#2563eb", strokeWidth: "1.5", strokeDasharray: "4 4" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("polygon", { points: "35,15 28,10 27,18", fill: "#2563eb" })
        ] }),
        step >= 2 && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "absolute left-0 top-1/2 transform -translate-x-4 -translate-y-1/2 text-sm text-blue-600 font-bold -rotate-90 uppercase tracking-widest", children: "vuelve al investigador" })
      ] }),
      step >= 4 && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        import_react12.motion.div,
        {
          initial: { opacity: 0, scale: 0.9 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 1 },
          className: "absolute z-20 bg-white/90 px-16 py-10 rounded-2xl backdrop-blur-md border-4 border-blue-600 shadow-2xl",
          children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { className: "text-6xl lg:text-[84px] font-black text-blue-600 tracking-tighter uppercase", children: "\xBFDesde d\xF3nde miras t\xFA?" })
        }
      )
    ] });
  }

  // src/components/Slides12_14.tsx
  var import_react13 = __require("react");
  var import_react14 = __require("motion/react");
  var import_jsx_runtime6 = __require("react/jsx-runtime");
  function Slide12({ onNext, onPrev }) {
    const [step, setStep] = (0, import_react13.useState)(0);
    useSlideControls(step, 5, setStep, onNext, onPrev);
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(SlideContainer, { bg: "bg-white relative overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "absolute inset-0 z-0 bg-[linear-gradient(rgba(0,0,0,0.03)_2px,transparent_2px),linear-gradient(90deg,rgba(0,0,0,0.03)_2px,transparent_2px)] bg-[size:60px_60px]" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
        import_react14.motion.h1,
        {
          initial: { opacity: 0, y: -20 },
          animate: { opacity: 1, y: 0 },
          className: "text-5xl md:text-[64px] lg:text-[72px] font-black leading-[1] text-black mb-24 z-10 text-center uppercase tracking-tighter",
          children: [
            "La \xE9tica opera en ",
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-blue-600", children: "cuatro frentes." })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "relative w-full max-w-5xl grid grid-cols-2 gap-10 z-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          Quadrant,
          {
            show: step >= 1,
            icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Users, { className: "w-10 h-10 text-blue-600" }),
            title: "CON participantes",
            subtitle: "Autonom\xEDa \xB7 Consentimiento \xB7 Vulnerables",
            borderColor: "border-blue-600",
            bg: "bg-blue-50"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          Quadrant,
          {
            show: step >= 2,
            icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(FileText, { className: "w-10 h-10 text-green-600" }),
            title: "CON los datos",
            subtitle: "Confidencialidad \xB7 Integridad cient\xEDfica",
            borderColor: "border-green-600",
            bg: "bg-green-50"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          Quadrant,
          {
            show: step >= 3,
            icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(CircleUser, { className: "w-10 h-10 text-purple-600" }),
            title: "CON uno mismo",
            subtitle: "Reflexividad \xB7 Posicionalidad",
            borderColor: "border-purple-600",
            bg: "bg-purple-50"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          Quadrant,
          {
            show: step >= 4,
            icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Earth, { className: "w-10 h-10 text-orange-600" }),
            title: "CON la comunidad",
            subtitle: "Justicia \xB7 Devolver los resultados",
            borderColor: "border-orange-600",
            bg: "bg-orange-50"
          }
        ),
        step >= 5 && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          import_react14.motion.svg,
          {
            initial: { opacity: 0 },
            animate: { opacity: 0.1 },
            className: "absolute inset-0 w-full h-full pointer-events-none",
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M 10 10 L 90 90 M 90 10 L 10 90", stroke: "black", strokeWidth: "1", strokeDasharray: "2 2" })
          }
        )
      ] })
    ] });
  }
  function Quadrant({ show, icon, title, subtitle, borderColor, bg }) {
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_react14.AnimatePresence, { children: show && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
      import_react14.motion.div,
      {
        initial: { opacity: 0, scale: 0.8, y: 20 },
        animate: { opacity: 1, scale: 1, y: 0 },
        transition: { type: "spring", stiffness: 200, damping: 20 },
        className: `flex flex-col items-center text-center p-10 ${bg} border-2 rounded-2xl ${borderColor} shadow-md`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "mb-6 bg-white p-4 justify-center items-center flex rounded-full shadow-sm", children: icon }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h2", { className: "text-2xl font-black text-black mb-3 tracking-widest uppercase", children: title }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-gray-700 font-bold text-base leading-relaxed tracking-wide", children: subtitle })
        ]
      }
    ) });
  }
  function Slide13({ onNext, onPrev }) {
    const [step, setStep] = (0, import_react13.useState)(0);
    const [activeTooltip, setActiveTooltip] = (0, import_react13.useState)(null);
    useSlideControls(step, 4, setStep, onNext, onPrev);
    const dilemmas = [
      { left: "Tiempo acad\xE9mico", right: "Tiempo del informante", tip: "Presi\xF3n de publicar vs ritmos comunitarios naturales." },
      { left: "Identidad", right: "Transparencia", tip: "Ocultar detalles para proteger vs necesidad de contexto rico." },
      { left: "Intimidad", right: "Distancia profesional", tip: "Implicarse emocionalmente vs mantener neutralidad metodol\xF3gica." },
      { left: "Reciprocidad", right: "Consentimiento formal", tip: "El v\xEDnculo humano vs el documento legal y burocr\xE1tico." }
    ];
    const handleDilemmaClick = (e, index) => {
      e.stopPropagation();
      setActiveTooltip(activeTooltip === index ? null : index);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(SlideContainer, { bg: "bg-gray-50 relative overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "absolute inset-0 z-0 overflow-hidden opacity-[0.15]", children: [...Array(30)].map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        import_react14.motion.div,
        {
          animate: {
            y: [Math.random() * 800, -100],
            x: Math.random() * 1e3 - 500,
            opacity: [0, 1, 0]
          },
          transition: { duration: 5 + Math.random() * 5, repeat: Infinity, ease: "linear" },
          className: "absolute bottom-0 w-2 h-2 bg-blue-600 rounded-full",
          style: { left: `${Math.random() * 100}%` }
        },
        i
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
        import_react14.motion.h1,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          className: "text-5xl md:text-[64px] lg:text-[72px] font-black text-black mb-12 z-10 text-center uppercase tracking-tighter leading-[1]",
          children: [
            "La \xE9tica real vive en los ",
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-blue-600", children: "dilemas." })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "z-10 mb-12", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(GitBranch, { className: "w-16 h-16 text-gray-300 transform rotate-180", strokeWidth: 2 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "w-full max-w-4xl flex flex-col space-y-6 z-10 relative", children: dilemmas.map((d, index) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_react14.AnimatePresence, { children: step > index && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
        import_react14.motion.div,
        {
          initial: { opacity: 0, x: index % 2 === 0 ? -30 : 30 },
          animate: { opacity: 1, x: 0 },
          onClick: (e) => handleDilemmaClick(e, index),
          className: "relative flex items-center justify-between bg-white border-2 border-gray-200 px-10 py-5 rounded-xl text-lg md:text-xl font-bold cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors group shadow-sm",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "w-2/5 text-right text-gray-600 group-hover:text-blue-900 transition-colors uppercase tracking-widest", children: d.left }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "flex-1 flex justify-center text-blue-600 font-light", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-2xl mx-4", children: "\u27F7" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "w-2/5 text-left text-gray-600 group-hover:text-blue-900 transition-colors uppercase tracking-widest", children: d.right }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_react14.AnimatePresence, { children: activeTooltip === index && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              import_react14.motion.div,
              {
                initial: { opacity: 0, y: -10 },
                animate: { opacity: 1, y: 0 },
                exit: { opacity: 0, scale: 0.95 },
                className: "absolute -top-16 left-1/2 transform -translate-x-1/2 bg-gray-800 border-2 border-gray-900 text-white text-base md:text-lg font-medium px-6 py-3 rounded-lg shadow-2xl w-[360px] text-center z-50 pointer-events-none tracking-wide",
                children: d.tip
              }
            ) })
          ]
        }
      ) }, index)) }),
      step > 0 && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "absolute bottom-12 text-base text-gray-500 font-bold uppercase tracking-widest", children: "Haz clic en una tensi\xF3n para ver el dilema" })
    ] });
  }
  function Slide14({ onNext, onPrev }) {
    const [step, setStep] = (0, import_react13.useState)(0);
    useSlideControls(step, 4, setStep, onNext, onPrev);
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(SlideContainer, { bg: "bg-white", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-col items-center justify-center text-center max-w-5xl space-y-4", children: [
      step >= 0 && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_react14.motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1.5 }, className: "text-3xl md:text-[40px] font-black text-gray-600 uppercase tracking-widest leading-tight", children: "Cumplir con la \xE9tica" }),
      step >= 1 && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_react14.motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1.5 }, className: "text-3xl md:text-[40px] font-black text-gray-600 mb-8 uppercase tracking-widest leading-tight", children: "no es lo mismo" }),
      step >= 2 && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_react14.motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 2 }, className: "text-7xl md:text-[100px] lg:text-[120px] font-black text-blue-600 tracking-tighter uppercase mt-4 mb-24", children: "que SER \xE9tico." }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "mt-24 space-y-6", children: [
        step >= 3 && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_react14.motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 2 }, className: "text-2xl md:text-3xl font-medium text-gray-600 tracking-wide", children: "El manual dice qu\xE9 hacer." }),
        step >= 4 && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_react14.motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 2 }, className: "text-3xl md:text-4xl font-black text-black tracking-wide mt-4", children: "La \xE9tica dice por qu\xE9 hacerlo." })
      ] })
    ] }) });
  }

  // src/components/Slide15.tsx
  var import_react15 = __require("react");
  var import_react16 = __require("motion/react");
  var import_jsx_runtime7 = __require("react/jsx-runtime");
  function Slide15({ onNext, onPrev }) {
    const [step, setStep] = (0, import_react15.useState)(0);
    useSlideControls(step, 4, setStep, onNext, onPrev);
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(SlideContainer, { bg: "bg-white relative overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "absolute inset-0 flex items-center justify-center z-0", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "text-blue-600 text-3xl md:text-5xl tracking-widest font-black uppercase opacity-100", children: "Para reflexionar:" }) }),
      step >= 1 && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        SpeechBubble,
        {
          text: "\xBFEn tu investigaci\xF3n, el consentimiento fue real o fue un tr\xE1mite?",
          className: "top-24 left-16 md:left-32 w-80 md:w-96",
          initial: { x: -100, opacity: 0 },
          floatDelay: 0,
          theme: "blue"
        }
      ),
      step >= 2 && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        SpeechBubble,
        {
          text: "\xBFQu\xE9 har\xEDas si un participante te pide eliminar lo que ya cont\xF3?",
          className: "top-40 right-16 md:right-32 w-80 md:w-96",
          initial: { x: 100, opacity: 0 },
          floatDelay: 1,
          tailRight: true,
          theme: "green"
        }
      ),
      step >= 3 && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        SpeechBubble,
        {
          text: "\xBFDevolviste algo a los que te dieron sus historias?",
          className: "bottom-40 left-24 md:left-40 w-80 md:w-96",
          initial: { y: 100, opacity: 0 },
          floatDelay: 2,
          theme: "purple"
        }
      ),
      step >= 4 && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        SpeechBubble,
        {
          text: "\xBFQu\xE9 sesgos trajiste contigo al campo?",
          className: "bottom-24 right-24 md:right-40 w-80 md:w-96",
          initial: { y: 100, opacity: 0 },
          floatDelay: 3,
          tailRight: true,
          theme: "orange"
        }
      )
    ] });
  }
  var themeStyles = {
    blue: {
      box: "bg-blue-50 border-blue-400 text-blue-900",
      svg: "fill-blue-50 stroke-blue-400",
      glow: "shadow-[0_0_30px_rgba(59,130,246,0.6)] border-blue-500 scale-105"
    },
    green: {
      box: "bg-green-50 border-green-400 text-green-900",
      svg: "fill-green-50 stroke-green-400",
      glow: "shadow-[0_0_30px_rgba(34,197,94,0.6)] border-green-500 scale-105"
    },
    purple: {
      box: "bg-purple-50 border-purple-400 text-purple-900",
      svg: "fill-purple-50 stroke-purple-400",
      glow: "shadow-[0_0_30px_rgba(168,85,247,0.6)] border-purple-500 scale-105"
    },
    orange: {
      box: "bg-orange-50 border-orange-400 text-orange-900",
      svg: "fill-orange-50 stroke-orange-400",
      glow: "shadow-[0_0_30px_rgba(249,115,22,0.6)] border-orange-500 scale-105"
    }
  };
  function SpeechBubble({ text, className, initial, floatDelay, tailRight = false, theme = "blue" }) {
    const [escaped, setEscaped] = (0, import_react15.useState)(false);
    const [escapeCoords, setEscapeCoords] = (0, import_react15.useState)({ x: 0, y: 0 });
    const handleClick = () => {
      const x = (Math.random() - 0.5) * 400;
      const y = (Math.random() - 0.5) * 400;
      setEscapeCoords({ x, y });
      setEscaped(true);
      setTimeout(() => {
        setEscaped(false);
      }, 1500);
    };
    const style = themeStyles[theme];
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      import_react16.motion.div,
      {
        initial,
        animate: {
          x: escaped ? escapeCoords.x : 0,
          y: escaped ? escapeCoords.y : 0,
          opacity: 1
        },
        transition: { duration: escaped ? 0.4 : 1, type: "spring", stiffness: escaped ? 150 : 50 },
        className: `absolute ${className} cursor-pointer z-20`,
        onClick: handleClick,
        whileHover: { scale: 1.05 },
        children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
          import_react16.motion.div,
          {
            animate: escaped ? { y: 0 } : { y: [-5, 5, -5] },
            transition: { repeat: escaped ? 0 : Infinity, duration: 4, delay: floatDelay, ease: "easeInOut" },
            className: "relative",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: `border-2 transition-all duration-300 p-8 rounded-2xl shadow-xl font-bold text-xl md:text-2xl leading-relaxed ${style.box} ${escaped ? style.glow : ""}`, children: text }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "svg",
                {
                  viewBox: "0 0 24 24",
                  className: `absolute w-8 h-8 -bottom-[15px] ${tailRight ? "right-6 transform scale-x-[-1]" : "left-6"} stroke-[2px] drop-shadow-md transition-colors duration-300 ${style.svg}`,
                  children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M 0 0 Q 0 20 20 24 Q 5 20 5 0 Z" })
                }
              )
            ]
          }
        )
      }
    );
  }

  // src/App.tsx
  var import_jsx_runtime8 = __require("react/jsx-runtime");
  var slides = [
    Slide0,
    Slide1,
    Slide2,
    Slide3,
    Slide4,
    Slide5,
    Slide6,
    Slide7,
    Slide8,
    Slide9,
    Slide10,
    Slide11,
    Slide12,
    Slide13,
    Slide14,
    Slide15
  ];
  function App() {
    const [slideIndex, setSlideIndex] = (0, import_react17.useState)(0);
    const [showSources, setShowSources] = (0, import_react17.useState)(false);
    const nextSlide = () => {
      if (slideIndex < slides.length - 1) setSlideIndex((i) => i + 1);
    };
    const prevSlide = () => {
      if (slideIndex > 0) setSlideIndex((i) => i - 1);
    };
    (0, import_react17.useEffect)(() => {
      const handleKey = (e) => {
        if (e.key.toLowerCase() === "f") {
          setShowSources((s) => !s);
        }
        if (e.key === "Escape" && showSources) {
          setShowSources(false);
        }
      };
      window.addEventListener("keydown", handleKey);
      return () => window.removeEventListener("keydown", handleKey);
    }, [showSources]);
    const CurrentSlide = slides[slideIndex];
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "w-full h-screen bg-white text-black overflow-hidden flex flex-col relative font-sans", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "absolute inset-0 opacity-20 pointer-events-none z-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "absolute top-[-10%] right-[-10%] w-[60vh] h-[60vh] bg-gradient-to-br from-blue-300 to-transparent rounded-full blur-[120px]" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "absolute bottom-[-10%] left-[-10%] w-[50vh] h-[50vh] bg-gradient-to-tr from-green-300 to-transparent rounded-full blur-[100px]" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "absolute inset-0 z-0 pointer-events-none mix-blend-overlay opacity-30", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("svg", { width: "100%", height: "100%", xmlns: "http://www.w3.org/2000/svg", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("filter", { id: "noise", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("feTurbulence", { type: "fractalNoise", baseFrequency: "0.8", numOctaves: "3", stitchTiles: "stitch" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("rect", { width: "100%", height: "100%", filter: "url(#noise)" })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("nav", { className: "absolute top-0 left-0 w-full z-20 px-8 md:px-12 pt-8 flex justify-between items-center pointer-events-none", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "h-px w-8 md:w-12 bg-blue-600" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-[10px] md:text-[13px] tracking-[0.4em] uppercase font-bold text-blue-600 hidden sm:block", children: "M\xF3dulo de \xC9tica Avanzada" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "text-[12px] md:text-[14px] font-mono tracking-widest text-black/50", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-black font-bold", children: (slideIndex + 1).toString().padStart(2, "0") }),
          " / ",
          slides.length
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "absolute right-0 top-1/2 -translate-y-1/2 rotate-180 py-4 px-2 bg-blue-600 text-white text-[10px] md:text-[12px] font-black uppercase tracking-[0.3em] [writing-mode:vertical-rl] z-20 pointer-events-none hidden lg:block", children: "Inmersi\xF3n Acad\xE9mica 2026" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "flex-grow flex flex-col relative z-10 w-full h-full", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_react18.AnimatePresence, { mode: "sync", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(CurrentSlide, { onNext: nextSlide, onPrev: prevSlide }, slideIndex) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("footer", { className: "absolute bottom-0 left-0 w-full z-20 px-8 md:px-12 pb-8 md:pb-12 flex justify-between items-end pointer-events-none", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "flex flex-col items-end pointer-events-auto ml-auto", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex gap-6 md:gap-8 items-center text-black/50 text-[11px] md:text-[14px] uppercase tracking-[0.15em] font-medium", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { onClick: prevSlide, className: `flex items-center gap-2 hover:text-black transition-colors ${slideIndex === 0 ? "opacity-30 cursor-not-allowed" : ""}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("svg", { fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "w-5 h-5", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("path", { d: "m15 18-6-6 6-6" }) }),
          "Retroceder"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { onClick: nextSlide, className: `text-black flex items-center gap-2 hover:text-blue-600 transition-colors ${slideIndex === slides.length - 1 ? "opacity-30 cursor-not-allowed" : ""}`, children: [
          "Avanzar",
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("svg", { fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "w-5 h-5", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("path", { d: "m9 18 6-6-6-6" }) })
        ] })
      ] }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        "div",
        {
          onClick: nextSlide,
          className: "absolute bottom-0 right-0 w-32 h-32 z-40 cursor-pointer lg:hidden",
          title: "Siguiente (Tocar)"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_react18.AnimatePresence, { children: showSources && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        import_react18.motion.div,
        {
          initial: { opacity: 0, y: 50 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: 50 },
          className: "fixed inset-0 z-50 bg-base-dark/95 backdrop-blur flex flex-col items-center justify-center p-8",
          children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "max-w-2xl w-full border border-gold/30 bg-black/50 p-12 rounded-xl shadow-2xl", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h2", { className: "text-3xl font-bold text-gold mb-8 text-center uppercase tracking-widest", children: "Fuentes" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("ul", { className: "space-y-6 text-gray-300 font-light text-lg", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("li", { className: "flex items-center space-x-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "w-1.5 h-1.5 bg-green-1 rounded-full" }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Belmont Report, 1979" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("li", { className: "flex items-center space-x-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "w-1.5 h-1.5 bg-green-1 rounded-full" }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Creswell, 2013" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("li", { className: "flex items-center space-x-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "w-1.5 h-1.5 bg-green-1 rounded-full" }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Guba & Lincoln, 1994" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("li", { className: "flex items-center space-x-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "w-1.5 h-1.5 bg-green-1 rounded-full" }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Robles-Silva, 2012" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("li", { className: "flex items-center space-x-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "w-1.5 h-1.5 bg-green-1 rounded-full" }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Gonz\xE1lez \xC1vila, 2002" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("li", { className: "flex items-center space-x-4", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "w-1.5 h-1.5 bg-green-1 rounded-full" }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Espinoza Freire, 2019" })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "mt-12 text-center text-sm text-gray-500 font-light", children: [
              "Presiona ",
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("kbd", { className: "bg-white/10 px-2 py-1 rounded", children: "F" }),
              " o ",
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("kbd", { className: "bg-white/10 px-2 py-1 rounded", children: "Esc" }),
              " para volver"
            ] })
          ] })
        }
      ) })
    ] });
  }
})();
/*! Bundled license information:

lucide-react/dist/esm/shared/src/utils.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/ban.js:
lucide-react/dist/esm/icons/check.js:
lucide-react/dist/esm/icons/circle-user.js:
lucide-react/dist/esm/icons/earth.js:
lucide-react/dist/esm/icons/file-text.js:
lucide-react/dist/esm/icons/git-branch.js:
lucide-react/dist/esm/icons/heart-pulse.js:
lucide-react/dist/esm/icons/lock-open.js:
lucide-react/dist/esm/icons/lock.js:
lucide-react/dist/esm/icons/users.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.546.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
