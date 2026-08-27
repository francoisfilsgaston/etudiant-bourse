// ======================================================
// FORMULAIRE D'INSCRIPTION UNIVERSITAIRE
// ======================================================

const inscriptionForm =
    document.getElementById("inscriptionForm");

const paysSelect =
    document.getElementById("pays");

const universiteSelect =
    document.getElementById("universite");

const message =
    document.getElementById("message");


// ======================================================
// GOOGLE SHEETS / GOOGLE APPS SCRIPT
// ======================================================

const scriptURL =
    "https://script.google.com/macros/s/AKfycbxn4gkIdIkpuCzi0RaGbD3Nt1qXfjMhZV8WH1Ken-2cugfSg7Pr8ajZqslcyR19we7uzA/exec";


// ======================================================
// CHARGER LES PAYS
// ======================================================

async function chargerPays() {

    try {

        paysSelect.innerHTML = `
            <option value="">
                Chargement des pays...
            </option>
        `;

        const response = await fetch(
            "https://countriesnow.space/api/v0.1/countries"
        );

        if (!response.ok) {

            throw new Error(
                "Erreur serveur : " + response.status
            );

        }

        const resultat =
            await response.json();

        if (
            resultat.error ||
            !resultat.data
        ) {

            throw new Error(
                "Données des pays invalides."
            );

        }

        const pays =
            resultat.data;


        // ==================================================
        // TRIER LES PAYS
        // ==================================================

        pays.sort(function (a, b) {

            return a.country.localeCompare(
                b.country,
                "fr"
            );

        });


        // ==================================================
        // RÉINITIALISER
        // ==================================================

        paysSelect.innerHTML = `
            <option value="">
                Sélectionnez un pays
            </option>
        `;


        // ==================================================
        // AJOUTER LES PAYS
        // ==================================================

        pays.forEach(function (element) {

            const option =
                document.createElement("option");

            option.value =
                element.country;

            option.textContent =
                element.country;

            paysSelect.appendChild(option);

        });


        console.log(
            "✅ Pays chargés :",
            pays.length
        );

    }

    catch (error) {

        console.error(
            "❌ Erreur pays :",
            error
        );

        paysSelect.innerHTML = `
            <option value="">
                Erreur de chargement
            </option>
        `;

        message.textContent =
            "⚠️ Erreur lors du chargement des pays.";

        message.style.color =
            "#dc2626";
    }

}


// ======================================================
// CHARGER LES UNIVERSITÉS
// ======================================================

async function chargerUniversites(pays) {

    try {

        universiteSelect.disabled = true;

        universiteSelect.innerHTML = `
            <option value="">
                Chargement des universités...
            </option>
        `;


        // ==================================================
        // API DES UNIVERSITÉS
        // ==================================================

        const url =
            "https://universities.hipolabs.com/search?country="
            + encodeURIComponent(pays);


        console.log(
            "🔗 URL universités :",
            url
        );


        const response =
            await fetch(url);


        console.log(
            "📡 Statut universités :",
            response.status
        );


        if (!response.ok) {

            throw new Error(
                "Erreur serveur : " + response.status
            );

        }


        const universites =
            await response.json();


        console.log(
            "📦 Universités reçues :",
            universites
        );


        if (!Array.isArray(universites)) {

            throw new Error(
                "Réponse de l'API invalide."
            );

        }


        // ==================================================
        // RÉINITIALISER
        // ==================================================

        universiteSelect.innerHTML = `
            <option value="">
                Sélectionnez une université
            </option>
        `;


        // ==================================================
        // AUCUNE UNIVERSITÉ
        // ==================================================

        if (universites.length === 0) {

            universiteSelect.innerHTML = `
                <option value="">
                    Aucune université trouvée
                </option>
            `;

            return;
        }


        // ==================================================
        // TRIER LES UNIVERSITÉS
        // ==================================================

        universites.sort(function (a, b) {

            return a.name.localeCompare(
                b.name,
                "fr"
            );

        });


        // ==================================================
        // AJOUTER LES UNIVERSITÉS
        // ==================================================

        universites.forEach(function (universite) {

            if (!universite.name) {
                return;
            }

            const option =
                document.createElement("option");

            option.value =
                universite.name;

            option.textContent =
                universite.name;

            universiteSelect.appendChild(option);

        });


        universiteSelect.disabled = false;


        console.log(
            "✅ Universités chargées :",
            universites.length
        );

    }

    catch (error) {

        console.error(
            "❌ Erreur universités :",
            error
        );

        universiteSelect.innerHTML = `
            <option value="">
                Erreur de chargement
            </option>
        `;

        universiteSelect.disabled = true;

        message.textContent =
            "⚠️ Impossible de charger les universités.";

        message.style.color =
            "#dc2626";
    }

}


// ======================================================
// CHANGEMENT DE PAYS
// ======================================================

paysSelect.addEventListener(
    "change",
    function () {

        const pays =
            paysSelect.value;


        // ==================================================
        // SI AUCUN PAYS
        // ==================================================

        if (pays === "") {

            universiteSelect.disabled = true;

            universiteSelect.innerHTML = `
                <option value="">
                    Sélectionnez d'abord un pays
                </option>
            `;

            return;
        }


        // ==================================================
        // CHARGER LES UNIVERSITÉS
        // ==================================================

        chargerUniversites(pays);

    }
);


// ======================================================
// ENVOYER LE FORMULAIRE
// ======================================================

inscriptionForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();


        // ==================================================
        // RÉCUPÉRER LES VALEURS
        // ==================================================

        const nom =
            document.getElementById("nom")
                .value
                .trim();

        const email =
            document.getElementById("email")
                .value
                .trim();

        const telephone =
            document.getElementById("telephone")
                .value
                .trim();

        const pays =
            paysSelect.value;

        const universite =
            universiteSelect.value;

        const filiere =
            document.getElementById("filiere")
                .value
                .trim();

        const conditions =
            document.getElementById("conditions")
                .checked;


        // ==================================================
        // VÉRIFICATION DES CHAMPS
        // ==================================================

        if (
            nom === "" ||
            email === "" ||
            telephone === "" ||
            pays === "" ||
            universite === "" ||
            filiere === ""
        ) {

            message.textContent =
                "⚠️ Veuillez remplir tous les champs.";

            message.style.color =
                "#dc2626";

            return;
        }


        // ==================================================
        // VÉRIFICATION DES CONDITIONS
        // ==================================================

        if (!conditions) {

            message.textContent =
                "⚠️ Veuillez accepter les conditions.";

            message.style.color =
                "#dc2626";

            return;
        }


        // ==================================================
        // MESSAGE D'ENVOI
        // ==================================================

        message.textContent =
            "🔄 Envoi de votre inscription...";

        message.style.color =
            "#2563eb";


        try {

            // ==================================================
            // CRÉER LES DONNÉES
            // ==================================================

            const donnees =
                new FormData();


            donnees.append(
                "nom",
                nom
            );

            donnees.append(
                "email",
                email
            );

            donnees.append(
                "telephone",
                telephone
            );

            donnees.append(
                "pays",
                pays
            );

            donnees.append(
                "universite",
                universite
            );

            donnees.append(
                "filiere",
                filiere
            );


            console.log(
                "📤 Données envoyées à Google Sheets :",
                {
                    nom: nom,
                    email: email,
                    telephone: telephone,
                    pays: pays,
                    universite: universite,
                    filiere: filiere
                }
            );


            // ==================================================
            // ENVOYER VERS GOOGLE APPS SCRIPT
            // ==================================================

            const response =
                await fetch(
                    scriptURL,
                    {
                        method: "POST",
                        body: donnees
                    }
                );


            console.log(
                "📡 Statut Google Apps Script :",
                response.status
            );


            // ==================================================
            // RÉCUPÉRER LA RÉPONSE
            // ==================================================

            const texte =
                await response.text();


            console.log(
                "📥 Réponse brute Google :",
                texte
            );


            let resultat;

            try {

                resultat =
                    JSON.parse(texte);

            }

            catch (jsonError) {

                console.error(
                    "❌ Réponse Google non JSON :",
                    texte
                );

                throw new Error(
                    "Google Apps Script n'a pas retourné une réponse JSON valide."
                );

            }


            console.log(
                "📦 Réponse Google Sheets :",
                resultat
            );


            // ==================================================
            // SUCCÈS
            // ==================================================

            if (
                resultat.success === true
            ) {

                message.textContent =
                    "✅ Inscription enregistrée avec succès !";

                message.style.color =
                    "#16a34a";


                // ==================================================
                // RÉINITIALISER LE FORMULAIRE
                // ==================================================

                inscriptionForm.reset();


                universiteSelect.disabled =
                    true;


                universiteSelect.innerHTML = `
                    <option value="">
                        Sélectionnez d'abord un pays
                    </option>
                `;


                console.log(
                    "✅ Inscription enregistrée dans Google Sheets."
                );

            }

            else {

                message.textContent =
                    "❌ " +
                    (
                        resultat.message ||
                        "Erreur lors de l'enregistrement."
                    );

                message.style.color =
                    "#dc2626";

            }

        }

        catch (error) {

            console.error(
                "❌ Erreur Google Sheets :",
                error
            );

            message.textContent =
                "❌ Erreur lors de l'envoi vers Google Sheets.";

            message.style.color =
                "#dc2626";

        }

    }
);


// ======================================================
// DÉMARRER L'APPLICATION
// ======================================================

chargerPays();