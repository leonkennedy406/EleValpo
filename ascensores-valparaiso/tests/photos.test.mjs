import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';
import { LIFTS } from '../data.js';
import { PHOTO_FILES, COMMONS_HASHES, hasRealPhoto, photoFilePage, photoImage, photoAlternate, commonsFilePage, commonsImage, commonsThumb } from '../photos.js';
const base=dirname(fileURLToPath(import.meta.url));

test('Cada uno de los 30 ascensores tiene foto o imagen local de respaldo',()=>{
 const known=new Set(LIFTS.map(l=>l.id));
 assert.equal(Object.keys(PHOTO_FILES).length,30);
 for(const [id,files] of Object.entries(PHOTO_FILES)){
  assert.ok(known.has(id));assert.ok(files.length>=1);
  for(const file of files){
   if(typeof file==='string'){
    assert.ok(COMMONS_HASHES[file],`Falta hash de ${file}`);
    assert.ok(commonsImage(file,800).startsWith('https://commons.wikimedia.org/wiki/Special:FilePath/'));
    assert.ok(commonsThumb(file,800).startsWith('https://upload.wikimedia.org/wikipedia/commons/thumb/'));
   }else{
    assert.ok(file.src);
    if(file.src.startsWith('media/')) assert.ok(existsSync(join(base,'..',file.src)),`No existe ${file.src}`);
    else assert.ok(file.src.startsWith('https://'));
   }
  }
 }
});

test('Galerías originales contienen cuatro o más fotografías enumeradas',()=>{
 assert.ok(Object.values(PHOTO_FILES).filter(a=>a.length>=4).length>=15);
});

test('Bellavista, Merced y los cuatro ascensores actualizados tienen imagen propia sin enlaces al abrirla',()=>{
 for(const id of ['bellavista','merced','ramaditas','delicias','santo-domingo','arrayan']){
  assert.equal(hasRealPhoto(id),true,`${id}: debe tener foto`);
 }
 for(const id of ['ramaditas','delicias','santo-domingo','arrayan']){
  const file=PHOTO_FILES[id][0];
  assert.match(photoImage(file),/^media\/photos\//);
  assert.equal(photoFilePage(file),'',`${id} no debe abrir un enlace al seleccionar la imagen`);
  assert.ok(existsSync(join(base,'..',file.src)),`Falta archivo local ${file.src}`);
 }
});

test('Enlaces directos de miniaturas y fuentes de Wikimedia Commons',()=>{
 const file='Ascensor Reina Victoria, Valparaíso 20230902.jpg';
 assert.ok(commonsFilePage(file).includes('Reina_Victoria%2C_Valpara%C3%ADso'));
 assert.match(commonsImage(file,820),/Special:FilePath\/Ascensor_Reina_Victoria/);
 assert.match(photoAlternate(file,820),/\/800px-Ascensor_Reina_Victoria/);
 assert.equal(photoImage(file),commonsImage(file));
});
