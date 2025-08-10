document.addEventListener('DOMContentLoaded', () => {
    function startRotator(rotatorElement) {
      const cases = rotatorElement.querySelectorAll('.rotator__case');
      let currentIndex = Array.from(cases).findIndex(el => el.classList.contains('rotator__case_active'));
  
      function next() {
    
        cases[currentIndex].classList.remove('rotator__case_active');
  
        currentIndex = (currentIndex + 1) % cases.length;
  
        cases[currentIndex].classList.add('rotator__case_active');
  
        rotatorElement.style.color = cases[currentIndex].dataset.color || '';
  
        const delay = parseInt(cases[currentIndex].dataset.speed) || 1000;
  
        timeoutId = setTimeout(next, delay);
      }
  
      rotatorElement.style.color = cases[currentIndex].dataset.color || '';

      const initialDelay = parseInt(cases[currentIndex].dataset.speed) || 1000;
      let timeoutId = setTimeout(next, initialDelay);
    }
  
    const rotators = document.querySelectorAll('.rotator');
    rotators.forEach(rotator => startRotator(rotator));
  });
  