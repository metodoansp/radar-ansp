// Faz os painéis feitos no Claude rodarem no site: window.claude.use('mcp' | 'db') passa a falar com a painel-api.
(function(){
  var api=window.PainelAPI;
  var NS=(document.documentElement.getAttribute('data-painel')||'geral');
  function toolCall(server,tool,args){
    if(server==='Supabase'&&tool==='execute_sql')return api.call({acao:'sql',query:String(args&&args.query||'')});
    return api.call({acao:'tool',server:server,tool:tool,args:args||{}});
  }
  var mcp={
    callTool:function(s,t,a){return toolCall(s,t,a)},
    watchTool:function(s,t,a,cb,o){
      var iv=(o&&o.refetchInterval)||300000,stop=false;
      function run(){toolCall(s,t,a).then(function(r){if(!stop)cb({type:'data',result:{payload:r}})},function(e){if(!stop)cb({type:'error',error:e})})}
      run();var h=setInterval(run,iv);return function(){stop=true;clearInterval(h)};
    }
  };
  function snapDoc(id,data){return {id:id,exists:data!=null,data:function(){return data}}}
  var db={
    doc:function(path){
      var id=NS+'/'+path;
      return {
        get:function(){return api.call({acao:'doc_get',id:id}).then(function(j){return snapDoc(path,j.data)})},
        set:function(v){return api.call({acao:'doc_set',id:id,data:v})},
        onSnapshot:function(cb,err){
          var last=null,stop=false;
          function run(){api.call({acao:'doc_get',id:id}).then(function(j){var k=j.atualizado_em||'';if(!stop&&k!==last){last=k;cb(snapDoc(path,j.data))}},function(e){err&&err(e)})}
          run();var h=setInterval(run,60000);return function(){stop=true;clearInterval(h)};
        }
      };
    },
    collection:function(name){
      var p=NS+'/'+name+'/';
      return {onSnapshot:function(cb,err){
        var last='',stop=false;
        function run(){api.call({acao:'doc_list',prefixo:p}).then(function(j){var k=JSON.stringify(j.docs);if(!stop&&k!==last){last=k;cb({docs:j.docs.map(function(d){return {id:d.id,data:function(){return d.data}}})})}},function(e){err&&err(e)})}
        run();var h=setInterval(run,30000);return function(){stop=true;clearInterval(h)};
      }};
    }
  };
  window.claude={use:function(c){return Promise.resolve(c==='mcp'?mcp:c==='db'?db:null)}};
})();
