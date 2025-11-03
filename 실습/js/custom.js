gsap.registerPlugin(ScrollTrigger);
gsap.from("#con01 h2", {
  y: 100,
  opacity: 0,
  duration: 1,
});
gsap.from("#con01 .mask", {
  y: 100,
  opacity: 0,
  duration: 1,
});
gsap.fromTo(
  "#con01 .text",
  { "background-size": "0% " },
  {
    "background-size": "100% ",
    scrollTrigger: {
      trigger: "#con01",
      start: "top top",
      end: "100% 60%",
      scrub: 2,

      // markers: true,
    },
  }
);

gsap.fromTo(
  "#con01 .bg",
  { "background-size": "0% " },
  {
    "background-size": "100% ",
    scrollTrigger: {
      trigger: "#con01",
      start: "top top",
      end: "100% 60%",
      scrub: 2,
      // markers: true,
    },
  }
);
let list = document.querySelectorAll("#con03 li");
let listA = gsap.utils.toArray("#con03 li.a");
let listB = gsap.utils.toArray("#con03 li.b");
let listC = gsap.utils.toArray("#con03 li.c");
//   let list = gsap.utils.toArray(".con02 li");
console.log(list);
gsap.to(list, {
  xPercent: -400, //x축으로 왼쪽방향 400%만큼 이동

  scrollTrigger: {
    trigger: "#con03",
    start: "top top",
    end: "+=2000",
    pin: true,
    scrub: 2,
    // markers: true,
  },
});
gsap.to("#con01 .title img", {
  borderRadius: 200,
  opacity: 0,
  scale: 0,
  scrollTrigger: {
    trigger: "#con01",
    start: "top top",
    markers: true,
    scrub: 2,
  },
});
gsap.to("#con01 .title h2", {
  opaicty: 1,
});
gsap.to(listA, {
  rotation: 0,
  scrollTrigger: {
    trigger: "#con03",
    start: "center center",
    scrub: 2,
    // markers: true,
  },
});
gsap.to(listB, {
  rotation: 0,
  scrollTrigger: {
    trigger: "#con03",
    start: "center center",
    scrub: 2,
    // markers: true,
  },
});
gsap.to(listC, {
  rotation: 0,
  scrollTrigger: {
    trigger: "#con03",
    start: "center center",
    scrub: 2,
    // markes: true,
  },
});
gsap.to("#con03 .textBox span", {
  width: "80%",
  duration: 1.5,
  scrollTrigger: {
    trigger: "#con03",
    start: "top top",
    // markers: true,
  },
});
