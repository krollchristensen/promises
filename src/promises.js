// Importér Promise-versionen af fs-modulet
// (så vi kan bruge async/await i stedet for callback-funktionen)
const fs = require('fs/promises');

(async () => {
    try {
        // await venter på, at filen bliver læst færdig
        // 'utf8' betyder, at indholdet returneres som tekst
        const data = await fs.readFile('example.txt', 'utf8');

        // Når læsningen er færdig, udskrives filens indhold
        console.log(data);

    } catch (err) {
        // Hvis der opstår en fejl (fx filen ikke findes), fanges den her
        console.error('Kunne ikke læse fil:', err);
    }
})();
