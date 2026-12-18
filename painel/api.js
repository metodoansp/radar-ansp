// Acesso à painel-api (Supabase). Só o token de sessão fica no navegador; nenhum dado de lead vai na URL.
(function(){
  var URL_API='https://aaqkaxvqqlbyfodwlyht.supabase.co/functions/v1/painel-api';
  var K='painel_token';
  function token(){try{return localStorage.getItem(K)||''}catch(e){return ''}}
  function setToken(t){try{t?localStorage.setItem(K,t):localStorage.removeItem(K)}catch(e){}}
  async function call(body){
    var r=await fetch(URL_API,{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+token()},body:JSON.stringify(body)});
    var j=null;try{j=await r.json()}catch(e){}
    if(r.status===401&&body.acao!=='entrar'){setToken('');try{(window.top||window).postMessage({painel:'sair'},location.origin)}catch(e){}}
    if(!r.ok||!j||j.erro)throw new Error((j&&j.erro)||('erro '+r.status));
    return j;
  }
  window.PainelAPI={call:call,token:token,setToken:setToken};
})();
