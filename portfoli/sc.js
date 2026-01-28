// Liste dynamique des projets
const projets = [
    {
      titre: "page web d'un restaurant ",
      description: "Site web présentant les différents menus d'un restaurant.",
      techno: "HTML, CSS, JavaScript",
      lien: "https://njoumemisafia.ltsa.cm/menu.html"
    },
   
  ];
  
  const listeProjets = document.getElementById('liste-projets');
  
  projets.forEach(projet => {
    const div = document.createElement('div');
    div.className = 'projet';
    div.innerHTML = `
      <h3>${projet.titre}</h3>
      <p>${projet.description}</p>
      <p><strong>Technos :</strong> ${projet.techno}</p>
      <a href="${projet.lien}" target="_blank">Voir sur GitHub</a>
    `;
    listeProjets.appendChild(div);
    div.setAttribute('data-aos', 'fade-up');
  });
  
  // Formulaire
  document.getElementById('formulaireContact').addEventListener('submit', function(e) {
    e.preventDefault();
    alert("Merci pour ton message Safia ! Je vous répondrais dès que possible.");
  });
