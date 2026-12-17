import test from 'node:test';import assert from 'node:assert/strict';import {cases,evaluate} from '../authority-assets/model.mjs';
for(const c of cases)test(c.id,()=>{const r=evaluate(c);assert.equal(r.eligible,c.id==='normal');assert.equal(r.reasons.length===0,c.id==='normal');});
test('identidade não substitui evidência legal',()=>assert.equal(evaluate({...cases[0],legal:false}).eligible,false));
test('conflito exige resolução',()=>assert.equal(evaluate({...cases[0],conflict:true}).eligible,false));
test('dado externo não substitui autoridade',()=>assert.equal(evaluate({...cases[0],trust:false}).eligible,false));
test('indisponibilidade de proteção não é segurança',()=>assert.equal(evaluate({...cases[0],integrity:false}).eligible,false));
test('sem recomendação não há elegibilidade',()=>assert.equal(evaluate({...cases[0],recommend:false}).eligible,false));
