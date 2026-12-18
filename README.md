# Tombola di beneficenza

Tabellone da 1 a 90 con lettore QR, controllo manuale e registro delle vincite. Funziona in italiano, senza installare dipendenze.

## Prima della partita

1. Stampa [le 240 cartelle](Cartelle-240.pdf) su 60 fogli A4, solo fronte. Taglia lungo le linee tratteggiate.
2. Scarica e apri `index.html` in un browser oppure usa un server HTTPS. Per la fotocamera concedi l'accesso al browser. Se il lettore non è disponibile, digita il numero della cartella.
3. Prova con il 23 e il 46 sulla cartella 001. Verifica che compaia l'ambo sulla prima riga, poi premi **Nuova partita**.

## Durante la partita

- Segna ogni estratto, in ordine. Scansiona il QR o inserisci il numero da 001 a 240.
- Per una cartella tradizionale apri **Controllo rapido**. Puoi provare anche solo i numeri dichiarati. Per confermare completa i cinque numeri della riga. Per la tombola seleziona **Tre righe** e inserisci tutti i 15 numeri.
- Se due cartelle esterne hanno una riga identica, distingui le cartelle con codici diversi e riusa sempre lo stesso codice nei controlli successivi. Le righe che coincidono con una delle 720 righe in archivio vengono associate automaticamente alla cartella in archivio.
- Conferma solo le vincite ottenute con l'ultimo estratto nella fase in corso. Controlla tutti i pari merito prima di passare al premio seguente. La nuova fase inizia dalla prossima estrazione.
- Sulla stessa riga un ambo confermato esclude la terna e una terna confermata esclude la quaterna. La cinquina resta valida. La tombola richiede tutti e 15 i numeri.
- **Annulla** torna indietro di un'operazione. **Nuova partita** azzera estrazioni e registro.

La partita resta nella memoria locale del browser. Usa una sola scheda e lo stesso dispositivo. Non ci sono sincronizzazione tra dispositivi o invio di immagini a server esterni.

## Verifiche

Dalla radice del progetto esegui `node tests/verifica.cjs` per simulare estrazioni, premi, esclusioni, pari merito, annullamenti e controlli manuali.

Il lettore [jsQR](https://github.com/cozmo/jsQR) 1.4.0 è incorporato in index.html. Vedi [licenza Apache 2.0](LICENSE-jsQR.txt).
