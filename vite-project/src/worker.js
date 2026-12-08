self.addEventListener("message", function (event) {
  // La page principale transmet la limite maximale du calcul.
  const limite = event.data;
  let i = 0;

  // Boucle longue exécutée en arrière-plan sans bloquer l'interface.
  while (i < limite) {
    // Envoi périodique de la progression pour éviter de surcharger la page.
    if (i % 100000 === 0) {
      self.postMessage(i);
    }
    i++;
  }

  // self.postMessage(i);
});
