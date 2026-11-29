import assert from 'node:assert/strict';
import test from 'node:test';
import {sandboxRecording} from '../ui/grove/sandbox-recording.js';

test('ghi Canvas lấy clip WebM, ngăn mở ghi mới khi đang hoàn tất và giải phóng track',async()=>{
  const before=globalThis.MediaRecorder;
  let starts=0,ends=0,complete;
  globalThis.MediaRecorder=class{
    static isTypeSupported(){return true;}
    start(){starts++;this.state='recording';}
    stop(){
      this.state='inactive';
      complete=()=>{
        this.ondataavailable({data:new Blob(['fixture'],{type:'video/webm'})});
        this.onstop();
      };
    }
  };
  const button={hidden:true,setAttribute(){}},link={hidden:true},messages=[];
  const video=sandboxRecording({captureStream:()=>({getTracks:()=>[{stop(){ends++;}}]})},button,link,msg=>messages.push(msg));
  try{
    video.toggle();
    assert.equal(button.hidden,false);
    assert.equal(video.active,true);
    video.toggle();
    assert.equal(button.disabled,true);
    video.toggle();
    assert.equal(starts,1);
    complete();
    assert.equal(ends,1);
    assert.equal(button.disabled,false);
    assert.equal(link.hidden,false);
    assert.equal(link.download,'Thien-Menh-bai-thu-doi-chieu.webm');
    assert.equal((await fetch(link.href)).headers.get('content-type'),'video/webm');
    assert.deepEqual(messages,[]);
  }finally{
    video.destroy();
    if(before===undefined)delete globalThis.MediaRecorder;
    else globalThis.MediaRecorder=before;
  }
});
