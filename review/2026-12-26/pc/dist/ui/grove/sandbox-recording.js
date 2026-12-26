export function sandboxRecording(canvas,button,link,notify){
  let recorder,clipUrl,stream;
  let failed=false,stopping=false;
  if(typeof MediaRecorder!=='function'||typeof canvas.captureStream!=='function'){
    return {toggle(){},get active(){return false;},destroy(){}};
  }
  button.hidden=false;
  function cleanup(){
    for(const track of stream?.getTracks()??[])track.stop();
    stream=null;
    button.textContent='Ghi clip';
    button.disabled=false;
    button.setAttribute('aria-pressed','false');
  }
  function toggle(){
    if(stopping)return;
    if(recorder?.state==='recording'){
      stopping=true;
      button.disabled=true;
      recorder.stop();
      return;
    }
    const format=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(type=>MediaRecorder.isTypeSupported(type));
    if(!format){notify('Trình duyệt này chưa hỗ trợ ghi WebM.');return;}
    const chunks=[];
    failed=false;
    try{
      stream=canvas.captureStream(30);
      recorder=new MediaRecorder(stream,{mimeType:format,videoBitsPerSecond:4200000});
      recorder.ondataavailable=event=>{if(event.data.size)chunks.push(event.data);};
      recorder.onerror=()=>{failed=true;stopping=false;cleanup();notify('Không thể hoàn tất ghi clip.');};
      recorder.onstop=()=>{
        stopping=false;
        cleanup();
        if(failed||!chunks.length)return;
        if(clipUrl)URL.revokeObjectURL(clipUrl);
        clipUrl=URL.createObjectURL(new Blob(chunks,{type:'video/webm'}));
        link.href=clipUrl;link.download='Thien-Menh-bai-thu-doi-chieu.webm';link.hidden=false;
      };
      recorder.start();
      link.hidden=true;
      button.textContent='Dừng ghi';
      button.setAttribute('aria-pressed','true');
    }catch{
      cleanup();
      notify('Không mở được bộ ghi hình trên trình duyệt này.');
    }
  }
  return {
    toggle,get active(){return recorder?.state==='recording';},
    destroy(){
      failed=true;
      if(recorder?.state==='recording')recorder.stop();
      cleanup();
      if(clipUrl)URL.revokeObjectURL(clipUrl);
    }
  };
}
