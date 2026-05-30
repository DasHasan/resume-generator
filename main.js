const TARGET_PX = 350;
const QUALITY = 0.92;

async function compressImageBitmap(imgElement) {
  const bitmap = await createImageBitmap(imgElement, {
    resizeWidth: TARGET_PX,
    resizeHeight: TARGET_PX,
    resizeQuality: 'high',
  });

  const canvas = document.createElement('canvas');
  canvas.width = TARGET_PX;
  canvas.height = TARGET_PX;

  canvas.getContext('2d').drawImage(bitmap, 0, 0);
  bitmap.close();

  imgElement.src = canvas.toDataURL('image/jpeg', QUALITY);
}

function renderSidebar(sidebar, data) {
  sidebar.innerHTML = `
    <div class="sidebar-header">
      <h1 class="name">${data.name}</h1>
      <p class="job-title">${data.jobTitle}</p>
    </div>

    <div class="photo-wrap">
      <img class="photo" src="${data.photo}" alt="Profile photo" />
    </div>

    <ul class="contact-list">
      ${data.contact.map(c => `
        <li>
          <i class="icon ${c.icon}"></i>
          <span>${c.text}</span>
        </li>
      `).join('')}
    </ul>

    <div class="section-header">
      <i class="section-icon fa-solid fa-graduation-cap"></i>
      AUSBILDUNG
    </div>

    <div class="education-list">
      ${data.education.map(e => `
        <div class="edu-item">
          <h3 class="edu-degree">${e.degree}</h3>
          <p class="edu-school">${e.school}</p>
          <p class="edu-meta">${e.meta}</p>
          ${e.bullets ? `<ul class="edu-bullets">${e.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
        </div>
      `).join('')}
    </div>
  `;

  const photo = sidebar.querySelector('.photo');
  if (photo.complete) {
    compressImageBitmap(photo);
  } else {
    photo.addEventListener('load', () => compressImageBitmap(photo), { once: true });
  }
}

function renderContent(content, data) {
  content.innerHTML = `
    ${data.summary ? `
    <div class="section-header">
      <i class="section-icon fa-solid fa-user"></i>
      PROFIL
    </div>
    <p class="summary">${data.summary}</p>
    ` : ''}
    <div class="section-header">
      <i class="section-icon fa-solid fa-briefcase"></i>
      BERUFSERFAHRUNG
    </div>

    <div class="experience-list">
      ${data.experience.map(e => `
        <div class="exp-item">
          <h3 class="exp-company">${e.company}</h3>
          <p class="exp-role">${e.role}</p>
          <p class="exp-meta">${e.meta}</p>
          <p class="exp-description">${e.description}</p>
        </div>
      `).join('')}
    </div>
  `;
}

async function init() {
  const data = await fetch('resume.json').then(r => r.json());

  document.title = `Resume – ${data.name}`;

  renderSidebar(document.querySelector('.sidebar'), data);
  renderContent(document.querySelector('.content'), data);
}

init();
