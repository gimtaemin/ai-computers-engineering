const toggle = document.querySelector('#toggle');
const nav = document.querySelector('nav');
const mobile = matchMedia('(max-width: 960px)');
const labels = ['메뉴1', '메뉴2', '메뉴3', '메뉴4', '메뉴5', '메뉴6', '메뉴7'];

function expand(button, open) {
  button.setAttribute('aria-expanded', String(open));
  if (button !== toggle) button.nextElementSibling.hidden = !open;
}

function closeGroups() {
  nav.querySelectorAll('[aria-expanded="true"]').forEach(button => expand(button, false));
}

function closeAll() {
  closeGroups();
  expand(toggle, false);
}

labels.forEach((label, index) => {
  const group = document.createElement('div');
  group.className = 'group';
  group.innerHTML = `
    <button aria-expanded="false" aria-controls="list-${index}">${label}</button>
    <ul hidden id="list-${index}">
      <li>하위 메뉴1</li>
      <li>하위 메뉴2</li>
      <li>하위 메뉴3</li>
    </ul>`;
  const button = group.querySelector('button');
  group.addEventListener('pointerenter', event => {
    if (mobile.matches || event.pointerType !== 'mouse') return;
    closeGroups();
    expand(button, true);
  });
  group.addEventListener('pointerleave', event => {
    if (!mobile.matches && event.pointerType === 'mouse') expand(button, false);
  });
  button.addEventListener('click', event => {
    const open = button.ariaExpanded !== 'true' || (!mobile.matches && event.pointerType === 'mouse');
    closeGroups();
    expand(button, open);
  });
  group.addEventListener('focusout', () => expand(button, false));
  nav.append(group);
});

toggle.addEventListener('click', () => {
  closeGroups();
  expand(toggle, toggle.ariaExpanded !== 'true');
});
mobile.addEventListener('change', closeAll);
document.addEventListener('click', event => {
  if (!event.target.closest('header')) closeAll();
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (mobile.matches && toggle.ariaExpanded === 'true') toggle.focus();
  closeAll();
});
