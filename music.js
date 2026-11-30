// Use the same browser media playback path as narration, including in Igloo's WebView.
(()=>{
  const track=document.querySelector('#musicTrack');
  const buttons=[document.querySelector('#music'),document.querySelector('#uhd-music')].filter(Boolean);
  const narrator=document.querySelector('#narration');
  const status=document.querySelector('#status');
  let wanted=true;
  const french=()=>window.atlasLanguage?.()==='fr';
  function label(){
    if(!wanted)return french()?'Activer la musique de l’univers':'Play universe music';
    if(!track.paused)return french()?'Couper la musique de l’univers':'Turn universe music off';
    return french()?'Démarrer la musique de l’univers':'Start universe music';
  }
  function sync(){
    const playing=!track.paused;
    for(const button of buttons){button.classList.toggle('active',playing);button.setAttribute('aria-pressed',String(playing));button.setAttribute('aria-label',label());button.title=label();button.textContent=playing?'♫':'♪'}
  }
  function setVolume(){track.volume=narrator&&!narrator.paused?.16:.52}
  function showBlocked(){
    status.textContent=french()?'La musique attend une interaction. Touchez ♪ pour la lancer.':'Music is waiting for an interaction. Select ♪ to start it.';
    sync();
  }
  function start(){
    if(!wanted||!track.paused)return;
    setVolume();
    try{
      const result=track.play();
      if(result?.catch)result.catch(showBlocked);
    }catch(_error){showBlocked()}
  }
  function toggle(){
    if(!track.paused){wanted=false;track.pause();sync();return}
    wanted=true;start();sync();
  }
  function startOnInteraction(event){
    if(wanted&&track.paused&&!buttons.some(button=>button.contains(event.target)))start();
  }
  buttons.forEach(button=>button.addEventListener('click',toggle));
  document.addEventListener('pointerdown',startOnInteraction,{capture:true});
  document.addEventListener('keydown',startOnInteraction,{capture:true});
  for(const event of ['play','playing','pause','error'])track.addEventListener(event,sync);
  track.addEventListener('error',()=>{status.textContent=french()?'Le fichier musical est introuvable.':'The music file could not be loaded.'});
  if(narrator)for(const event of ['play','pause','ended'])narrator.addEventListener(event,setVolume);
  window.syncMusicControls=sync;
  setVolume();sync();start();
})();
