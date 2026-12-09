// Abifunktsioon: sama tekst läheb konsooli ja HTML lehele
function kuva(id, tekst) {
    console.log(tekst);
    document.getElementById(id).innerHTML = tekst;
}

// ---------- RAAMATU OBJEKT ----------
let raamat = {
    // omadused
    pealkiri: "Kevade",
    autor: "Oskar Luts",
    aasta: 1912,

    // meetod kuvab raamatu kirjelduse
    kuvaKirjeldus() {
        let tekst = `${this.pealkiri} - ${this.autor} (${this.aasta})`;
        kuva("vastus1", tekst);
    },

    // meetod muudab väljaandmise aastat
    muudaAasta() {
        let uusAasta = Number(document.getElementById("uusAasta").value);
        this.aasta = uusAasta;
        kuva("vastus2", "Uus väljaandmise aasta: " + this.aasta);
        this.kuvaKirjeldus();
    }
};

// ---------- RAAMATUKOGU OBJEKT ----------
let raamatukogu = {
    // omadus: massiiv raamatutest (objektide massiiv)
    raamatud: [
        { pealkiri: "Kevade", autor: "Oskar Luts", aasta: 1912 },
        { pealkiri: "Tõde ja õigus I", autor: "A. H. Tammsaare", aasta: 1926 },
        { pealkiri: "Rehepapp", autor: "Andrus Kivirähk", aasta: 2000 },
        { pealkiri: "Mees, kes teadis ussisõnu", autor: "Andrus Kivirähk", aasta: 2007 }
    ],

    // kuvab kõik raamatud (forEach)
    kuvaRaamatud() {
        let tekst = "";
        console.log("Raamatukogu raamatud:");
        this.raamatud.forEach((r) => {
            console.log(`${r.pealkiri} - ${r.autor} (${r.aasta})`);
            tekst += `${r.pealkiri} - ${r.autor} (${r.aasta})<br>`;
        });
        document.getElementById("vastus3").innerHTML = tekst;
    },

    // lisab uue raamatu massiivi lõppu (push)
    lisaRaamat() {
        let pealkiri = document.getElementById("pealkiri").value;
        let autor = document.getElementById("autor").value;
        let aasta = Number(document.getElementById("aasta").value);

        if (pealkiri === "" || autor === "" || aasta === 0) {
            kuva("vastus4", "Täida kõik väljad!");
            return;
        }

        this.raamatud.push({ pealkiri: pealkiri, autor: autor, aasta: aasta });
        kuva("vastus4", "Lisatud: " + pealkiri);
        this.kuvaRaamatud();
    },

    // kuvab raamatute koguarvu (length)
    raamatuteArv() {
        kuva("vastus5", "Raamatuid kokku: " + this.raamatud.length);
    },

    // mitu raamatut on ilmunud pärast 2000. aastat (filter)
    parast2000() {
        let uued = this.raamatud.filter(r => r.aasta > 2000);
        kuva("vastus6", "Pärast 2000. aastat ilmunud raamatuid: " + uued.length);
    },

    // MINU MEETOD: otsib raamatu pealkirja järgi (find)
    // find tagastab esimese sobiva raamatu, kui ei leia, siis undefined
    otsiRaamat() {
        let otsitav = document.getElementById("otsing").value;
        let leitud = this.raamatud.find(r => r.pealkiri.toLowerCase() === otsitav.toLowerCase());

        if (leitud === undefined) {
            kuva("vastus7", "Raamatut ei leitud.");
        } else {
            kuva("vastus7", `Leitud: ${leitud.pealkiri} - ${leitud.autor} (${leitud.aasta})`);
        }
    },

    // MINU MEETOD 2: sorteerib raamatud aasta järgi (sort võrdlusfunktsiooniga)
    sorteeriAasta() {
        this.raamatud.sort((a, b) => a.aasta - b.aasta);
        console.log("Raamatud sorteeritud aasta järgi.");
        this.kuvaRaamatud();
    }
};
