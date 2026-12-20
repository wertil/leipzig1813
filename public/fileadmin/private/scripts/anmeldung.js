let offiziereCountDomEl;
let unteroffiziereCountDomEl;
let mannschaftenCountDomEl;
let musikerCountDomEl;
let marketenderinnenCountDomEl;
let kinderCountDomEl;
let personCountDomEl;
let sonstigeCountDomEl;

let anzahlKanonenDomEl
let anzahlMusketenDomEl;
let anzahlZelteDomEl;
let anzahlPferdeDomEl;
let anzahlMarkZelteDomEl;

let arrayOfCountFields = [];

let safefyRulesLabel;
let privacyLabel;


new Vue({
    el: ".form-nav",
    data: {
        languages: ['deutsch', 'english', 'русский', 'français'],
        picked: 0,
        translation: {
            anmeldung: ['Anmeldung', 'Inscription', 'регистрация', 'announcement'],
            vereinsname: ['Vereinsname', 'Name of group', 'название клуба', 'Nom du groupe'],
            vereinsAnschrift: ['Vereinsanschrift', 'Address of the group', 'адрес клуба', 'Adresse du groupe'],
            ansprechpartner: ['Ansprechpartner', 'Chief of the group', 'контактное лицо', 'Responsable du groupe'],
            telefon: ['Telefon', 'Phone', 'телефон', 'téléphone'],
            email: ['E-Mail', 'E-mail', 'E-Mail', 'Email'],
            land: ['Land', 'Country', 'страна', 'pays'],
            veranstaltung: ['Veranstaltung', 'Event', 'мероприятие', 'événement'],
            zuordnung: ['Zuordnung', 'Party', 'принадлежность', 'affectation'],
            zivil: ['Zivil', 'Civil', 'гражданское лицо', 'civils'],
            verbuendete: ['Verbündete', 'Allies', 'союзнические войска', 'allié'],
            napoleonRheinbund: ['Napoleon/ Rheinbund', 'Napoleon/ Rheinbund', 'войска Наполеона / Рейнского Союза', 'Napoléon / Rheinbund'],
            personenInsgesamt: ['Personen insgesamt', 'Total individuals', 'количество участников всего', 'Nombre de personnes'],
            davonOffiziere: ['davon Offiziere', 'Number of officers', 'количество офицеров', 'Nombre de officiers'],
            davonUnteroffiziere: ['davon Unteroffiziere', 'Number of corporals', 'количество унтер-офицеров', 'Nombre des sous-officiers'],
            davonMannschaften: ['davon Mannschaften', 'Number of soldiers', 'количество рядовых', 'Nombre de soldats'],
            davonMusiker: ['davon Musiker', 'Number of drummers', 'количество музыкантов', 'Nombre de musiciens'],
            davonMarketenderinnen: ['davon Marketenderinnen', 'Number of sutlers', 'количество маркитанток', 'Nombre des vivandières'],
            davonKinder: ['davon Kinder', 'Number of children', 'количество детей', 'Nombre de d\'enfants'],
            sonstige: ['Sonstige', 'Number of others', 'другие участники', 'D´autres'],
            biwak: ['Biwak', 'Biwak', 'Biwak', 'Biwak'],
            privat: ['Privat', 'Private', 'Privat', 'en privé'],
            tagesgast: ['Tagesgast', 'Day participants', 'Tagesgast', 'jour participants'],
            flagge: ['Flagge', 'Flag', 'Flag', 'Drapeau'],
            anzahlZelte: ['Anzahl Zelte', 'Number of tents', 'количество палаток', 'Nombre de tentes'],
            anzahlMarketenderzelte: ['Anzahl Marketenderzelte', 'Number of sutlers tents', 'количество маркитанток палаток', 'Nombre de vivandières de tentes'],
            stellflaecheMarketenderzelte: ['Stellfläche Marketenderzelte', 'size of sutlers tents', 'размер маркитанток палаток', 'Taille vivandières de tentes'],
            anzahlPferde: ['Anzahl Pferde', 'Number of horses', 'количество лошадей', 'Nombre de chevaux'],
            anzahlMusketen: ['Anzahl Musketen', 'Number of rifles', 'количество мушкетов', 'Nombre fusils'],
            anzahlKanonen: ['Anzahl Kanonen', 'Number of cannons', 'количество пушек', 'Nombre canons'],
            tagAnreise: ['Tag Anreise', 'Day of arrival', 'дата прибытия', 'Jour d’arrivée'],
            tagAbreise: ['Tag Abreise', 'Day of departure', 'дата отъезда', 'Jour d’départ'],
            bemerkungen: ['Bemerkungen', 'Comment', 'примечания', 'Remarques'],
            datenschutz: ['Datenschutz', 'Privacy', 'защи́та да́нных', 'protection des données'],
            sicherheitsregularien: ['Sicherheitsregularien', 'Security Rules', 'правила техники безопасности', 'v Consignes de sécurité et de comportement'],
            gelesen: ['akzeptiert und gelesen', 'read and accepted', 'Читайте и принимайте', 'lu et accepté'],
            absenden: ['Absenden', 'Submit', 'Submit', 'soumettre']
        },
        offiziere: 0,
        unteroffiziere: 0,
        mannschaften: 0,
        musiker: 0,
        marketenderinnen: 0,
        kinder: 0,
        sonstige: 0,
    },
    methods: {
        translate(selector, term) {
            const inputSelector = '#' + selector.slice(6, -2);
            const input = document.querySelector(inputSelector);
            let isRequired = false;
            if(input) {
                isRequired = input.hasAttribute('required');
            }
            document.querySelector(selector).innerHTML = this.translation[term][this.picked] + (isRequired ? '*' : '');
        },
        translateCheckbox(selector, term) {
            if (document.querySelector(selector))
                document.querySelector(selector).nextSibling.textContent = this.translation[term][this.picked]
        },
        translateSubmit(term) {
            document.querySelector('[type="submit"]').setAttribute("value", this.translation[term][this.picked]);
        },
        isActive(index) {
            return index == this.picked
        },
        setPicked(index) {
            this.picked = index;
            this.translateAll();
        },
        translateAll() {
            this.translate(".tx-powermail h3", "anmeldung");
            this.translate(".powermail_legend", "anmeldung");
            this.translate('[for="powermail_field_vereinsname"]', "vereinsname");
            this.translate('[for="powermail_field_ansprechpartner"]', "ansprechpartner");
            this.translate('[for="powermail_field_vereinsanschrift"]', "vereinsAnschrift");
            this.translate('[for="powermail_field_telefon"]', "telefon");
            this.translate('[for="powermail_field_email"]', "email");
            this.translate('[for="powermail_field_land"]', "land");
            this.translate('[for="powermail_field_zuordnung"]', "zuordnung");
            this.translateCheckbox('#powermail_field_zuordnung_1[value="Zivil"]', "zivil");
            this.translateCheckbox('#powermail_field_zuordnung_2[value="Verbündete"]', "verbuendete");
            this.translateCheckbox('#powermail_field_zuordnung_3[value="Napoleon/ Rheinbund"]', "napoleonRheinbund");
            this.translate('[for="powermail_field_personeninsgesamt"]', "personenInsgesamt");
            this.translate('[for="powermail_field_davonoffiziere"]', "davonOffiziere");
            this.translate('[for="powermail_field_davonunteroffiziere"]', "davonUnteroffiziere");
            this.translate('[for="powermail_field_davonmannschaften"]', "davonMannschaften");
            this.translate('[for="powermail_field_davonmusiker"]', "davonMusiker");
            this.translate('[for="powermail_field_davonmarketenderinnen"]', "davonMarketenderinnen");
            this.translate('[for="powermail_field_davonkinder"]', "davonKinder");
            this.translate('[for="powermail_field_sonstige"]', "sonstige");
            this.translate('[for="powermail_field_biwak"]', "biwak");
            this.translateCheckbox('#powermail_field_biwak_4[value="Privat"]', "privat");
            this.translateCheckbox('#powermail_field_biwak_5[value="Tagesgast"]', "tagesgast");
            this.translate('[for="powermail_field_anzahlzelte"]', "anzahlZelte");
            this.translate('[for="powermail_field_anzahlmarketenderzelte"]', "anzahlMarketenderzelte");
            this.translate('[for="powermail_field_stellflaechemarketenderzelte"]', "stellflaecheMarketenderzelte");
            this.translate('[for="powermail_field_anzahlpferde"]', "anzahlPferde");
            this.translate('[for="powermail_field_anzahlmusketen"]', "anzahlMusketen");
            this.translate('[for="powermail_field_anzahlkanonen"]', "anzahlKanonen");
            this.translate('[for="powermail_field_taganreise"]', "tagAnreise");
            this.translate('[for="powermail_field_tagabreise"]', "tagAbreise");
            this.translate('[for="powermail_field_bemerkungen"]', "bemerkungen");
            this.translate('[for="powermail_field_sicherheitsregularien"]', "sicherheitsregularien");
            this.translate('[for="powermail_field_datenschutz"]', "datenschutz");
            this.translateCheckbox('#powermail_field_sicherheitsregularien_1', "gelesen");
            this.translateCheckbox('#powermail_field_datenschutz_1', "gelesen");
            this.translateSubmit("absenden");
        },

        linkLabel(el, url) {
            const new_html = `
                <a href='${url}' target="_blank">${el.innerHTML}</a>
                <span class="mandatory">*</span>
                `;
            el.innerHTML = new_html;
        }
    },
    computed: {
     persons() {
          return (
              this.offiziere +
              this.unteroffiziere +
              this.mannschaften +
              this.musiker +
              this.marketenderinnen +
              this.kinder +
              this.sonstige
          )
      }
    },
    watch: {
        picked: {
            handler() {
                localStorage.setItem('picked', JSON.stringify(this.picked));
            },
            deep: true,
        },
        persons: {
            handler() {
                personCountDomEl.value = this.persons;
            }
        }
    },

    mounted() {
        if (localStorage.getItem('picked')) this.picked = JSON.parse(localStorage.getItem('picked'));



        // wait until form is loaded:
        document.onreadystatechange = () => {
            if (document.readyState == "complete") {
                this.translateAll();
                offiziereCountDomEl = document.querySelector('#powermail_field_davonoffiziere');
                unteroffiziereCountDomEl = document.querySelector('#powermail_field_davonunteroffiziere');
                mannschaftenCountDomEl = document.querySelector('#powermail_field_davonmannschaften');
                musikerCountDomEl = document.querySelector('#powermail_field_davonmusiker');
                marketenderinnenCountDomEl = document.querySelector('#powermail_field_davonmarketenderinnen');
                kinderCountDomEl = document.querySelector('#powermail_field_davonkinder');
                personCountDomEl = document.querySelector('#powermail_field_personeninsgesamt');
                sonstigeCountDomEl = document.querySelector('#powermail_field_sonstige');

                safefyRulesLabel = document.querySelector('.powermail_fieldwrap_sicherheitsregularien .control-label')
                this.linkLabel(safefyRulesLabel, 'https://leipzig1813.com/reenactors/sicherheitsregularien-/-safety-regulations-/-reglements-de-securite');
                privacyLabel = document.querySelector('.powermail_fieldwrap_datenschutz .control-label')
                this.linkLabel(privacyLabel, 'https://leipzig1813.com/verband/datenschutz');

                arrayOfCountFields = [
                    { el: offiziereCountDomEl, countProp: 'offiziere'},
                    { el: unteroffiziereCountDomEl, countProp: 'unteroffiziere'},
                    { el: mannschaftenCountDomEl, countProp: 'mannschaften'},
                    { el: musikerCountDomEl, countProp: 'musiker'},
                    { el: marketenderinnenCountDomEl, countProp: 'marketenderinnen'},
                    { el: kinderCountDomEl, countProp: 'kinder'},
                    { el: sonstigeCountDomEl, countProp: 'sonstige'},
                ]

                // reset person count field to 0 and set event listener
                arrayOfCountFields.forEach(item => {
                    item.el.value = 0;
                    item.el.addEventListener('input', (e) => {
                        const value = Number(e.target.value);
                        // powermail does not provide a min value setting, so we set the min of the input field to 0 here
                        if(value < 0) {
                            e.target.value = 0;
                            this[item.countProp] = 0;
                        } else {
                            this[item.countProp] = value;
                        }
                    });
                })

                // person count shows the sum of all person count field, so we disable the input here
                personCountDomEl.readOnly = true;
                personCountDomEl.style.cssText = ' background: none; font-weight: bold;opacity: 1;';


                // prefill some field to 0 because powermail feature does not work for some reason
                anzahlKanonenDomEl = document.querySelector('#powermail_field_anzahlkanonen');
                anzahlMusketenDomEl = document.querySelector('#powermail_field_anzahlmusketen');
                anzahlZelteDomEl = document.querySelector('#powermail_field_anzahlzelte');
                anzahlPferdeDomEl = document.querySelector('#powermail_field_anzahlpferde');
                anzahlMarkZelteDomEl = document.querySelector('#powermail_field_anzahlmarketenderzelte');

                const fieldsPrefilledToZero = [
                    anzahlKanonenDomEl,
                    anzahlMusketenDomEl,
                    anzahlZelteDomEl,
                    anzahlPferdeDomEl,
                    anzahlMarkZelteDomEl,
                ]

                fieldsPrefilledToZero.forEach(item => {
                    item.value = 0;
                })
            }
        }

    },

})
;

/*

Vereinsname: | *name=input,40
Ansprechpartner: | *chef=input,40
Vereinsanschrift: | *anschrift=textarea,40,5
Telefon: | telefon=input,40
E-Mail: | *email=input,40
Veranstaltung | Veranstaltung=radio | 2020 207. Jahrestag
Zuordnung: | *Zuordnung=radio | Zivil, Verbündete, Napoleon/ Rheinbund
Personen insgesamt: | *anzahl_personen=input
davon Offiziere | anzahl_offiziere=input
davon Unteroffiziere | anzahl_unteroffiziere=input
davon Mannschaften | anzahl_mannschaften=input
davon Musiker | anzahl_musiker=input
davon Marketenderinnen | anzahl_marketend=input
davon Kinder | Anzahl_Kinder=input
Sonstige: | anzahl_sonstige=input
Biwak | *Biwak=radio | Torhaus Dölitz, Torhaus Markkleeberg, Liebertwolkwitz, Privat, Tagesgast
Anzahl Zelte: | Anzahl_Zelte=input
Anzahl Marketenderzelte: | Anzahl_Marketenderzelte=input
Stellfläche Marketenderzelte: | Stellflche_Marketenderzelte=input
Anzahl Pferde: | Anzahl_Pferde=input
Anzahl Musketen: | Anzahl_musketen=input
Anzahl Kanonen: | Anzahl_Kanonen=input
Tag Anreise: | *Tag_Anreise=input
Tag Abreise: | *Tag_Abreise=input
Bemerkungen: | Bemerkungen=textarea,40,5
Sicherheitsregularien | *sicherheitsregularien=check
| formtype_mail=submit | Absenden
| html_enabled=hidden | 1
| subject=hidden | Anmeldung
# Example content:


Name of the group: | *name=input,40
Chief of the group: | *chef=input,40
Address of the group: | *anschrift=textarea,40,5
Phone: | telefon=input,40
eMail: | *email=input,40
Event: | Veranstaltung=radio | 2019 206th anniversary
party: | *Zuordnung=radio | Civil, Allies, Napoleon/ Rheinbund
Total individuals: | anzahl_personen=input
Number of officers: | anzahl_offiziere=input
Number of corporals: | anzahl_unteroffiziere=input
Number of soldiers: | anzahl_mannschaften=input
Number of drummers: | anzahl_musiker=input
Number of sutlers: | anzahl_marketend=input
Number of infants: | Anzahl_Kinder=input
Number of others: | anzahl_sonstige=input
Biwak | *Biwak=radio | Torhaus Dölitz, Torhaus Markkleeberg, Liebertwolkwitz, Private, Day participants
Flag: | *Flagge=radio | yes, no
Number of tents: | Anzahl_Zelte=input
Number of sutlers tents: | Anzahl_Marketenderzelte=input
size of sutlers tents: | Stellflche_Marketenderzelte=input
Number of horses: | Anzahl_Pferde=input
Number of rifles: | Anzahl_musketen=input
Number of cannons: | Anzahl_Kanonen=input
Day of arrival: | *Tag_Anreise=input
Day of departure: | *Tag_Abreise=input
comment: | Bemerkungen=textarea,40,5



Nom du groupe: | *name=input,40
Responsable du groupe: | *chef=input,40
Adresse du groupe: | *anschrift=textarea,40,5
téléphone: | telefon=input,40
Email: | *email=input,40
événement: | Veranstaltung=radio | 2019
affectation: | *Zuordnung=radio | vêtements civils, allié, Napoléon / Rheinbund
Nombre de personnes: | anzahl_personen=input
Nombre de officiers: | anzahl_offiziere=input
Nombre des sous-officiers: | anzahl_unteroffiziere=input
Nombre de soldats: | anzahl_mannschaften=input
Nombre de musiciens: | anzahl_musiker=input
Nombre des vivandières: | anzahl_marketend=input
Nombre de d'enfants: | Anzahl_Kinder=input
D´autres: | anzahl_sonstige=input
Biwak | *Biwak=radio | Torhaus Dölitz, Torhaus Markkleeberg, Liebertwolkwitz, en privé, jour participants
Drapeau: | *Flagge=radio | oui, non
Nombre de tentes: | Anzahl_Zelte=input
Nombre de vivandières de tentes: | Anzahl_Marketenderzelte=input
Taille vivandières de tentes: | Taille vivandières de tentes=input
Nombre de chevaux: | Anzahl_Pferde=input
Nombre fusils: | Anzahl_musketen=input
Nombre canons: | Anzahl_Kanonen=input
Jour d’arrivée: | *Tag_Anreise=input
Jour d’départ:| *Tag_Abreise=input
Remarques: | Bemerkungen=textarea,40,5

v Consignes de sécurité et de comportement | *Consignes =check

| formtype_mail=submit | soumettre
| html_enabled=hidden | 1
| subject=hidden | Anmeldung 2016
# Example content:


название клуба: | *name=input,40
контактное лицо: | *chef=input,40
адрес клуба: | *anschrift=textarea,40,5
телефон: | telefon=input,40
адрес электронной почты: | *email=input,40
мероприятие | Veranstaltung=radio | 2019 206. Jahrestag
принадлежность: | *Zuordnung=radio | гражданское лицо, союзнические войска, войска Наполеона / Рейнского Союза
количество участников всего: | *anzahl_personen=input
количество офицеров: | anzahl_offiziere=input
количество унтер-офицеров:| anzahl_unteroffiziere=input
количество рядовых: | anzahl_mannschaften=input
количество музыкантов: | anzahl_musiker=input
количество маркитанток: | anzahl_marketend=input
количество детей: | Anzahl_Kinder=input
другие участники: | anzahl_sonstige=input
Biwak | *Biwak=radio | Torhaus Dölitz, Torhaus Markkleeberg, Liebertwolkwitz, Privat, Tagesgast
количество палаток: | Anzahl_Zelte=input
количество маркитанток палаток: | Anzahl_Marketenderzelte=input
размер маркитанток палаток: | Stellflche_Marketenderzelte=input
количество лошадей: | Anzahl_Pferde=input
количество мушкетов: | Anzahl_musketen=input
количество пушек:| Anzahl_Kanonen=input
дата прибытия: | *Tag_Anreise=input
дата отъезда: | *Tag_Abreise=input
примечания: | Bemerkungen=textarea,40,5


правила техники безопасности | *sicherheitsregularienru=check

| formtype_mail=submit | Absenden

*/