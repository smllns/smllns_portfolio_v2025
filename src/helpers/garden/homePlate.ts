// where the home page's plate sits on this screen, measured from its own css (app/garden*.css), so a loader on
// another page can bring its flower to the same place
export function homePlate() {
  const garden = document.createElement('div');
  garden.className = 'garden';
  Object.assign(garden.style, { position: 'fixed', top: '0', left: '0', visibility: 'hidden' });
  const plate = document.createElement('div');
  plate.className = 'garden-plate';
  garden.appendChild(plate);
  document.body.appendChild(garden);
  const rect = plate.getBoundingClientRect();
  garden.remove();
  return rect;
}
