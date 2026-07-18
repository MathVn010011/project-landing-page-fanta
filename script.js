let tl1 = gsap.timeline({
  scrollTrigger: {
    trigger: '.flavor-change',
    start: '0% 95%',
    end: '70% 70%',
    scrub: true,
  },
});

tl1.to(
  '#fanta',
  {
    top: '110%',
    left: '2%',
  },
  'orange'
)

tl1.to(
  '#sliced-orange',
  {
    top: '150%',
    left: '23%',
  },
  'orange'
)

tl1.to(
  '#cut-orange',
  {
    width: '15%',
    top: '165%',
    right: '10%',
  },
  'orange'
)

tl1.to(
  '#leaf1',
  {
    top: '110%',
    left: '70%',
    rotate: '490deg',
  },
  'orange'
)

tl1.to(
  '#leaf2',
  {
    top: '110%',
    left: '0%',
    rotate: '490deg',
  },
  'orange'
)