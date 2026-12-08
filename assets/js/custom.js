/* 11 laboratorinis darbas: kontaktų forma */

document.addEventListener('DOMContentLoaded', function () {


  // 1. formos elementus iš HTML pagal jų id
  
  const forma = document.getElementById('cv-forma');
  if (!forma) return;                                   // jei formos nėra - nieko nedaro

  const siustiMygtukas = document.getElementById('siusti');
  const isvalytiMygtukas = document.getElementById('isvalyti');
  const rezultatai = document.getElementById('rezultatai');
  const telefonas = document.getElementById('telefonas');

  // Visų laukų id sąrašas
  const lauku_id = ['vardas', 'pavarde', 'el_pastas', 'telefonas', 'adresas',
                    'klausimas1', 'klausimas2', 'klausimas3'];

  // Taisyklingos išraiškos (regex) tikrinimui
  const tikRaides = /^[A-Za-zĄČĘĖĮŠŲŪŽąčęėįšųūž]+$/;      
  const elPastoFormatas = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;    
  const telefonoFormatas = /^\+370 6\d{2} \d{5}$/;        


  // 2. Vieno lauko tikrinimas
  function rastiKlaida(id) {
    const reiksme = document.getElementById(id).value.trim();

    
    if (reiksme === '') {
      return 'Šis laukas privalomas.';
    }

    
    if ((id === 'vardas' || id === 'pavarde') && !tikRaides.test(reiksme)) {
      return 'Galima naudoti tik raides.';
    }

   
    if (id === 'el_pastas' && !elPastoFormatas.test(reiksme)) {
      return 'Įveskite teisingą el. pašto adresą, pvz. vardenis@pastas.lt';
    }

  
    if (id === 'telefonas' && !telefonoFormatas.test(reiksme)) {
      return 'Numeris turi būti formatu +370 6xx xxxxx';
    }

    
    if (id.startsWith('klausimas')) {
      const skaicius = Number(reiksme);
      if (!Number.isInteger(skaicius) || skaicius < 1 || skaicius > 10) {
        return 'Įveskite skaičių nuo 1 iki 10.';
      }
    }

    return '';                                          
  }


  // 3. Klaidos parodymas arba paslėpimas po lauku
  
  function rodytiKlaida(id) {
    const laukas = document.getElementById(id);
    const klaidosVieta = document.getElementById('klaida-' + id);
    const klaida = rastiKlaida(id);

    klaidosVieta.textContent = klaida;

    if (klaida) {
      laukas.classList.add('netinkamas');               // raudonas rėmelis
      laukas.classList.remove('tinkamas');
    } else {
      laukas.classList.remove('netinkamas');
      laukas.classList.add('tinkamas');                 // žalias rėmelis
    }
  }

  // 4. „Siųsti“ mygtuko įjungimas / išjungimas
 
  function atnaujintiMygtuka() {
    let visiGeri = true;

    for (const id of lauku_id) {
      if (rastiKlaida(id) !== '') {
        visiGeri = false;
      }
    }

    siustiMygtukas.disabled = !visiGeri;              
  }

  
  // 5. Telefono numerio formatavimas
 
  function formatuotiTelefona(reiksme) {
    let skaitmenys = reiksme.replace(/\D/g, '');       

    if (skaitmenys.startsWith('370')) {
      skaitmenys = skaitmenys.slice(3);              
    } else if (skaitmenys.startsWith('8')) {
      skaitmenys = skaitmenys.slice(1);               
    }

    skaitmenys = skaitmenys.slice(0, 8);                

    if (skaitmenys.length === 0) {
      return '';                                       
    }

    let rezultatas = '+370 ' + skaitmenys.slice(0, 3);  
    if (skaitmenys.length > 3) {
      rezultatas += ' ' + skaitmenys.slice(3);          
    }
    return rezultatas;
  }

  // 6. Tikrinimas realiu laiku - kiekvieną kartą įvedus simbolį
  
  for (const id of lauku_id) {
    const laukas = document.getElementById(id);

    laukas.addEventListener('input', function () {
      if (id === 'telefonas') {
        laukas.value = formatuotiTelefona(laukas.value); // formatuoju telefoną
      }
      rodytiKlaida(id);
      atnaujintiMygtuka();
    });
  }


  
  // 7. Paspaudus „Siųsti“

  forma.addEventListener('submit', function (ivykis) {
    ivykis.preventDefault();                            // a. puslapis NEperkraunamas

   
    lauku_id.forEach(rodytiKlaida);
    atnaujintiMygtuka();
    if (siustiMygtukas.disabled) return;

    
    const duomenys = {
      vardas: document.getElementById('vardas').value.trim(),
      pavarde: document.getElementById('pavarde').value.trim(),
      elPastas: document.getElementById('el_pastas').value.trim(),
      telefonas: document.getElementById('telefonas').value.trim(),
      adresas: document.getElementById('adresas').value.trim(),
      klausimas1: Number(document.getElementById('klausimas1').value),
      klausimas2: Number(document.getElementById('klausimas2').value),
      klausimas3: Number(document.getElementById('klausimas3').value)
    };

    
    console.log(duomenys);

    // 5. Apskaičiuoju 3 klausimų vidurkį
    const vidurkis = (duomenys.klausimas1 + duomenys.klausimas2 + duomenys.klausimas3) / 3;

    // d. Parodau duomenis formos apačioje
    const eilutes = [
      'Vardas: ' + duomenys.vardas,
      'Pavardė: ' + duomenys.pavarde,
      'El. paštas: ' + duomenys.elPastas,
      'Tel. numeris: ' + duomenys.telefonas,
      'Adresas: ' + duomenys.adresas,
      'Dizaino įvertinimas: ' + duomenys.klausimas1,
      'Turinio įvertinimas: ' + duomenys.klausimas2,
      'Rekomendacijos įvertinimas: ' + duomenys.klausimas3
    ];

    rezultatai.innerHTML = '';                          // išvalau senus rezultatus

    const antraste = document.createElement('h4');
    antraste.textContent = 'Pateikti duomenys';
    rezultatai.appendChild(antraste);

    for (const tekstas of eilutes) {
      const p = document.createElement('p');            // sukuriu naują <p>
      p.textContent = tekstas;                          
      rezultatai.appendChild(p);
    }

    // 5. Vidurkis formatu „Vardas Pavardė: vidurkis“
    const vidurkioEilute = document.createElement('p');
    vidurkioEilute.className = 'vidurkis';
    vidurkioEilute.textContent = duomenys.vardas + ' ' + duomenys.pavarde + ': ' + vidurkis.toFixed(1);
    rezultatai.appendChild(vidurkioEilute);
  });


  // 8. Paspaudus „Išvalyti“ - forma grąžinama į pradinę būseną
  
  isvalytiMygtukas.addEventListener('click', function () {
    forma.reset();                                      // išvalo visus laukus

    for (const id of lauku_id) {
      const laukas = document.getElementById(id);
      laukas.classList.remove('netinkamas', 'tinkamas'); 
      document.getElementById('klaida-' + id).textContent = ''; 
    }

    rezultatai.innerHTML = '';                          
    siustiMygtukas.disabled = true;                     
  });

});
/*
   12 laboratorinis darbas: kompetencijų pažangos modulis
    */

document.addEventListener('DOMContentLoaded', function () {

  // Jei puslapyje nėra modulio – nieko nedarome
  if (!document.getElementById('kompetencijos')) return;


  // ---------------------------------------------------------
  // 2a. ĮGŪDŽIŲ MASYVAS: kiekvienas įgūdis – objektas
  //     su pavadinimu, būsena ir patirties taškais (XP)
  //     Bendra suma: 455 XP (≥ 300 XP)
  // ---------------------------------------------------------
  const igudziai = [
    { pavadinimas: 'Python',                busena: 'Atlikta',    xp: 80 },
    { pavadinimas: 'HTML ir CSS',           busena: 'Atlikta',    xp: 60 },
    { pavadinimas: 'MATLAB',                busena: 'Mokomasi',   xp: 40 },
    { pavadinimas: 'SQL',                   busena: 'Mokomasi',   xp: 50 },
    { pavadinimas: 'Git ir GitHub',         busena: 'Mokomasi',   xp: 30 },
    { pavadinimas: 'JavaScript',            busena: 'Planuojama', xp: 70 },
    { pavadinimas: 'Mašininis mokymasis',   busena: 'Planuojama', xp: 80 },
    { pavadinimas: 'Duomenų vizualizacija', busena: 'Planuojama', xp: 45 }
  ];

  // 2b. Trys galimos būsenos
  const busenos = ['Planuojama', 'Mokomasi', 'Atlikta'];

  // Kiekvienai būsenai – jos stulpelis HTML faile
  const stulpeliai = {
    'Planuojama': document.getElementById('stulpelis-planuojama'),
    'Mokomasi':   document.getElementById('stulpelis-mokomasi'),
    'Atlikta':    document.getElementById('stulpelis-atlikta')
  };

  // Papildoma 2: trys pasiekimai
  const pasiekimai = [
    { id: 'atradejas', pavadinimas: 'Įgūdžių atradėjas', aprasymas: 'Atlikite bent 1 įgūdį',   ikona: 'bi-compass' },
    { id: 'meistras',  pavadinimas: 'Įgūdžių meistras',  aprasymas: 'Atlikite bent 4 įgūdžius', ikona: 'bi-award' },
    { id: 'ekspertas', pavadinimas: 'Įgūdžių ekspertas', aprasymas: 'Pasiekite 4 lygį',         ikona: 'bi-trophy' }
  ];

  // Raktas, kuriuo duomenys saugomi naršyklėje
  const SAUGYKLOS_RAKTAS = 'cvIgudziuBusenos';


  
  // FUNKCIJA 1: korteliu atvaizdavimas (2d, 2e, 3a, 3b)
  // Kortelės sukuriamos JavaScript – HTML faile jų nėra
  function rodytiKorteles() {

    // Išvalome visus tris stulpelius
    for (const busena of busenos) {
      stulpeliai[busena].innerHTML = '';
    }

    // Kiekvienam įgūdžiui sukuriame kortelę
    igudziai.forEach(function (igudis, indeksas) {

      const kortele = document.createElement('div');
      kortele.className = 'igudzio-kortele';

      // Pavadinimas
      const pavadinimas = document.createElement('h4');
      pavadinimas.textContent = igudis.pavadinimas;

      // Patirties taškai
      const xp = document.createElement('span');
      xp.className = 'igudzio-xp';
      xp.textContent = igudis.xp + ' XP';

      // Būsenos pasirinkimas (3a)
      const pasirinkimas = document.createElement('select');
      pasirinkimas.className = 'busenos-pasirinkimas';
      pasirinkimas.setAttribute('aria-label', 'Įgūdžio „' + igudis.pavadinimas + '“ būsena');

      for (const busena of busenos) {
        const variantas = document.createElement('option');
        variantas.value = busena;
        variantas.textContent = busena;
        if (busena === igudis.busena) {
          variantas.selected = true;           // pažymime esamą būseną
        }
        pasirinkimas.appendChild(variantas);
      }

      // Pakeitus būseną – atnaujiname viską be puslapio perkrovimo (3b)
      pasirinkimas.addEventListener('change', function () {
        igudziai[indeksas].busena = pasirinkimas.value;
        issaugotiBusenas();
        atnaujintiModuli();
      });

      kortele.appendChild(pavadinimas);
      kortele.appendChild(xp);
      kortele.appendChild(pasirinkimas);

      // Kortelę dedame į jos būsenos stulpelį
      stulpeliai[igudis.busena].appendChild(kortele);
    });
  }



  // FUNKCIJA 2: bendro XP skaičiavimas (3c, 3d, 4a)
  // Skaičiuojami tik „Atlikta“ įgūdžiai
  function skaiciuotiXP() {
    let suma = 0;
    for (const igudis of igudziai) {
      if (igudis.busena === 'Atlikta') {
        suma += igudis.xp;
      }
    }
    return suma;
  }



  // FUNKCIJA 3: lygio ir rango nustatymas (4b)
  // Grąžina objektą: lygis, rangas, lygio pradžia ir pabaiga

  function nustatytiLygi(xp) {
    if (xp >= 300) {
      return { lygis: 4, rangas: 'Profesionalas', nuo: 300, iki: null };
    } else if (xp >= 150) {
      return { lygis: 3, rangas: 'Specialistas',  nuo: 150, iki: 300 };
    } else if (xp >= 50) {
      return { lygis: 2, rangas: 'Praktikantas',  nuo: 50,  iki: 150 };
    } else {
      return { lygis: 1, rangas: 'Pradedantysis', nuo: 0,   iki: 50 };
    }
  }



  // FUNKCIJA 4: XP, lygio, rango ir progreso juostos rodymas (4c, 5)
  function atnaujintiProgresa(xp, info) {
    document.getElementById('xp-suma').textContent = xp + ' XP';
    document.getElementById('lygis').textContent = info.lygis + ' lygis';
    document.getElementById('rangas').textContent = info.rangas;

    const juosta = document.getElementById('xp-progresas');
    const tekstas = document.getElementById('xp-tekstas');
    let procentai;

    if (info.lygis === 4) {
      // 5d. Pasiekus 4 lygį – juosta pilna
      procentai = 100;
      tekstas.textContent = 'Pasiektas aukščiausias lygis!';
    } else {
      // 5b. Progresas nuo lygio pradžios iki kito lygio ribos
      // Pvz. 100 XP: (100 - 50) / (150 - 50) * 100 = 50 %
      procentai = (xp - info.nuo) / (info.iki - info.nuo) * 100;
      tekstas.textContent = 'Iki ' + (info.lygis + 1) + ' lygio liko ' +
                            (info.iki - xp) + ' XP (' + Math.round(procentai) + ' %)';
    }

    juosta.style.width = procentai + '%';
  }


  
  // FUNKCIJA 5: statistika (6)
  // Grąžina atliktų įgūdžių skaičių – jo reikia ir pasiekimams

  function atnaujintiStatistika() {
    const viso = igudziai.length;
    let atlikta = 0;
    for (const igudis of igudziai) {
      if (igudis.busena === 'Atlikta') {
        atlikta++;
      }
    }
    const procentas = Math.round(atlikta / viso * 100);

    document.getElementById('stat-viso').textContent = viso;
    document.getElementById('stat-atlikta').textContent = atlikta;
    document.getElementById('stat-procentas').textContent = procentas + '%';

    return atlikta;
  }

  // FUNKCIJA 6: ikonėlės keitimas pagal lygį (7d, 7e)
  
  function atnaujintiAvatara(lygis) {
    const avataras = document.getElementById('avataras');
    let failas;

    if (lygis === 1) {
      failas = 'assets/img/avataras-1.svg';
    } else if (lygis === 2) {
      failas = 'assets/img/avataras-2.svg';
    } else if (lygis === 3) {
      failas = 'assets/img/avataras-3.svg';
    } else {
      failas = 'assets/img/avataras-4.svg';
    }

    avataras.src = failas;
    avataras.alt = 'Mano personažas – ' + lygis + ' lygis';
  }



  // FUNKCIJA 7: pasiekimai (papildoma 2)
  // Kortelės rodomos visada; atrakintos – kitaip atrodo
  
  function atnaujintiPasiekimus(atliktaSk, lygis) {
    const vieta = document.getElementById('pasiekimai');
    vieta.innerHTML = '';

    for (const pasiekimas of pasiekimai) {

      // Tikriname sąlygą
      let atrakinta = false;
      if (pasiekimas.id === 'atradejas') {
        atrakinta = atliktaSk >= 1;
      } else if (pasiekimas.id === 'meistras') {
        atrakinta = atliktaSk >= 4;
      } else if (pasiekimas.id === 'ekspertas') {
        atrakinta = lygis === 4;
      }

      // Kortelė
      const stulpelis = document.createElement('div');
      stulpelis.className = 'col-md-4';

      const kortele = document.createElement('div');
      kortele.className = atrakinta ? 'pasiekimas atrakintas' : 'pasiekimas';

      const ikona = document.createElement('i');
      ikona.className = 'bi ' + (atrakinta ? pasiekimas.ikona : 'bi-lock-fill');

      const pavadinimas = document.createElement('h4');
      pavadinimas.textContent = pasiekimas.pavadinimas;

      const aprasymas = document.createElement('p');
      aprasymas.textContent = pasiekimas.aprasymas;

      const zyma = document.createElement('span');
      zyma.className = 'pasiekimo-zyma';
      zyma.textContent = atrakinta ? 'Atrakinta' : 'Neatrakinta';

      kortele.appendChild(ikona);
      kortele.appendChild(pavadinimas);
      kortele.appendChild(aprasymas);
      kortele.appendChild(zyma);
      stulpelis.appendChild(kortele);
      vieta.appendChild(stulpelis);
    }
  }


  
  // FUNKCIJA 8 ir 9: vietinė saugykla – Local Storage (papildoma 1)
  
  function issaugotiBusenas() {
    const issaugoti = {};
    for (const igudis of igudziai) {
      issaugoti[igudis.pavadinimas] = igudis.busena;     // pvz. { "Python": "Atlikta", ... }
    }
    try {
      localStorage.setItem(SAUGYKLOS_RAKTAS, JSON.stringify(issaugoti));
    } catch (klaida) {
      // jei naršyklė neleidžia saugoti – tiesiog tęsiame
    }
  }

  function uzkrautiBusenas() {
    let tekstas = null;
    try {
      tekstas = localStorage.getItem(SAUGYKLOS_RAKTAS);
    } catch (klaida) {
      return;
    }

    // 1c. Jei nieko neišsaugota – paliekame pradines būsenas
    if (tekstas === null) return;

    const issaugota = JSON.parse(tekstas);
    for (const igudis of igudziai) {
      const busena = issaugota[igudis.pavadinimas];
      if (busenos.includes(busena)) {
        igudis.busena = busena;                         // 1b. atkuriame būseną
      }
    }
  }


  
  // PAGRINDINĖ FUNKCIJA: viską perskaičiuoja ir atnaujina
  // Kviečiama atsikrovus puslapiui ir kiekvieną kartą pakeitus būseną
 
  function atnaujintiModuli() {
    rodytiKorteles();
    const xp = skaiciuotiXP();
    const info = nustatytiLygi(xp);
    atnaujintiProgresa(xp, info);
    const atliktaSk = atnaujintiStatistika();
    atnaujintiAvatara(info.lygis);
    atnaujintiPasiekimus(atliktaSk, info.lygis);
  }


  // Paleidimas
  uzkrautiBusenas();
  atnaujintiModuli();

});