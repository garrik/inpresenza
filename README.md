# In Presenza
L'applicazione serve a tenere traccia delle persone presenti in ufficio.
Le persone aggiunte tramite file non vengono rimosse automaticamente.
Le persone aggiunte manualmente sono ospiti e vengono rimossi ogni Lunedì.

## Comandi
* _#reset_: Cancella l'elenco delle persone e le informazioni di presenza/assenza
* _#clear_: Cancella la presenza per tutti, imposta tutti assenti
* _#removeguests_: Cancella l'elenco degli ospiti
* _#remove_ nome: Cancella la perona di nome _nome_ dall'elenco
* _#load_ file: Carica l'elenco di persone da un file di testo (formato: un nome per riga)
* _#export_: Salva un file contenente gli eventi di ingresso/uscita (gli eventi esportati non saranno più presenti nelle esportazioni successive)