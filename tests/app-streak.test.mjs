import test from 'node:test';
import assert from 'node:assert/strict';
import {appStreak,normalizeActivityDays,mergeActivityDays} from '../src/app/activity-streak.mjs';
import {recordCompletion,readSave,writeSave,games} from '../src/app/session.mjs';
import {backupData,parseBackup,mergeBackup} from '../src/app/settings-data.mjs';
import {readBooklets} from '../src/app/paper-booklets.mjs';
import {progressPage,hubExtraCopy} from '../src/app/hub-extras.mjs';
import {campaignLevels} from '../src/app/campaign-order.mjs';
import {flame} from '../src/app/daily-calendar.mjs';

const day=s=>new Date(s+'T12:00:00Z');
test('vitórias reais de origens diferentes contam uma vez por dia, incluindo repetição',()=>{
  const save=readSave({getItem:()=>null});
  recordCompletion(save,'28:1',false,day('2026-12-23'));
  recordCompletion(save,'28:medium:456',true,day('2026-12-23'));
  recordCompletion(save,'25:daily-v3:2026-12-22',false,day('2026-12-24'));
  recordCompletion(save,'28:1',true,day('2026-12-25'));
  assert.deepEqual(save.activityDays,['2026-12-23','2026-12-24','2026-12-25']);
  assert.equal(save.completed['28:1'],'unassisted');
  assert.deepEqual(appStreak(save.activityDays,day('2026-12-25')),{streak:3,todaySolved:true});
  assert.deepEqual(appStreak(save.activityDays,day('2026-12-26')),{streak:3,todaySolved:false});
  assert.deepEqual(appStreak(save.activityDays,day('2026-12-27')),{streak:0,todaySolved:false});
  assert.deepEqual(appStreak(save.activityDays,new Date('2026-12-26T02:59:59Z')),{streak:3,todaySolved:true});
  assert.deepEqual(appStreak(save.activityDays,new Date('2026-12-26T03:00:00Z')),{streak:3,todaySolved:false});
});
test('salvamento e backup preservam datas, sem inventar datas para vitórias antigas',()=>{
  let raw=JSON.stringify({version:1,completed:{'28:1':'unassisted','25:daily-v3:2026-12-22':'unassisted'}});
  const storage={getItem:()=>raw,setItem:(_,v)=>{raw=v}};
  let save=readSave(storage);
  assert.deepEqual(save.activityDays,[]);
  recordCompletion(save,'28:1',false,day('2026-12-23'));writeSave(storage,save);
  const other=readSave(storage);recordCompletion(other,'28:2',false,day('2026-12-24'));writeSave(storage,other);
  recordCompletion(save,'28:3',false,day('2026-12-25'));writeSave(storage,save);
  assert.deepEqual(readSave(storage).activityDays,['2026-12-23','2026-12-24','2026-12-25']);
  const books=readBooklets({getItem:()=>null});
  const b=backupData(save,books);assert.deepEqual(parseBackup(JSON.stringify(b)).activityDays,save.activityDays);
  const merged=mergeBackup({...save,activityDays:['2026-12-26']},books,parseBackup(JSON.stringify(b)));
  assert.deepEqual(merged.activityDays,['2026-12-23','2026-12-24','2026-12-25','2026-12-26']);
  delete b.activityDays;assert.deepEqual(parseBackup(JSON.stringify(b)).activityDays,[]);
  assert.throws(()=>parseBackup(JSON.stringify({...b,activityDays:['2026-02-31']})));
  assert.deepEqual(normalizeActivityDays(['2026-02-31','2026-12-23','2026-12-23']),['2026-12-23']);
  assert.deepEqual(mergeActivityDays(['2026-12-25'],['2026-12-23']),['2026-12-23','2026-12-25']);
});
test('total geral não muda com filtros individuais e chama usa IDs únicos',()=>{
  const opts={t:k=>hubExtraCopy(k,1)??k,action:(a,text)=>'<button>'+text+'</button>',games,levelsFor:campaignLevels,completed:{'28:1':'unassisted','28:2':'assisted','25:1':true},activityDays:['2026-12-23'],date:day('2026-12-23'),records:[],recordMode:'all',recordGame:'all'};
  for(const tier of ['all','easy','medium','hard','expert','extreme']){
    const markup=progressPage({...opts,tier});
    assert.match(markup,/3 \/ 1600/);
    assert.match(markup,/max="1600" value="3"/);
    assert.match(markup,/id="game-progress-details"[^>]* >/);
    assert.equal((markup.match(/max="1600"/g)||[]).length,1);
  }
  const ids=[...Array(5)].map(()=>flame().match(/id="([^"]+)"/)[1]);
  assert.equal(new Set(ids).size,ids.length);
});
