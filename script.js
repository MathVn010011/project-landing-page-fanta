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


let tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: '.store',
    start: '0% 95%',
    end: '20% 50%',
    scrub: true,
  },
});

tl2.from(
  '#Coca-Cola',
  {
    rotate: '-90deg',
    left: '-110%',
    top: '110%',
  },
  'store'
)

tl2.from(
  '#lemon-coca',
  {
    rotate: '-90deg',
    left: '-100%',
    top: '110%',
  },
  'store'
)

tl2.from(
  '#Pepsi',
  {
    top: '110%',
    left: '110%',
    rotate: '90deg',
  },
  'store'
)

tl2.from(
  '#lemon-pepsi',
  {
    top: '110%',
    left: '100%',
    rotate: '90deg',
  },
  'store'
)

tl2.to(
  '#fanta',
  {
    top: '212.25%',
    left: '33.5%',
    width: '33%',
  },
  'store'
)

tl2.to(
  '#sliced-orange',
  {
    top: '204%',
    left: '41.25%',
    width: '18%',
  },
  'store'
)