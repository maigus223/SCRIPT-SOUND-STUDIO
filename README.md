# SCRIPT-SOUND-STUDIO

**Give your writing system a voice.** Import your font and your word list, record yourself, and leave with every sound linked to its letter or word.

Made for people who create or teach a writing system, encoded in Unicode or not. Works on a computer or a phone, offline, with nothing to install.

*Version française plus bas.*

## What you need

1. **Your font**: `.ttf`, `.otf`, `.woff` or `.woff2`.
2. **Your word list**: an Excel `.xlsx` or a `.csv` table, one letter, syllable or word per row. No table yet? The tool gives you an empty template.

## How it works

1. **Home page**: import the two files, say what each column is for (script, Latin, meaning, theme), and which way your script is read: left to right, right to left, or top to bottom. If your table already shows it the right way round, nothing is flipped: you see your table and the tool side by side.
2. **Recording page**: record each sound. A light tells you when the room is quiet enough; it adjusts to your voice and your microphone from the first sound. You hear your voice right away: silences are cut, background hiss is reduced and every sound gets the same volume. Signs that are not pronounced on their own can be set aside.
3. **Listening page**: all your sounds, by theme, one by one or in a row. Doubtful sounds are flagged (voice too loud, two sounds heard, small noise, sound cut off). **Redo** opens recording on the right word, and **Back to the original** undoes the cleaning. Your original recording is always kept.
4. **Get your work**:
   - **Sound page**: a single HTML file. Touch a letter or a word, hear the voice. It works offline and can be put on any website.
   - **Sounds and backup (.zip)**: every sound as MP3, your original recordings, the list `sounds.csv` that links each sound to its letter or word, and the backup needed to continue later or on another device.

## Privacy

Your font, your word list and your voice stay on your device. No account, no server, no tracker, no advertising.

The sound page and the .zip contain your font. Check that its licence allows you to share it.

## Use it offline

It is a PWA: open the online version once, then press **Install** on the home page (on iPhone and iPad: Share, then Add to Home Screen). It then works without a connection, and updates itself when you are online.

You can also download this repository, unzip it, and open `index.html` in a recent Chrome, Edge, Firefox or Safari. On a phone, use the online version: browsers only allow the microphone on a secure page (https).

## New release

Change the same number in `version.txt`, `manifest.json`, `sw.js` and `index.html`.

## Licences

- Code: GNU GPL v3 or later (see `LICENSE`).
- Icon and texts: CC BY-SA 4.0.
- MP3 encoding: [lamejs](https://github.com/zhuker/lamejs) 1.2.7 ([@breezystack/lamejs](https://www.npmjs.com/package/@breezystack/lamejs)), LGPL-3.0, based on [LAME](https://lame.sourceforge.net).
- The name Script Sound Studio and its icon are reserved for the official version. A modified version must use another name.

Created by Mahamadou Issiaka MAIGA (MAIGUS), with the help of AI tools (Claude, Anthropic).
Contact: gwokmt2q@duck.com

---

# Français

**Donnez une voix à votre écriture.** Importez votre police et votre lexique, enregistrez votre voix, et repartez avec chaque son relié à sa lettre ou à son mot.

Pour les personnes qui créent ou enseignent une écriture, encodée dans Unicode ou non. Fonctionne sur ordinateur et téléphone, hors ligne, sans rien installer.

## Ce qu'il vous faut

1. **Votre police** : `.ttf`, `.otf`, `.woff` ou `.woff2`.
2. **Votre lexique** : un tableau Excel `.xlsx` ou `.csv`, une lettre, une syllabe ou un mot par ligne. Pas encore de tableau ? L'outil vous donne un modèle vide.

## Comment ça marche

1. **Page d'accueil** : importez les deux fichiers, dites à quoi sert chaque colonne (écriture, latin, sens, thème), et dans quel sens votre écriture se lit : de gauche à droite, de droite à gauche ou de haut en bas. Si votre tableau l'affiche déjà dans le bon sens, rien n'est retourné : vous voyez votre tableau et l'outil côte à côte.
2. **Page d'enregistrement** : enregistrez chaque son. Un voyant vous dit quand l'endroit est assez calme ; il se règle sur votre voix et votre micro dès le premier son. Vous réentendez aussitôt votre voix : les silences sont coupés, le souffle est réduit et tous les sons ont le même volume. Les signes qui ne se prononcent pas seuls peuvent être mis de côté.
3. **Page d'écoute** : tous vos sons, par thème, un par un ou à la suite. Les sons douteux sont signalés (voix trop forte, deux sons entendus, petit bruit, son coupé). **Refaire** ouvre l'enregistrement sur le bon mot, et **Revenir à l'original** annule le nettoyage. Votre enregistrement d'origine est toujours gardé.
4. **Récupérez votre travail** :
   - **Page sonore** : un seul fichier HTML. On touche une lettre ou un mot, on entend la voix. Elle marche hors ligne et se met sur n'importe quel site.
   - **Sons et sauvegarde (.zip)** : tous les sons en MP3, vos enregistrements d'origine, la liste `sounds.csv` qui relie chaque son à sa lettre ou à son mot, et la sauvegarde pour continuer plus tard ou sur un autre appareil.

## Confidentialité

Votre police, votre lexique et votre voix restent sur votre appareil. Pas de compte, pas de serveur, pas de traceur, pas de publicité.

La page sonore et le .zip contiennent votre police. Vérifiez que sa licence vous permet de la partager.

## Hors ligne

C'est une PWA : ouvrez une fois la version en ligne, puis appuyez sur **Installer** sur la page d'accueil (sur iPhone et iPad : Partager, puis Sur l'écran d'accueil). Elle marche ensuite sans connexion, et se met à jour quand vous êtes en ligne.

Vous pouvez aussi télécharger ce dépôt, le dézipper et ouvrir `index.html` dans une version récente de Chrome, Edge, Firefox ou Safari. Sur téléphone, utilisez la version en ligne : les navigateurs n'autorisent le micro que sur une page sécurisée (https).

## Nouvelle version

Changer le même numéro dans `version.txt`, `manifest.json`, `sw.js` et `index.html`.

## Licences

- Code : GNU GPL v3 ou ultérieure (voir `LICENSE`).
- Icône et textes : CC BY-SA 4.0.
- Encodage MP3 : [lamejs](https://github.com/zhuker/lamejs) 1.2.7 ([@breezystack/lamejs](https://www.npmjs.com/package/@breezystack/lamejs)), LGPL-3.0, d'après [LAME](https://lame.sourceforge.net).
- Le nom Script Sound Studio et son icône sont réservés à la version officielle. Une version modifiée doit porter un autre nom.

Créé par Mahamadou Issiaka MAIGA (MAIGUS), avec l'aide d'outils d'IA (Claude, Anthropic).
Contact : gwokmt2q@duck.com
