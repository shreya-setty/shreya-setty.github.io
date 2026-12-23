// Marks the page as having JavaScript before it paints, so the map layout applies at once.
document.documentElement.classList.add('js');
// A plain visit shows the headset under the loader straight away, so it is painted early.
if (!/[?&](island|view)=/.test(location.search)) document.documentElement.classList.add('from-start');
