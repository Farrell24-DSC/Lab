const track = document.getElementById('carouselTrack');
  const nextBtn = document.getElementById('next');
  const prevBtn = document.getElementById('prev');
  const itemWidth = 250; // width + gap

  nextBtn.addEventListener('click', () => {
    if (track.scrollLeft + track.offsetWidth >= track.scrollWidth - itemWidth) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: itemWidth, behavior: 'smooth' });
    }
  });

  prevBtn.addEventListener('click', () => {
    if (track.scrollLeft <= 0) {
      track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: -itemWidth, behavior: 'smooth' });
    }
  });