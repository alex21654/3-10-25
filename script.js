

function canviNom() {

    let nom = prompt("Como quieres llamarte?")
    document.getElementById("nom").innerHTML = nom + " 21/12/1995";



}


function canviFoto() {

    let foto = prompt("Qué quieres ser?")
    document.getElementById("foto").src = foto

}

function harryPotter() {

    if (document.getElementById("foto").hidden == true) {
        document.getElementById("foto").hidden = false;
    } else {

        document.getElementById("foto").hidden = true;

    }

}

function canviaFons() {

    let body = document.getElementsByTagName("body")[0]
    let foto = prompt("Donde quieres viajar?")
    body.style = "background-image: url('" + foto + "'); background-size: cover;";


}

function tradueix() {

    let body = document.getElementsByTagName("body")[0]
    body.style = "font-family: 'Times New Roman', Times, serif"


}





