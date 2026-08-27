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
// GOOGLE SHEETS
// ======================================================

const scriptURL =
    "https://script.google.com/macros/s/AKfycbzBbf4CjQjw1whx_nLSQfpITjgTM1uWlmOHEJrzK5dM_oJUcA0_G75SC0IDYjd-_WH0dQ/exec";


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


        // Trier les pays

        pays.sort(function (a, b) {

            return a.country.localeCompare(
                b.country,
                "fr"
            );

        });


        // Réinitialiser

        paysSelect.innerHTML = `
            <option value="">
                Sélectionnez un pays
            </option>
        `;


        // Ajouter les pays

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


        /*
         * L'API Hipolabs utilise le nom du pays
         * en anglais.
         */

        const url =
            "http://universities.hipolabs.com/search?country="
            + encodeURIComponent(pays);


        console.log(
            "URL universités :",
            url
        );


        const response =
            await fetch(url);


        console.log(
            "Statut universités :",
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
            "Universités reçues :",
            universites
        );


        if (!Array.isArray(universites)) {

            throw new Error(
                "Réponse de l'API invalide."
            );

        }


        // Réinitialiser

        universiteSelect.innerHTML = `
            <option value="">
                Sélectionnez une université
            </option>
        `;


        // Aucune université

        if (universites.length === 0) {

            universiteSelect.innerHTML = `
                <option value="">
                    Aucune université trouvée
                </option>
            `;

            return;
        }


        // Trier les universités

        universites.sort(function (a, b) {

            return a.name.localeCompare(
                b.name,
                "fr"
            );

        });


        // Ajouter les universités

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


        if (pays === "") {

            universiteSelect.disabled = true;

            universiteSelect.innerHTML = `
                <option value="">
                    Sélectionnez d'abord un pays
                </option>
            `;

            return;
        }


        // Charger les universités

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


        // Vérification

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


        if (!conditions) {

            message.textContent =
                "⚠️ Veuillez accepter les conditions.";

            message.style.color =
                "#dc2626";

            return;
        }


        // ==================================================
        // ENVOI VERS GOOGLE SHEETS
        // ==================================================

        message.textContent =
            "🔄 Envoi de votre inscription...";

        message.style.color =
            "#2563eb";


        try {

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


            const response =
                await fetch(
                    scriptURL,
                    {
                        method: "POST",
                        body: donnees
                    }
                );


            const resultat =
                await response.json();


            console.log(
                "Réponse Google Sheets :",
                resultat
            );


            if (resultat.success) {

                message.textContent =
                    "✅ Inscription enregistrée avec succès !";

                message.style.color =
                    "#16a34a";


                // Réinitialiser le formulaire

                inscriptionForm.reset();


                universiteSelect.disabled =
                    true;


                universiteSelect.innerHTML = `
                    <option value="">
                        Sélectionnez d'abord un pays
                    </option>
                `;


            } else {

                message.textContent =
                    "❌ " + resultat.message;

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
