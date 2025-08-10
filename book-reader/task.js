document.addEventListener('DOMContentLoaded', () => {
    const book = document.getElementById('book');
    const fontSizeControls = document.querySelectorAll('.book__control_font-size .font-size');
  
    fontSizeControls.forEach(link => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
  
        fontSizeControls.forEach(el => el.classList.remove('font-size_active'));
  
        link.classList.add('font-size_active');
  
        book.classList.remove('book_fs-small', 'book_fs-big');
  
        const size = link.dataset.size;
  
        if (size === 'small') {
          book.classList.add('book_fs-small');
        } else if (size === 'big') {
          book.classList.add('book_fs-big');
        }
      });
    });
  });
  