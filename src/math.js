// Small recursive-descent parser: supports arithmetic, powers, common functions and x/y variables.
// Expressions are parsed into closures; JavaScript eval/Function are never used.
const funcs = {sin:Math.sin,cos:Math.cos,tan:Math.tan,asin:Math.asin,acos:Math.acos,atan:Math.atan,sqrt:Math.sqrt,abs:Math.abs,log:Math.log,ln:Math.log,exp:Math.exp, floor:Math.floor,ceil:Math.ceil, min:Math.min,max:Math.max,sinh:Math.sinh,cosh:Math.cosh};
export function compileExpression(input) {
  let s=String(input).replace(/π/g,'pi').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/\s+/g,'').toLowerCase(), i=0;
  if (!s) throw new Error('Enter an expression first.');
  const peek=()=>s[i]||'', eat=c=>{if(s[i]===c){i++;return true}return false};
  function expr(){let f=term();while(peek()==='+'||peek()==='-'){const op=s[i++],g=term(),old=f;f=op==='+'?v=>old(v)+g(v):v=>old(v)-g(v)}return f}
  function term(){let f=unary();while(true){let op=peek();if(op==='*'||op==='/'){i++;const g=unary(),old=f;f=op==='*'?v=>old(v)*g(v):v=>old(v)/g(v)}else if(startsAtom()){const g=unary(),old=f;f=v=>old(v)*g(v)}else break}return f}
  function unary(){if(eat('+'))return unary();if(eat('-')){const f=unary();return v=>-f(v)}return power()}
  function power(){const f=atom();if(eat('^')){const g=unary();return v=>Math.pow(f(v),g(v))}return f}
  function atom(){if(eat('(')){const f=expr();if(!eat(')'))throw new Error('Missing closing parenthesis.');return f}
    if(/[0-9.]/.test(peek())){const start=i;while(/[0-9.]/.test(peek()))i++;if(peek()==='e'){i++;if(peek()==='-'||peek()==='+')i++;while(/[0-9]/.test(peek()))i++}const n=Number(s.slice(start,i));if(!Number.isFinite(n))throw new Error('Invalid number.');return ()=>n}
    if(/[a-z]/.test(peek())){const start=i;while(/[a-z0-9]/.test(peek()))i++;const name=s.slice(start,i);if(name==='x'||name==='y'||name==='z')return v=>Number(v[name]??0);if(name==='pi')return ()=>Math.PI;if(name==='e')return ()=>Math.E;
      if(funcs[name]){let f;if(eat('(')){f=expr();if(!eat(')'))throw new Error('Missing closing parenthesis after '+name+'.')}else f=unary();return v=>funcs[name](f(v))}throw new Error('Unknown symbol “'+name+'”. Try x, y, pi or a supported function.');}
    throw new Error('Unexpected character “'+peek()+'”.');}
  function startsAtom(){return peek()==='('||/[a-z0-9.]/.test(peek())}
  const fn=expr();if(i<s.length)throw new Error('Unexpected text near “'+s.slice(i)+'”.');return fn;
}
export function derivative(fn,x){const h=1e-5*Math.max(1,Math.abs(x));return (fn({x:x+h})-fn({x:x-h}))/(2*h)}
export function integral(fn,a,b,n=400){const h=(b-a)/n;let total=(fn({x:a})+fn({x:b}))/2;for(let i=1;i<n;i++)total+=fn({x:a+i*h});return total*h}
export function formatNumber(n){return Number.isFinite(n)?Number(n.toPrecision(5)).toString():'undefined'}
