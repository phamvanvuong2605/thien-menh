// Decision only. Native branch validators still must check actual geometry and
// custody. Presence of an unvalidated later slot cannot authorize an older one.
export function checkpointStage({terminal,marker,matching,fenced,recipient,cargo,recipientEnabled,cargoEnabled}){
 if(terminal==='terminal')return 'terminal';
 if(terminal!=='empty')return 'quarantine';
 if(!marker)return !fenced&&!recipient&&!cargo?'fresh':'quarantine';
 if(!matching)return 'quarantine';
 if(recipient)return recipientEnabled?'recipient':'quarantine';
 if(fenced)return 'quarantine';
 if(cargo)return cargoEnabled?'cargo':'quarantine';
 return 'quarantine';
}
