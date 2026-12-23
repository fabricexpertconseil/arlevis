/* Menus déroulants d'Arlevis, communs à toutes les pages.
   Nouvel outil ou nouvel article : ajouter une ligne ici, dans la bonne liste. */
{
const MENU={
'Le blog':[['Les derniers articles',[
 ['association-but-non-lucratif.html','But non lucratif : le test'],
 ['expert-comptable-commissaire-aux-comptes-association.html','Expert-comptable, commissaire aux comptes'],
 ['paie-janvier-2027.html','La paie de janvier 2027'],
 ['facture-electronique.html','La facture électronique'],
 ['lmnp-2027.html','Location meublée en 2027'],
 ['./#blog','Tous les articles']]]],
'Associations':[['Créer et diriger',[
 ['creer-association.html','Créer une association'],
 ['association-but-non-lucratif.html','But non lucratif : le test'],
 ['assemblee-generale-association.html','L’assemblée générale'],
 ['dissoudre-association.html','Dissoudre une association']]],
['Argent et comptes',[
 ['demander-subvention-association.html','Demander une subvention'],
 ['compte-rendu-subvention.html','Le compte rendu de subvention'],
 ['comptabilite-association.html','Tenir les comptes'],
 ['expert-comptable-commissaire-aux-comptes-association.html','Commissaire aux comptes']]],
['Impôts et dons',[
 ['tva-association.html','La TVA'],
 ['ventes-association.html','Buvette et ventes'],
 ['recu-fiscal-association.html','Les reçus fiscaux'],
 ['associations.html','Tout le guide']]]],
'Outils':[['Pour les associations',[
 ['simulateur-budget-previsionnel-association.html','Budget prévisionnel'],
 ['calcul-fonds-dedies-association.html','Fonds dédiés ou PCA'],
 ['cout-salarie-association.html','Coût d’un salarié'],
 ['association-but-non-lucratif.html#test','But non lucratif : le test'],
 ['franchise-impots-commerciaux-association.html','Seuil des ventes'],
 ['calcul-reduction-impot-don-association.html','Réduction d’impôt pour un don'],
 ['frais-kilometriques-benevole.html','Frais kilométriques'],
 ['dates-limites-association.html','Mes dates limites']]],
['À télécharger',[
 ['tableau-tresorier-association.html','Tableau de gestion Excel'],
 ['calendrier-association-2027.html','Calendrier 2027']]],
['Pour les entreprises',[
 ['./#outil-tva','TVA : HT ou TTC'],
 ['./#outil-is','Impôt sur les sociétés'],
 ['./#outil-retard','Facture payée en retard'],
 ['./#outil-numtva','Numéro de TVA'],
 ['./#outils','Tous les outils']]]]};
const nav=document.querySelector('nav[aria-label="Menu principal"]');
if(nav){
document.head.insertAdjacentHTML('beforeend',`<style>
body>header{position:relative;z-index:30}.mn{display:flex;align-items:center;position:relative}
.mn>button{width:28px;height:44px;margin-left:1px;padding:0;border:0;background:none;color:inherit;cursor:pointer;display:grid;place-items:center}
.mn>button::before{content:"";width:7px;height:7px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:translateY(-2px) rotate(45deg);transition:transform .25s}.mn.ouv>button::before{transform:translateY(2px) rotate(225deg)}
.pan{position:absolute;top:calc(100% + 12px);right:0;display:flex;gap:8px 34px;padding:22px 26px 24px;background:#0b0b0c;color:#f6f4ef;border:1px solid #cfb07a66;visibility:hidden;opacity:0;transform:translateY(-6px);transition:opacity .2s,transform .2s,visibility .2s}.mn.ouv .pan{visibility:visible;opacity:1;transform:none}
.pan p{font-size:14px;color:#cfb07a;margin:0 0 4px;white-space:nowrap}.pan a{min-height:40px!important;white-space:nowrap;font-size:16px}
@media(max-width:1250px){.mn{position:static}.mn>button{width:20px}.pan{right:max(5vw,16px);top:calc(100% - 22px)}}
@media(max-width:900px){nav[aria-label="Menu principal"]{gap:0 10px}nav .tel{order:0!important}.mn{position:static;flex:none}.mn>button{width:32px}.pan{left:0;right:0;top:100%;flex-direction:column;padding:18px max(5vw,16px) 24px;max-height:70vh;overflow-y:auto;border-width:1px 0}.pan a{min-height:44px!important}}
</style>`);
const all=[],ferme=x=>all.forEach(m=>{if(m!==x){m.classList.remove('ouv');m.querySelector('button').setAttribute('aria-expanded','false')}});
[...nav.children].forEach((a,i)=>{const L=MENU[a.textContent.trim()];if(!L)return;
const m=document.createElement('div');m.className='mn';a.before(m);m.append(a);
m.insertAdjacentHTML('beforeend',`<button type="button" aria-expanded="false" aria-controls="pan${i}" aria-label="Voir la liste : ${a.textContent.trim()}"></button><div class="pan" id="pan${i}">${L.map(([t,l])=>`<div><p>${t}</p>${l.map(([u,n])=>`<a href="${u}">${n}</a>`).join('')}</div>`).join('')}</div>`);
const b=m.querySelector('button'),o=v=>{ferme(m);m.classList.toggle('ouv',v);b.setAttribute('aria-expanded',v)};
b.onclick=()=>o(!m.classList.contains('ouv'));
m.querySelector('.pan').addEventListener('click',e=>{if(e.target.closest('a'))ferme()});
m.addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('ouv')){o(false);b.focus()}});
all.push(m)});
document.addEventListener('click',e=>{if(!e.target.closest('.mn'))ferme()});
}
}
