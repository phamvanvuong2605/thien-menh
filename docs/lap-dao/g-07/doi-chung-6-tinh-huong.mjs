#!/usr/bin/env node
// Kịch bản đối chứng 6 tình huống một ngày thực tế trên nền 600efca (chỉ đọc, dữ liệu giả).
// Chạy lại: TZ=Asia/Ho_Chi_Minh node docs/lap-dao/g-07/doi-chung-6-tinh-huong.mjs
import {readFileSync} from 'node:fs';
import {apply,fresh} from '../../../game/engine.js';
import {avatars} from '../../../game/content.js';
import {planDay,nextStep,reliefs,shelves,preview,readDrafts,itemOf,paceOf,dayEnd} from '../../../game/dong-ngay.js';
import {clockLabel,spanLabel} from '../../../game/doc-viec.js';
import {shiftDay,today} from '../../../game/tasks.js';
import {dayBook,hudDay,nowMarkup,draftMarkup} from '../../../ui/dong-ngay.js';

const spec=JSON.parse(readFileSync(new URL('./6-tinh-huong-khoa.json',import.meta.url),'utf8'));
const dt=iso=>new Date(iso);

function mkState(now){
  let seq=0;
  const nextId=()=>'sim-'+(++seq);
  let s=apply(fresh(),{type:'create',name:'Thử Nghiệm',avatar:avatars[0]},now,nextId).state;
  const run=(action,at=now)=>{
    const res=apply(s,action,at,nextId);
    s=res.state;
    return res;
  };
  return {get:()=>s,run,nextId};
}

function addLines(sim,lines,at){
  const text=Array.isArray(lines)?lines.join('\n'):lines;
  const drafts=readDrafts(text,at);
  const pre=preview(sim.get(),drafts,at);
  const res=sim.run({type:'dayAdd',text},at);
  return {drafts,pre,res};
}

function summarizePlan(s,p){
  const title=id=>s.tasks.find(t=>t.id===id)?.title??id;
  return {
    day:p.day,
    now:clockLabel(p.now),
    start:clockLabel(p.start),
    end:clockLabel(p.end),
    room_min:p.room,
    need_min:p.need,
    free_min:p.free,
    rest:p.rest?p.rest.map(clockLabel):null,
    blocks:p.blocks.map(b=>({
      title:title(b.id),kind:b.kind,start:clockLabel(b.start),end:clockLabel(b.end),
      work:b.work??(b.end-b.start),part:b.part??null,clash:Boolean(b.clash),late:Boolean(b.late),guess:Boolean(b.guess)
    })),
    past:p.past.map(b=>({title:title(b.id),start:clockLabel(b.start),end:clockLabel(b.end)})),
    out:p.out.map(title),
    impossible:p.impossible.map(x=>({title:title(x.id),need:x.need,have:x.have,limit:clockLabel(x.limit)})),
    gaps:p.gaps.map(([a,b])=>({from:clockLabel(a),to:clockLabel(b),min:b-a}))
  };
}

const report={
  baseline_sha:spec.meta.baseline_sha,
  tz:process.env.TZ||'default',
  results:{}
};

// ---------------- TH-1: Tối chuẩn bị ngày mai ----------------
{
  const sc=spec.scenarios[0], t=dt(sc.clock), sim=mkState(t);
  addLines(sim,sc.existing_today,dt('2026-12-28T08:30:00+07:00'));
  const added=addLines(sim,sc.user_inputs,t);
  const s=sim.get();
  const planToday=planDay(s,t);
  const tomorrow=shiftDay(today(t),1);
  const planTomorrow=planDay(s,t,tomorrow);
  const html=dayBook(s,t);
  const title=id=>s.tasks.find(x=>x.id===id)?.title??id;
  report.results['TH-1']={
    name:sc.name,
    preview_on_input:{
      clash:added.pre.clash.map(id=>added.pre.state.tasks.find(x=>x.id===id)?.title),
      unfit_today:added.pre.unfit,
      pushed_today:added.pre.pushed,
      draft_html_has_clash_msg:draftMarkup(s,sc.user_inputs.join('\n'),t).includes('trùng giờ')
    },
    tomorrow_plan_computed_by_engine:summarizePlan(s,planTomorrow),
    ui_dayBook_at_21h:{
      has_tomorrow_timeline_section:html.includes('Ngày mai ·'),
      has_ahead_shelf_only:html.includes('data-shelf="Sắp tới"'),
      ahead_shelf_default_open:html.includes('data-shelf="Sắp tới" open'),
      shows_tomorrow_overload_or_clash_in_dayBook:html.includes('trùng giờ')||html.includes('Chưa có chỗ'),
      shows_today_past_meeting:planToday.past.map(b=>title(b.id))
    }
  };
}

// ---------------- TH-2: Sáng bắt đầu việc chính ----------------
{
  const sc=spec.scenarios[1], y=dt(sc.yesterday_clock), t=dt(sc.clock);
  // 2a: Keystone KHÔNG ghi chữ "gấp"
  const simA=mkState(y);
  addLines(simA,sc.yesterday_unclosed,y);
  addLines(simA,sc.today_tasks,t);
  const sA=simA.get(), pA=planDay(sA,t), nA=nextStep(sA,pA), shA=shelves(sA,t);
  const hudA=hudDay(sA,t), bookA=dayBook(sA,t);
  // 2b: Keystone CÓ ghi chữ "gấp"
  const simB=mkState(y);
  addLines(simB,sc.yesterday_unclosed,y);
  addLines(simB,[...sc.today_tasks.slice(0,2),sc.today_keystone_marked_urgent],t);
  const sB=simB.get(), pB=planDay(sB,t), nB=nextStep(sB,pB);
  const title=(s,id)=>s.tasks.find(x=>x.id===id)?.title??id;
  // Đo thao tác bắt đầu việc chính trong 2a: cần 1 bấm dayFirst (hoặc tìm trong timeline) + 1 bấm dayStart
  const keystoneA=sA.tasks.find(x=>x.title.includes('đặc tả lõi'));
  simA.run({type:'dayFirst',id:keystoneA.id},t);
  const afterFirst=nextStep(simA.get(),planDay(simA.get(),t));
  const startRes=simA.run({type:'dayStart',id:keystoneA.id,client:'tab-1'},t);
  report.results['TH-2']={
    name:sc.name,
    sub_2a_no_urgent_tag:{
      left_from_yesterday:shA.left.map(x=>({title:x.title,had_fixed_at:itemOf(sA,x.id)?.at!=null})),
      initial_nextStep:{kind:nA?.kind,title:title(sA,nA?.id),why:nA?.why},
      after_dayFirst_nextStep:{kind:afterFirst?.kind,title:title(simA.get(),afterFirst?.id),why:afterFirst?.why},
      timer_started_mode:simA.get().timer?.mode,
      timer_started_duration_min:simA.get().timer?.duration,
      start_message:startRes.message,
      book_has_left_open:bookA.includes('data-shelf="Còn từ hôm trước" open'),
      hud_mentions_left:hudA.list.includes('việc từ hôm trước')
    },
    sub_2b_with_urgent_tag:{
      initial_nextStep:{kind:nB?.kind,title:title(sB,nB?.id),why:nB?.why}
    }
  };
}

// ---------------- TH-3: 20 phút trống trước giờ họp ----------------
{
  const sc=spec.scenarios[2], t=dt(sc.clock);
  const out={};
  for(const sub of sc.subcases){
    const sim=mkState(t);
    addLines(sim,sub.tasks,t);
    const s=sim.get(), p=planDay(s,t), n=nextStep(s,p);
    const nowHtml=nowMarkup(s,p,t);
    const title=id=>s.tasks.find(x=>x.id===id)?.title??id;
    out[sub.sub_id]={
      desc:sub.desc,
      plan:summarizePlan(s,p),
      nextStep:{kind:n?.kind,title:title(n?.id),why:n?.why},
      nowHtml_has_start_button:nowHtml.includes('data-action="dayStart"'),
      nowHtml_snippet:nowHtml.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()
    };
  }
  report.results['TH-3']={name:sc.name,subcases:out};
}

// ---------------- TH-4: Họp chen ngang giữa phiên đang làm ----------------
{
  const sc=spec.scenarios[3];
  const t0=dt(sc.clock_start), t1=dt(sc.clock_interrupt), t2=dt(sc.clock_meeting_start), t3=dt(sc.clock_meeting_end);
  const sim=mkState(t0);
  addLines(sim,sc.initial_tasks,t0);
  const firstTask=sim.get().tasks[0];
  sim.run({type:'dayStart',id:firstTask.id,client:'tab-1'},t0);
  // Giả lập đồng hồ tick đều tới 09:30 (30 phút đã làm)
  for(let m=1;m<=30;m++){
    sim.run({type:'tick',id:sim.get().timer.id,client:'tab-1'},new Date(t0.getTime()+m*60000));
  }
  const draftsInt=readDrafts(sc.interrupt_input,t1);
  const preInt=preview(sim.get(),draftsInt,t1);
  const draftHtmlInt=draftMarkup(sim.get(),sc.interrupt_input,t1);
  sim.run({type:'dayAdd',text:sc.interrupt_input},t1);
  const pAtInterrupt=planDay(sim.get(),t1);
  const relAtInterrupt=reliefs(sim.get(),pAtInterrupt,t1);
  // Tới 10:05 họp đã bắt đầu nhưng người chơi chưa bấm dừng đồng hồ
  for(let m=31;m<=65;m++){
    sim.run({type:'tick',id:sim.get().timer.id,client:'tab-1'},new Date(t0.getTime()+m*60000));
  }
  const pAtMeetStart=planDay(sim.get(),t2);
  const nowAtMeetStart=nowMarkup(sim.get(),pAtMeetStart,t2);
  // Người chơi bấm Dừng để dở lúc 10:05, đi họp, quay lại 11:35
  const stopRes=sim.run({type:'dayStop',id:firstTask.id,client:'tab-1'},t2);
  const pAfterMeet=planDay(sim.get(),t3);
  const nAfterMeet=nextStep(sim.get(),pAfterMeet);
  const relAfterMeet=reliefs(sim.get(),pAfterMeet,t3);
  const title=(s,id)=>s.tasks.find(x=>x.id===id)?.title??id;
  report.results['TH-4']={
    name:sc.name,
    preview_on_interrupt:{
      unfit:preInt.unfit.map(id=>title(preInt.state,id)),
      pushed:preInt.pushed.map(id=>title(preInt.state,id)),
      clash:preInt.clash.map(id=>title(preInt.state,id)),
      draft_cost_text:draftHtmlInt.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()
    },
    at_0930_after_insert:{
      plan:summarizePlan(sim.get(),pAtInterrupt),
      reliefs:relAtInterrupt.map(o=>({type:o.type,id:o.id&&title(sim.get(),o.id),moves:o.moves?.map(m=>({title:title(sim.get(),m.id),to:m.to})),extra:o.extra,left:o.left}))
    },
    at_1005_meeting_started_while_running:{
      timer_still_running:sim.get().timer?.status==='running',
      nowHtml_mentions_meeting:nowAtMeetStart.includes('Đang tới giờ hẹn'),
      nowHtml_has_1click_pause_for_meeting:nowAtMeetStart.includes('họp')&&nowAtMeetStart.includes('focusPause'),
      nowHtml_snippet:nowAtMeetStart.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim(),
      stop_worked_minutes:stopRes.worked,
      stop_message:stopRes.message
    },
    at_1135_after_meeting:{
      plan:summarizePlan(sim.get(),pAfterMeet),
      nextStep:{kind:nAfterMeet?.kind,title:title(sim.get(),nAfterMeet?.id),why:nAfterMeet?.why},
      reliefs:relAfterMeet.map(o=>({type:o.type,id:o.id&&title(sim.get(),o.id),moves:o.moves?.map(m=>({title:title(sim.get(),m.id),to:m.to})),extra:o.extra,left:o.left}))
    }
  };
}

// ---------------- TH-5: 16 giờ việc quá tải ----------------
{
  const sc=spec.scenarios[4], t=dt(sc.clock);
  const out={};
  for(const sub of sc.subcases){
    const sim=mkState(t);
    addLines(sim,sub.tasks,t);
    const s=sim.get(), p=planDay(s,t), rel=reliefs(s,p,t);
    const title=id=>s.tasks.find(x=>x.id===id)?.title??id;
    const bookHtml=dayBook(s,t);
    // Nếu có đề xuất move, thử áp dụng xem ngày còn sạch không
    let afterMove=null;
    const moveOpt=rel.find(o=>o.type==='move');
    if(moveOpt){
      const res=sim.run({type:'dayMove',moves:moveOpt.moves,relief:true},t);
      const p2=planDay(sim.get(),t);
      afterMove={message:res.message,out:p2.out.map(title),impossible:p2.impossible.map(x=>title(x.id)),free_min:p2.free,moved_destinations:moveOpt.moves.map(m=>({title:title(m.id),to:m.to||'Để ngỏ'}))};
    }
    out[sub.sub_id]={
      desc:sub.desc,
      plan_before:summarizePlan(s,p),
      relief_options:rel.map(o=>({
        type:o.type,
        id:o.id&&title(o.id),
        moves_count:o.moves?.length,
        moves:o.moves?.map(m=>({title:title(m.id),to:m.to||'Để ngỏ'})),
        end:o.end&&clockLabel(o.end),
        extra:o.extra,
        left:o.left
      })),
      after_applying_move_relief:afterMove,
      book_has_late_hidden_in_details:bookHtml.includes('Tôi vẫn muốn làm thêm tối nay'),
      book_has_fallback_text_when_no_relief:bookHtml.includes('Chưa tìm được cách xếp giữ hạn này')
    };
  }
  report.results['TH-5']={name:sc.name,subcases:out};
}

// ---------------- TH-6: Tối kết sổ (21:00 và 22:05) ----------------
{
  const sc=spec.scenarios[5];
  const tMorning=dt('2026-12-29T08:30:00+07:00');
  const tPre=dt(sc.clock_pre_close), tPost=dt(sc.clock_post_close);
  const sim=mkState(tMorning);
  addLines(sim,[
    'Hôm nay viết báo cáo sáng 30p',
    'Hôm nay kiểm thử luồng nhập 45p',
    'Hôm nay gửi đề xuất cho đội 30p',
    sc.state_setup.past_unconfirmed_meeting,
    sc.state_setup.paused_partial_task,
    sc.state_setup.unstarted_flex_with_deadline,
    sc.state_setup.unstarted_flex_open,
    sc.state_setup.undone_daily_habit
  ],tMorning);
  // Hoàn thành 3 việc đầu kèm thời gian tập trung thật (chậm hơn ước tính 140% để kiểm tra paceOf)
  for(const [idx,mins] of [[0,45],[1,60],[2,45]]){
    const task=sim.get().tasks[idx];
    const startAt=new Date(tMorning.getTime()+idx*90*60000);
    sim.run({type:'dayStart',id:task.id,client:'tab-1'},startAt);
    for(let m=1;m<=mins;m++)sim.run({type:'tick',id:sim.get().timer.id,client:'tab-1'},new Date(startAt.getTime()+m*60000));
    sim.run({type:'dayDone',id:task.id,client:'tab-1'},new Date(startAt.getTime()+mins*60000));
  }
  // Làm dở 25p việc thứ 5 (paused_partial_task) rồi dừng để dở
  const partialTask=sim.get().tasks[4];
  const tPartStart=dt('2026-12-29T16:30:00+07:00');
  sim.run({type:'dayStart',id:partialTask.id,client:'tab-1'},tPartStart);
  for(let m=1;m<=25;m++)sim.run({type:'tick',id:sim.get().timer.id,client:'tab-1'},new Date(tPartStart.getTime()+m*60000));
  sim.run({type:'dayStop',id:partialTask.id,client:'tab-1'},new Date(tPartStart.getTime()+25*60000));

  const s=sim.get();
  const pPre=planDay(s,tPre), nPre=nextStep(s,pPre), relPre=reliefs(s,pPre,tPre), bookPre=dayBook(s,tPre);
  const pPost=planDay(s,tPost), nPost=nextStep(s,pPost), relPost=reliefs(s,pPost,tPost), bookPost=dayBook(s,tPost);
  const title=id=>s.tasks.find(x=>x.id===id)?.title??id;
  report.results['TH-6']={
    name:sc.name,
    pace_detected:paceOf(s),
    at_2100_pre_close:{
      plan:summarizePlan(s,pPre),
      nextStep:{kind:nPre?.kind,title:title(nPre?.id),why:nPre?.why},
      reliefs:relPre.map(o=>({type:o.type,moves:o.moves?.map(m=>({title:title(m.id),to:m.to})),extra:o.extra,closing:Boolean(o.closing)})),
      has_evening_shutdown_entry:bookPre.includes('Khép ngày được rồi')||bookPre.includes('Kết sổ')
    },
    at_2205_post_close:{
      plan:summarizePlan(s,pPost),
      nextStep:{kind:nPost?.kind,title:title(nPost?.id),why:nPost?.why},
      reliefs:relPost.map(o=>({type:o.type,moves:o.moves?.map(m=>({title:title(m.id),to:m.to})),left:o.left,closing:Boolean(o.closing)})),
      closing_card_text:nowMarkup(s,pPost,tPost).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim(),
      past_unconfirmed_still_separate:pPost.past.map(b=>title(b.id)),
      done_count:shelves(s,tPost).done.length,
      shows_planned_vs_actual_review:bookPost.includes('nhịp thật')||bookPost.includes('đã đo')
    }
  };
}

// ---------------- Đối chứng tách riêng bộ xếp lịch (tránh lỗi bộ đọc chữ "chính", "4h", "gấp") ----------------
report.controls_isolated_scheduler={};
{
  // TH-2c: Keystone đánh dấu "!" chuẩn cú pháp doc-viec.js
  const t=dt('2026-12-29T08:00:00+07:00'), sim=mkState(t);
  addLines(sim,['Mỗi ngày đọc tài liệu chuyên ngành 30p','Hôm nay đóng tiền mạng 15p','Hôm nay viết bản đặc tả lõi 2h !'],t);
  const s=sim.get(), p=planDay(s,t), n=nextStep(s,p);
  report.controls_isolated_scheduler['TH-2c_with_bang']={
    initial_nextStep:{kind:n?.kind,title:s.tasks.find(x=>x.id===n?.id)?.title,why:n?.why}
  };
}
{
  // TH-4c: Đang chạy việc linh hoạt 2 tiếng (không có chữ "chính") hạn 14h + việc 90p hạn 15h, bị họp 10h-11h30 chen ngang
  const t0=dt('2026-12-29T09:00:00+07:00'), t1=dt('2026-12-29T09:30:00+07:00'), t2=dt('2026-12-29T10:05:00+07:00'), t3=dt('2026-12-29T11:35:00+07:00');
  const sim=mkState(t0);
  addLines(sim,['Hôm nay hoàn thiện báo cáo quý 2 tiếng trước 14h !','Hôm nay duyệt thiết kế sprint 90p trước 15h','Hôm nay cập nhật tài liệu nội bộ 90p'],t0);
  const first=sim.get().tasks[0];
  sim.run({type:'dayStart',id:first.id,client:'tab-1'},t0);
  for(let m=1;m<=30;m++)sim.run({type:'tick',id:sim.get().timer.id,client:'tab-1'},new Date(t0.getTime()+m*60000));
  const pre=preview(sim.get(),readDrafts('Hôm nay họp sự cố khách hàng 10h-11h30',t1),t1);
  sim.run({type:'dayAdd',text:'Hôm nay họp sự cố khách hàng 10h-11h30'},t1);
  const p0930=planDay(sim.get(),t1);
  for(let m=31;m<=65;m++)sim.run({type:'tick',id:sim.get().timer.id,client:'tab-1'},new Date(t0.getTime()+m*60000));
  const stop=sim.run({type:'dayStop',id:first.id,client:'tab-1'},t2);
  const p1135=planDay(sim.get(),t3), n1135=nextStep(sim.get(),p1135), rel1135=reliefs(sim.get(),p1135,t3);
  const title=(s,id)=>s.tasks.find(x=>x.id===id)?.title??id;
  report.controls_isolated_scheduler['TH-4c_clean_flex_task']={
    preview_pushed:pre.pushed.map(id=>title(pre.state,id)),
    preview_unfit:pre.unfit.map(id=>title(pre.state,id)),
    at_0930_impossible:p0930.impossible.map(x=>({title:title(sim.get(),x.id),need:x.need,have:x.have,limit:clockLabel(x.limit)})),
    stop_worked_min:stop.worked,
    at_1135_plan:summarizePlan(sim.get(),p1135),
    at_1135_nextStep:{kind:n1135?.kind,title:title(sim.get(),n1135?.id),why:n1135?.why},
    at_1135_reliefs:rel1135.map(o=>({type:o.type,id:o.id&&title(sim.get(),o.id),extra:o.extra}))
  };
}
{
  // TH-5c: Quá tải cứng thật sự 16h (dùng "4 tiếng" tránh lỗi "4h" -> 16:00)
  const t=dt('2026-12-29T08:30:00+07:00'), sim=mkState(t);
  addLines(sim,[
    'Hôm nay họp toàn công ty 9h-11h',
    'Hôm nay họp đối tác 14h-16h',
    'Hôm nay nộp báo cáo kiểm toán 4 tiếng trước 18h !',
    'Hôm nay giao bản dựng cho khách 4 tiếng trước 21h !',
    'Mỗi ngày học chuyên sâu 2 tiếng',
    'Mỗi ngày viết tổng kết 2 tiếng'
  ],t);
  const s=sim.get(), p=planDay(s,t), rel=reliefs(s,p,t), html=dayBook(s,t);
  const title=id=>s.tasks.find(x=>x.id===id)?.title??id;
  report.controls_isolated_scheduler['TH-5c_true_16h_rigid_overload']={
    plan:summarizePlan(s,p),
    reliefs:rel.map(o=>({type:o.type,id:o.id&&title(o.id),moves:o.moves?.map(m=>({title:title(m.id),to:m.to})),end:o.end&&clockLabel(o.end),extra:o.extra,left:o.left})),
    book_has_fallback_no_relief:html.includes('Chưa tìm được cách xếp giữ hạn này')
  };
}

console.log(JSON.stringify(report,null,2));

