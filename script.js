function afficherCorrection() {
    const nouvellePageCorrection = window.open('', '_blank');
    
    nouvellePageCorrection.document.writeln(`
        <!DOCTYPE html>
        <html lang="fr">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Correction du Test</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    max-width: 800px;
                    margin: 50px auto;
                    padding: 20px;
                    background-color: whitesmoke;
                }
                .container {
                    background: white;
                    padding: 30px;
                    border-radius: 10px;
                    box-shadow: 0 2px 10px black;
                }
                h1 {
                    text-align: center;
                    color: black;
                    margin: 0 0 30px 0;
                    padding-bottom: 20px;
                    border-bottom: 10px solid blue;
                }
                h3 {
                    color: black;
                    border-bottom: 2px solid blue;
                    padding-bottom: 10px;
                    margin-bottom: 15px;
                }
                .question {
                    margin-bottom: 30px;
                }
                .bonne-reponse {
                    color: green;
                    font-weight: bold;
                    text-decoration: underline;
                }
                .mauvaise-reponse {
                    color: black;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Correction du Test</h1><br><br><br>
                <div class="question">
                    <h3>1- Sélectionner des villes françaises</h3>
                    <span class="bonne-reponse">Nice</span> <br>
                    <span class="bonne-reponse">Toulouse</span> <br>
                    <span class="mauvaise-reponse">Rabat</span> <br>
                    <span class="bonne-reponse">Paris</span>
                </div>

                <div class="question">
                    <h3>2- Sélectionner des villes anglaises</h3>
                    <span class="bonne-reponse">London</span> <br>
                    <span class="bonne-reponse">Manchester</span> <br>
                    <span class="bonne-reponse">Liverpool</span> <br>
                    <span class="mauvaise-reponse">Istanbul</span>
                </div>

                <div class="question">
                    <h3>3- Sélectionner des villes marocaines</h3>
                    <span class="bonne-reponse">Marrakech</span> <br>
                    <span class="mauvaise-reponse">Toulon</span> <br>
                    <span class="bonne-reponse">Kenitra</span> <br>
                    <span class="bonne-reponse">Fès</span>
                </div>

                <div class="question">
                    <h3>4- Sélectionner la capitale du Portugal</h3>
                    <span class="mauvaise-reponse">Porto</span> <br>
                    <span class="bonne-reponse">Lisbonne</span> <br>
                    <span class="mauvaise-reponse">Faro</span> <br>
                    <span class="mauvaise-reponse">Coimbra</span>
                </div>

                <div class="question">
                    <h3>5- Sélectionner la capitale d'Espagne</h3>
                    <span class="mauvaise-reponse">Barcelona</span> <br>
                    <span class="bonne-reponse">Madrid</span> <br>
                    <span class="mauvaise-reponse">Sevilla</span> <br>
                    <span class="mauvaise-reponse">Meknès</span>
                </div>
            </div>
        </body>
        </html>
    `);
    
    nouvellePageCorrection.document.close();
}

function afficherResultat() {
    const nice = document.getElementById('nice').checked;
    const toulouse = document.getElementById('toulouse').checked;
    const rabat = document.getElementById('rabat').checked;
    const paris = document.getElementById('paris').checked;
    const london = document.getElementById('london').checked;
    const manchester = document.getElementById('manchester').checked;
    const liverpool = document.getElementById('liverpool').checked;
    const istanbul = document.getElementById('istanbul').checked;
    const marrakech = document.getElementById('marrakech').checked;
    const toulon = document.getElementById('toulon').checked;
    const kenitra = document.getElementById('kenitra').checked;
    const fes = document.getElementById('fes').checked;
    const capitalePortugal = document.querySelector('input[name="capitale_portugal"]:checked');
    const capitaleChoisie = document.querySelector('input[name="capitale"]:checked');
    
    let score = 0;
    let texte = '';
    
    if (nice && toulouse && paris && !rabat) {
        score++;
        texte += '<div class="question-result">La réponse de la question 1 est correcte</div>';
    } else {
        texte += '<div class="question-result">La réponse de la question 1 est incorrecte</div>';
    }
    
    if (london && manchester && liverpool && !istanbul) {
        score++;
        texte += '<div class="question-result">La réponse de la question 2 est correcte</div>';
    } else {
        texte += '<div class="question-result">La réponse de la question 2 est incorrecte</div>';
    }
    
    if (marrakech && kenitra && fes && !toulon) {
        score++;
        texte += '<div class="question-result">La réponse de la question 3 est correcte</div>';
    } else {
        texte += '<div class="question-result">La réponse de la question 3 est incorrecte</div>';
    }
    
    if (capitalePortugal && capitalePortugal.value === "Lisbonne") {
        score++;
        texte += '<div class="question-result">La réponse de la question 4 est correcte</div>';
    } else {
        texte += '<div class="question-result">La réponse de la question 4 est incorrecte</div>';
    }
    
    if (capitaleChoisie && capitaleChoisie.value === "Madrid") {
        score++;
        texte += '<div class="question-result">La réponse de la question 5 est correcte</div>';
    } else {
        texte += '<div class="question-result">La réponse de la question 5 est incorrecte</div>';
    }
    
    const nouvellePageResultat = window.open('', '_blank');
    
    nouvellePageResultat.document.writeln(`
        <!DOCTYPE html>
        <html lang="fr">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Résultat du Test</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    max-width: 800px;
                    margin: 50px auto;
                    padding: 20px;
                    background-color: whitesmoke;
                }
                .container {
                    background: white;
                    padding: 30px;
                    border-radius: 10px;
                    box-shadow: 0 2px 10px black;
                }
                h1 {
                    text-align: center;
                    color: black;
                    margin: 0 0 30px 0;
                    padding-bottom: 20px;
                    border-bottom: 10px solid blue;
                }
                .score {
                    text-align: center;
                    font-size: 80px;
                    font-weight: bold;
                    color: green;
                    margin-bottom: 30px;
                    padding: 30px 0;
                    border-bottom: 2px solid blue;
                }
                .question-result {
                    padding: 10px 0;
                    font-size: 16px;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Résultat du Test</h1>
                <div class="score">${score} / 5</div>
                ${texte}
            </div>
        </body>
        </html>
    `);
    
    nouvellePageResultat.document.close();
}