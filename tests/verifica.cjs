const fs=require('fs'),assert=require('assert'),el={},localStorage={setItem(k,v){this.data=v},getItem(){return this.data}},document={getElementById(k){return el[k]??={value:"",style:{},scrollIntoView(){},blur(){},querySelector(){return {insertAdjacentHTML(){}}}}},querySelector(){return {}},createElement(){return {getContext(){}}}},confirm=()=>true
let code=fs.readFileSync('index.html','utf8').split('<script>').pop().split('</script>')[0]
eval(code+`
pick(23);pick(23);pick(46);verify(1);award(0);assert.equal(wins.length,1);pick(1);assert.equal(last,46);advance();pick(52);assert.match(assess(1,0).reason,/Esclusa/);[9,28,31].forEach(pick);verify(1);award(1);advance();pick(54);assert.match(assess(1,1).reason,/Esclusa/);pick(63);verify(1);award(0);advance();pick(68);verify(1);award(1);advance();[71,16,32,49,57,88].forEach(pick);verify(1);award(3);advance();assert.equal(phase,7);assert.equal(wins.length,5);undo();undo();undo();assert.equal(draw.length,14);assert.equal(wins.length,4)
`)
eval(code+';assert.equal(draw.length,14);assert.equal(wins.length,4);resetGame();let a=cards[0].rows[0],j=cards.findIndex((c,j)=>j&&c.rows.some(r=>r.includes(a[0])&&!r.includes(a[1]))),i=cards[j].rows.findIndex(r=>r.includes(a[0]));pick(a[1]);pick(cards[j].rows[i].find(n=>!a.includes(n)));pick(a[0]);verify(1);award(0);verify(j+1);award(i);assert.equal(wins.length,2)')
eval(code+`
resetGame();$('quick').open=true;function fill(a){a.forEach((v,i)=>$('v'+i).value=String(v));quickCheck()}
pick(23);pick(46);fill([23,46]);assert.match($('out').innerHTML,/2.2 usciti · Ambo/);fill([23,46,52,63,71]);quickCheck(0);assert.equal(wins[0].id,1);advance();pick(52);assert.match($('out').innerHTML,/Esclusa/);resetGame()
pick(1);pick(2);fill([1,2,3,4,5]);quickCheck(0);advance();pick(3);fill([3,5,4,2,1]);assert.match($('out').innerHTML,/Esclusa/);resetGame()
mode(true);fill(cards[0].rows.flat());phase=6;draw=cards[0].rows.flat();last=88;quickCheck();assert.match($('out').innerHTML,/Conferma Tombola/);fill([1,1]);assert.match($('out').textContent,/diversi/);
`)
