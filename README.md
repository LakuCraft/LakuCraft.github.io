# LakuCraftin verkkosivut

Valmis staattinen sivusto GitHub Pagesissa. Sivusto toimii ilman build-työkaluja.

## Ennen julkaisua

1. Avaa `config.js`.
2. Lisää `serverAddress`-kenttään oikea Minecraft-palvelimen osoite.
3. Tarkista Discord-kutsulinkki `index.html`-tiedostosta.
4. Tarkista äänestyssivujen osoitteet `config.js`-tiedoston `voteLinks`-listasta.

Älä lisää API-avaimia, salasanoja tai muita salaisuuksia tähän julkiseen sivustoon.

## Julkaisu GitHub Pagesissa

1. Luo GitHubiin uusi repository esimerkiksi nimellä `lakucraft-sivut`.
2. Lataa tämän kansion **sisältö** repositoryn juureen ja puske tiedostot `main`-haaraan.
3. Avaa repositorion **Settings → Pages**.
4. Valitse **Deploy from a branch**, branchiksi `main` ja kansioksi `/(root)`, sitten **Save**.
5. GitHub näyttää julkaistun sivun osoitteen Pages-asetuksissa.

Sivun voi esikatsella avaamalla `index.html` selaimessa.

Äänestysnapit luetaan `config.js`-tiedostosta. Äänestys, kuvagalleria ja ylläpitotiimin esittely löytyvät `/yhteiso/`-sivulta. Palvelimen IP näytetään kopioitavana etusivun alakulmassa ja liittymissivun osoitekortissa; osoite tulee `config.js`-tiedoston `serverAddress`-asetuksesta. Liittymissivulla on myös ohje Simple Voice Chat -asiakasmodin lataamiseen.

Palvelimen live-tila, IP-osoitteet ja usein kysytyt kysymykset löytyvät `/info/`-sivulta. Tiedot käyttävät `config.js`-tiedoston palvelinasetuksia.

Sivuston tumma, sinisävyinen ulkoasu määritellään `quut-inspired.css`-tiedostossa. Etusivulla ei näytetä pelimuotoja, äänestystä, galleriaa tai ylläpitotiimiä. Yhteisösisältö löytyy `/yhteiso/`-sivulta ja tarkemmat liittymisohjeet `/liity/`-sivulta.

Sivujen osoitteet eivät tarvitse `.html`-päätettä: `/info/`, `/liity/`, `/yhteiso/` ja `/säännöt/`. Vanhoista `.html`-osoitteista ohjataan uusiin osoitteisiin.

Sivuston oma osoite on `https://lakucraft.github.io/`; Minecraft-palvelimen osoite säilyy erillisenä `LakuCraft.coldmc.lol`-osoitteena. Hakukoneita varten sivustolla on `robots.txt`, `sitemap.xml`, sivukohtaiset metatiedot ja etusivun rakenteinen WebSite-tieto. Sivuston voi lisätä Google Search Consoleen indeksointipyynnön nopeuttamiseksi; hakutuloksiin pääsyä tai sijoitusta ei voi taata.

Kaikilla sivuilla on yhteinen alatunniste. Ylläpitohakemus ja rangaistuksen lievennyspyyntö ohjaavat Discordiin. Arvojen ajantasaiset tiedot löytyvät etusivun "Miten saa arvoja?" -osiosta. Käyttöehdot ja tietosuojaseloste ovat sääntösivun alaosassa.
