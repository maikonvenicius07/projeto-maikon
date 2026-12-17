/* Projeto Maikon — instalação e atualizações, independentes do treino. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const install=$('pwaInstall'),check=$('pwaCheck'),apply=$('pwaApply'),status=$('pwaStatus'),help=$('pwaHelp'),instructions=$('pwaInstructions'),notice=$('pwaUpdateText');
if(!install||!check||!apply||!status||!help||!instructions||!notice)return;
let promptEvent=null,reg=null,checking=false,requestedReload=false,installedEvent=false,failed=false,hadController=false,lastCheck=0;
const swAvailable='serviceWorker' in navigator && window.isSecureContext && /^https?:$/.test(location.protocol);
const standalone=()=>installedEvent||window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
function refresh(){
  const controlled=swAvailable&&!!navigator.serviceWorker.controller;
  install.hidden=standalone();
  check.hidden=!swAvailable;
  check.disabled=!reg||checking||navigator.onLine===false;
  apply.hidden=!(reg&&reg.waiting);
  const installed=standalone()?'Aplicativo instalado. ':'Acesse como aplicativo. ';
  status.textContent=installed+(!swAvailable?'Abra o site publicado em HTTPS para instalar.':controlled?(navigator.onLine===false?'Sem conexão. Treinos locais disponíveis; vídeos indisponíveis.':'Acesso offline preparado. Vídeos precisam de internet.'):failed?'Não foi possível preparar o acesso offline. Confira a publicação de todos os arquivos.':navigator.onLine===false?'Conecte-se para preparar o acesso offline.':'Preparando acesso offline…');
}
function showHelp(){
  const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const android=/Android/i.test(navigator.userAgent);
  instructions.textContent=!swAvailable?'Abra https://maikonvenicius07.github.io/projeto-maikon/ no navegador, não o arquivo HTML baixado.':ios?'No Safari, toque em Compartilhar → Adicionar à Tela de Início → Adicionar.':android?'No Chrome, toque nos três pontos → Instalar aplicativo ou Adicionar à tela inicial. Use o navegador, não o visualizador de arquivos.':'No Chrome ou Edge, procure o ícone de instalação na barra de endereço ou o menu de aplicativos. Se não houver essa opção, continue usando o navegador.';
  help.hidden=false;
}
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();promptEvent=event;refresh();});
window.addEventListener('appinstalled',()=>{installedEvent=true;promptEvent=null;help.hidden=true;refresh();});
install.addEventListener('click',async()=>{
  if(!promptEvent){showHelp();return;}
  const event=promptEvent;promptEvent=null;
  try{await event.prompt();const choice=await event.userChoice;if(choice.outcome!=='accepted')showHelp();}catch(e){showHelp();}refresh();
});
function inform(message){notice.textContent=message;notice.hidden=false;}
function watch(worker){if(!worker)return;worker.addEventListener('statechange',()=>{
  if(worker.state==='installed'&&navigator.serviceWorker.controller){inform('Nova versão pronta. Aplique quando terminar o treino.');refresh();}
  if(worker.state==='redundant'&&!navigator.serviceWorker.controller){failed=true;refresh();}
});}
async function checkUpdate(manual){
  if(!reg||checking||navigator.onLine===false)return;
  if(!manual&&Date.now()-lastCheck<60000)return;
  lastCheck=Date.now();checking=true;refresh();
  try{await reg.update();if(reg.waiting)inform('Nova versão pronta. Aplique quando terminar o treino.');else if(manual)inform(reg.installing?'Preparando arquivos da versão…':'Nenhuma atualização pronta no momento.');}
  catch(e){if(manual)inform('Não foi possível consultar a atualização. Seus registros continuam neste aparelho.');}
  finally{checking=false;refresh();}
}
check.addEventListener('click',()=>checkUpdate(true));
apply.addEventListener('click',()=>{
  if(!reg||!reg.waiting)return;
  if(!window.confirm('Aplicar a atualização agora? Finalize ou salve o treino antes de recarregar a página.'))return;
  requestedReload=true;apply.disabled=true;reg.waiting.postMessage({type:'MAIKON_ACTIVATE_UPDATE'});
});
window.addEventListener('online',()=>{refresh();checkUpdate(false);});window.addEventListener('offline',refresh);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){refresh();checkUpdate(false);}});
if(swAvailable){
  hadController=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
    if(requestedReload){location.reload();return;}
    if(hadController)inform('Versão atualizada. Reabra o aplicativo após terminar o treino.');
    hadController=true;refresh();
  });
  navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(r=>{
    reg=r;r.addEventListener('updatefound',()=>watch(r.installing));watch(r.installing);
    if(r.waiting)inform('Nova versão pronta. Aplique quando terminar o treino.');
    refresh();checkUpdate(false);
  }).catch(()=>{failed=true;refresh();});
}
refresh();
})();
