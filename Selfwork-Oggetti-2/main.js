let agenda = {
    contatti : [
        {nome: 'Michele', numero: '321232123'},
        {nome: 'Antonio', numero: '456545654'},
        {nome: 'Giuseppe', numero: '789878987'},
    ],

    mostrare_contatti : function(){
        this.contatti.forEach((contact, i) => console.log(`${i}. ${contact.nome} - ${contact.numero}`));
    },

    mostrare_contatto : function(c){
       let contact = this.contatti.find((contact) => contact.nome.toLocaleLowerCase() == c.toLocaleLowerCase());
       console.log(contact);
    },
    
    rimuovere_contatto : function(r){
       let contact = this.contatti.find((contact) => contact.nome.toLocaleLowerCase() == r.toLocaleLowerCase());
       if(contact) {
            let index = this.contatti.indexOf(contact);
            this.contatti.splice(index, 1);
        }
    },

    aggiungere_contatto : function(nuovo_nome, nuovo_numero){
        this.contatti.push({nome: nuovo_nome, numero: nuovo_numero});
    },

    modificare_contatto : function(nome_attuale, nuovo_nome, nuovo_numero){
        let contact = this.contatti.find((c) => c.nome.toLocaleLowerCase() == nome_attuale.toLocaleLowerCase());
        if(contact) {
            if(nuovo_nome) {
                let nome_minuscolo = nuovo_nome.toLocaleLowerCase();
                contact.nome = nome_minuscolo.slice(0, 1).toLocaleUpperCase() + nome_minuscolo.slice(1);
            }
            if(nuovo_numero){
                contact.numero = nuovo_numero;
            }
        }
    }
}
agenda.mostrare_contatti();
agenda.mostrare_contatto('Michele');
agenda.mostrare_contatto('AnToNiO');
agenda.mostrare_contatto('giuseppe');
agenda.rimuovere_contatto('GiuseppE');
agenda.rimuovere_contatto('Gennaro');
agenda.rimuovere_contatto('antonio');
agenda.mostrare_contatti();
agenda.aggiungere_contatto('Angelo', 234354545);
agenda.mostrare_contatti();
agenda.modificare_contatto('Angelo', 'Marco', 44444444);
agenda.mostrare_contatti();