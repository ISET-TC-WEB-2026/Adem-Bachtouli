window.addEventListener("DOMContentLoaded", function () {
    const accueil = document.querySelector(".accueil .intro");
    if (accueil) {
        const msg = document.createElement("p");
        msg.textContent = "Bienvenue chez TeaHouse !";
        accueil.prepend(msg);
    }

    // Enregistrer les produits ajoutés depuis le catalogue.
    const panier = JSON.parse(localStorage.getItem("panierTeaHouse")) || [];
    const cartes = document.querySelectorAll(".liste-produits .carte");

    cartes.forEach(function (carte) {
        const bouton = carte.querySelector("button");
        if (bouton) {
            bouton.addEventListener("click", function () {
                const nom = carte.querySelector("h3").textContent;
                const prix = parseFloat(carte.querySelector(".prix").textContent);

                panier.push({ nom: nom, prix: prix });
                localStorage.setItem("panierTeaHouse", JSON.stringify(panier));
                alert(nom + " a été ajouté au panier.");
            });
        }
    });

    let sousTotal = 0;
    panier.forEach(function (produit) {
        sousTotal += produit.prix;
    });

    const sectionPanier = document.querySelector(".panier-vide");
    if (sectionPanier && panier.length > 0) {
        sectionPanier.querySelector("h3").textContent = "Vos produits";
        sectionPanier.querySelector("p").hidden = true;

        const nombreAchats = sectionPanier.querySelector(".nombre-achats");
        nombreAchats.textContent = panier.length + (panier.length === 1 ? " achat" : " achats");

        panier.forEach(function (produit) {
            const ligne = document.createElement("p");
            ligne.textContent = produit.nom + " — " + produit.prix + " DT";
            nombreAchats.before(ligne);
        });

        const lien = sectionPanier.querySelector("a");
        lien.href = "commande.html";
        lien.textContent = "Commander";

        sectionPanier.querySelector(".total-vide strong").textContent = sousTotal + " DT";
        sectionPanier.querySelector(".total").textContent = "Total : " + sousTotal + " DT";
    }


    const formulaire = document.querySelector(".formulaire-commande form");
    if (formulaire) {
        const livraison = formulaire.querySelector("#livraison");
        const resume = formulaire.querySelectorAll(".resume-commande strong");
        const resultat = formulaire.querySelector(".prix-final");

        function calculerTotal() {
            let frais = 0;
            if (panier.length > 0 && livraison.value === "domicile") {
                frais = 7;
            }

            resume[0].textContent = panier.length;
            resume[1].textContent = sousTotal + " DT";
            resume[2].textContent = frais + " DT";
            resultat.textContent = "Total : " + (sousTotal + frais) + " DT";
        }

        livraison.addEventListener("change", calculerTotal);
        calculerTotal();

        formulaire.addEventListener("submit", function (event) {
            event.preventDefault();

            const champs = formulaire.querySelectorAll("[required]");
            champs.forEach(function (champ) {
                champ.value = champ.value.trim();
            });

            if (formulaire.reportValidity()) {
                if (panier.length === 0) {
                    alert("Votre panier est vide.");
                } else {
                    alert("Formulaire de commande validé !");
                }
            }
        });
    }
});
