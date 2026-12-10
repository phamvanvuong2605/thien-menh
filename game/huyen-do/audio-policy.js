// Chính sách bật/tắt âm thanh độc lập DOM cho TL2:
// - KHÔNG bao giờ phát trước tương tác đầu tiên (nhấp chuột hoặc nhấn phím).
// - Sau tương tác đầu tiên: tự bật ở âm lượng nhỏ trừ khi người chơi đã lưu tùy chọn tắt.
// - Tùy chọn bật/tắt lưu cùng khóa riêng thien-menh.tay-linh.

export function createAudioPolicy(savedMuted=null) {
  const muted=savedMuted===true;
  return {interacted:false,muted,shouldPlay:false};
}

export function onFirstAudioInteraction(policy) {
  if(policy.interacted)return {changed:false,policy};
  const next={interacted:true,muted:policy.muted,shouldPlay:!policy.muted};
  return {changed:next.shouldPlay!==policy.shouldPlay,policy:next};
}

export function setAudioMuted(policy,muted) {
  const m=Boolean(muted);
  const interacted=true;
  return {interacted,muted:m,shouldPlay:!m};
}

export function toggleAudioPolicy(policy) {
  return setAudioMuted(policy,policy.shouldPlay?true:false);
}
