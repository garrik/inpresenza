# In Presenza
L'applicazione serve a tenere traccia delle persone presenti in ufficio.
L'elenco delle persone può essere popolato inserendo manualmente un nome alla volta o con un elenco di nomi letto da un file. 
Le persone aggiunte tramite file non vengono rimosse automaticamente.
Le persone aggiunte manualmente sono ospiti e vengono rimossi ogni Lunedì.

Il bottone `Aggiungi persona` permette di inserire un nuovo nome all'elenco.
Al posto di un nome è possibile scrivere un comando, ogni comando comincia con il carattere `#`.

## Comandi
* _#reset_: Cancella l'elenco delle persone e le informazioni di presenza/assenza
* _#clear_: Cancella la presenza per tutti, imposta tutti assenti
* _#removeguests_: Cancella l'elenco degli ospiti
* _#remove_ nome: Cancella la persona di nome _nome_ dall'elenco
* _#load_: Carica l'elenco di persone da un file di testo (formato: un nome per riga)
* _#export_: Salva un file in formato csv contenente gli eventi di ingresso/uscita (gli eventi esportati non saranno più presenti nelle esportazioni successive)

## Browser
La pagina è dedicata ad un tablet con chrome 136.0.7103.125 e android 11