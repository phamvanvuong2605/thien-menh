export const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const button=(text,action,extra='')=>'<button type="button" data-action="'+action+'" '+extra+'>'+text+'</button>';
export const bar=(value,max,label)=>'<progress value="'+value+'" max="'+Math.max(1,max)+'" aria-label="'+label+'"></progress>';
