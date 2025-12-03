document.querySelectorAll('.skill').forEach(skill => {
      const percent = skill.getAttribute('data-skill');
      const outerCircle = skill.querySelector('.outer-circle');

      let progress = 0;
      const interval = setInterval(() => {
        if (progress >= percent) {
          clearInterval(interval);
        } else {
          progress++;
          outerCircle.style.setProperty('--percent', progress + '%');
        }
      }, 20);
    });