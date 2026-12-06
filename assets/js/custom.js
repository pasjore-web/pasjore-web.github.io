/* 
   custom.js - 11 laboratorinis darbas: kontaktų forma */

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
  const tikRaides = /^[A-Za-zĄČĘĖĮŠŲŪŽąčęėįšųūž]+$/;      // tik raidės (ir lietuviškos)
  const elPastoFormatas = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;    // kažkas@kažkas.kažkas
  const telefonoFormatas = /^\+370 6\d{2} \d{5}$/;         // +370 6xx xxxxx


  // 2. Vieno lauko tikrinimas
  //    Grąžina klaidos tekstą arba tuščią eilutę, jei klaidų nėra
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
  //    f. raudonas rėmelis + klaidos tekstas
  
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
  //    e. Mygtukas aktyvus tik kai VISI laukai be klaidų
 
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
      p.textContent = tekstas;                          // textContent - saugiau nei innerHTML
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
