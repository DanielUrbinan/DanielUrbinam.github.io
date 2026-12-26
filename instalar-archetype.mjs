import fs from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const root=fileURLToPath(new URL('.',import.meta.url));
const html=join(root,'index.html'), js=join(root,'src','portfolio.mjs');
if(!fs.existsSync(html)||!fs.existsSync(js))throw Error('Coloca el instalador junto al index.html de tu portafolio con src/portfolio.mjs.');
for(const file of ['index.html','demo.png','results.svg','Archetype_CLIP.zip','Daniel_Urbina_Archetype.pdf'])fs.accessSync(join(root,'public','archetype',file));
let page=fs.readFileSync(html,'utf8'), code=fs.readFileSync(js,'utf8');
if(code.includes('// PROJECT 03 - ARCHETYPE')&&page.includes('Archetype · Fantasy Character Classifier')){console.log('Archetype ya esta instalado.');process.exit(0)}
function change(s,re,replacement){
 if(!re.test(s))throw Error('Version distinta del portafolio. Sin cambios. Revisa '+re);
 return s.replace(re,()=>replacement);
}
page=change(page,/I compared three versions of an image classifier[^"]+/, 'I built a Streamlit app that ranks three fantasy character types with CLIP and evaluated two prompt sets on 32 external images.');
page=change(page,/Video Game Character Classification/,'Archetype · Fantasy Character Classifier');
page=change(page,/Machine Learning · Image Classification/,'Computer Vision · Python · CLIP · Streamlit');
page=page.replace('machine learning.I','machine learning. I');
code=change(code,/\/\/ PROJECT 03 - LEARNING AGENT[\s\S]*?(?=\/\/ PROJECT 04 - PERSONAL PORTFOLIO)/,`// PROJECT 03 - ARCHETYPE
  {
    name: "Archetype",
    subtitle: "Fantasy Character Classification · Computer Vision",
    year: "2026",
    role: "Data Analyst & Python Developer",
    technologies: ["Python", "PyTorch", "CLIP", "scikit-learn", "pandas", "Streamlit"],
    type: "Personal project · Machine learning",
    background: "radial-gradient(ellipse at 50% 40%, #214339, #0b1b2d)",
    palette: ["#0b1b2d", "#214339", "#bde2c9", "#efbe77"],
    images: ["demo.png", "results.svg"].map(file => import.meta.env.BASE_URL + "archetype/" + file),
    live: import.meta.env.BASE_URL + "archetype/index.html",
    github: import.meta.env.BASE_URL + "archetype/Archetype_CLIP.zip",
    caseStudy: true,
    stories: [
      {title: "What can a portrait tell us?", description: "I built a Streamlit app that ranks fantasy characters as civilians, combatants or creatures. Users upload an image and see how closely it matches each description."},
      {title: "When labels depend on the story", description: "My original model tried to identify heroes, NPCs and enemies. A portrait rarely reveals allegiance. I redesigned the labels around visible features such as armor, weapons and anatomy."},
      {title: "From visual features to language", description: "I compared classifiers on MobileNetV2 embeddings using repeated stratified cross-validation. I then tested two sets of text descriptions with frozen CLIP. On 32 external images, V1 classified 21 correctly (65.63% accuracy, 0.6611 macro F1), compared with 20 for V2."},
      {title: "The errors guided my analysis", description: "CLIP V1 correctly identified 7 of 13 combatants. It confused four with civilians and two with creatures. I kept V1 for the demo, but one image separated the versions. A fresh evaluation would help test whether the difference holds."}
    ]
  },

  `);
code=change(code,/const githubButton = dialog.querySelector\("#du-github"\);/,`const githubButton = dialog.querySelector("#du-github");
  const originalLiveContent = liveButton.innerHTML;
  const originalGithubContent = githubButton.innerHTML;`);
code=change(code,/updateProjectLink\(githubButton,\s*project\.github\);/,`updateProjectLink(githubButton, project.github);
    liveButton.innerHTML = project.caseStudy ? "Read case study ↗" : originalLiveContent;
    githubButton.innerHTML = project.caseStudy ? "Download app code ↓" : originalGithubContent;
    if (project.caseStudy) githubButton.download = "Archetype_CLIP.zip";
    else githubButton.removeAttribute("download");`);
const check=spawnSync(process.execPath,['--input-type=module','--check'],{input:code,encoding:'utf8'});
if(check.status!==0)throw Error(check.stderr||'Error al verificar JavaScript');
const back=join(root,'respaldo-archetype-'+Date.now());
fs.mkdirSync(back);
fs.copyFileSync(html,join(back,'index.html'));
fs.copyFileSync(js,join(back,'portfolio.mjs'));
try {
 fs.writeFileSync(html,page);
 fs.writeFileSync(js,code);
} catch(err){
 fs.copyFileSync(join(back,'index.html'),html);
 fs.copyFileSync(join(back,'portfolio.mjs'),js);
 throw err;
}
console.log('Archetype instalado. Respaldo en',back);
