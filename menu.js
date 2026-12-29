const toggle = document.querySelector('#toggle');
const group = document.querySelector('nav .group');
const mealButton = group.querySelector('button');
const mealMenu = document.querySelector('#meal-menu');
const mobile = matchMedia('(max-width: 960px)');

function expandMeal(open) {
  mealButton.setAttribute('aria-expanded', String(open));
  mealMenu.hidden = !open;
}

function closeAll() {
  expandMeal(false);
  toggle.setAttribute('aria-expanded', 'false');
}

function desktopMouse(event) {
  return !mobile.matches && event.pointerType === 'mouse';
}

group.addEventListener('pointerenter', event => {
  if (desktopMouse(event)) expandMeal(true);
});
group.addEventListener('pointerleave', event => {
  if (desktopMouse(event)) expandMeal(false);
});
mealButton.addEventListener('click', event => {
  expandMeal(desktopMouse(event) || mealMenu.hidden);
});
group.addEventListener('focusout', event => {
  if (!group.contains(event.relatedTarget)) expandMeal(false);
});

toggle.addEventListener('click', () => {
  expandMeal(false);
  toggle.setAttribute('aria-expanded', String(toggle.ariaExpanded !== 'true'));
});
mobile.addEventListener('change', closeAll);
document.addEventListener('click', event => {
  if (!event.target.closest('header')) closeAll();
  else if (!group.contains(event.target)) expandMeal(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (mobile.matches && toggle.ariaExpanded === 'true') toggle.focus();
  closeAll();
});
