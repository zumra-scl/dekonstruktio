// Tehtävä 1: Taulukon dekonstruktio
const numerot = [10, 20, 30, 40];
const [eka, ...loput] = numerot;

console.log("Tehtävä 1:");
console.log("eka:", eka); // 10
console.log("loput:", loput); // [20, 30, 40]
console.log("-----------------------");

// Tehtävä 2: Olion dekonstruktio
const opiskelija = {
  nimi: "Ville",
  ika: 34,
  koulutus: "Datanomi",
  kaupunki: "Helsinki",
};

const { nimi, ika, ...muutTiedot } = opiskelija;

console.log("Tehtävä 2:");
console.log("nimi:", nimi); // Ville
console.log("ika:", ika); // 34
console.log("muutTiedot:", muutTiedot); // {koulutus: "Datanomi", kaupunki: "Helsinki"}
console.log("-----------------------");

// Tehtävä 3: Spread-taulukko
const backend = ["Node.js", "SQL"];
const frontend = ["HTML", "CSS", "JavaScript"];

const fullstack = [...backend, ...frontend, "Git"];

console.log("Tehtävä 3:");
console.log("fullstack:", fullstack); // ["Node.js","SQL","HTML","CSS","JavaScript","Git"]
console.log("-----------------------");

// Tehtävä 4: Spread-olio
const perusTiedot = {
  nimi: "Anna",
  ika: 19,
};

const lisatiedot = {
  kaupunki: "Espoo",
  harrastus: "Ohjelmointi",
};

const kayttaja = { ...perusTiedot, ...lisatiedot, aktiivinen: true };

console.log("Tehtävä 4:");
console.log("kayttaja:", kayttaja);
