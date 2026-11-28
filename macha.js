const btn = document.getElementById('btn');
const tip = document.getElementById('tip');

const tips = [
  'Matcha gives you calm energy!',
  'Uji in Kyoto is famous for Matcha.',
  'Whisk Matcha in an "M" shape!'
];

btn.onclick = () => {
  const random = Math.floor(Math.random() * tips.length);
  tip.innerText = tips[random];
};