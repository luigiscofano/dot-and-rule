// O aviso fica fora do tabuleiro para não alterar o foco ou o progresso da partida.
export function installation(onChange){
  const platform=window.navigator;
  const standalone=()=>window.matchMedia('(display-mode: standalone)').matches||platform.standalone===true;
  const state={supported:'serviceWorker' in platform, installed:standalone(), ready:false, update:false, prompt:null, manual:false};
  let worker, requestedUpdate=false;
  const emit=()=>onChange(state);
  window.addEventListener('beforeinstallprompt',event=>{
    event.preventDefault();
    state.prompt=event;emit();
  });
  window.addEventListener('appinstalled',()=>{
    state.installed=true;state.prompt=null;state.manual=false;emit();
  });
  if(state.supported){
    const check=()=>{
      state.ready=!!platform.serviceWorker.controller;
      state.update=Boolean(worker?.waiting&&state.ready);
      emit();
    };
    platform.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(registration=>{
      worker=registration;
      worker.addEventListener('updatefound',()=>{
        worker.installing?.addEventListener('statechange',check);
      });
      check();
    }).catch(()=>{state.supported=false;emit();});
    let lastCheck=-Infinity;
    function refresh(){
      if(!worker || !platform.onLine || document.visibilityState!=='visible') return;
      const now=Date.now();
      if(now-lastCheck<30_000) return;
      lastCheck=now;
      // Ao voltar ao app, peça a atualização sem interromper a partida atual.
      worker.update().then(check).catch(()=>{});
    }
    document.addEventListener('visibilitychange',refresh);
    window.addEventListener('online',refresh);
    platform.serviceWorker.addEventListener('controllerchange',()=>{
      if(requestedUpdate) window.location.reload();
      else check();
    });
  }
  return {
    state,
    async install(){
      if(!state.prompt){state.manual=!state.manual;emit();return;}
      const prompt=state.prompt;
      state.prompt=null;
      try { await prompt.prompt(); await prompt.userChoice; }
      catch { state.manual=true; }
      emit();
    },
    update(){
      if(!worker?.waiting) return;
      requestedUpdate=true;
      worker.waiting.postMessage({type:'apply-update'});
    },
  };
}
