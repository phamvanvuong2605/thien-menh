import {pathTrialStats,trialMartial} from '../../game/cultivation-paths.js';
import {groveExpedition,groveKind,grovePractice,groveStats,groveSupplies} from '../../game/grove-ledger.js';
import {activeMartial} from '../../game/martial.js';
import {groveEncounters} from '../../game/content.js';

export const graphicsTrialVersion=()=>new URLSearchParams(globalThis.location?.search).get('gr');
export const graphicsTrialEnabled=()=>['1','2'].includes(graphicsTrialVersion());
export const groveRoster=(kind,graphics)=>graphics?['wolf']:groveEncounters[kind].foes;

export function groveSetup(state,trial){
  if(trial){
    return {kind:trial.kind,stats:pathTrialStats(trial.path),martial:{slots:trialMartial(trial.path)},
      practice:true,isolatedTrial:true,expedition:false,remedies:0,graphics:trial.graphics};
  }
  const expedition=groveExpedition(state);
  return {kind:groveKind(state),stats:groveStats(state),martial:activeMartial(state),
    practice:grovePractice(state),isolatedTrial:false,expedition,
    remedies:expedition?groveRemedyCount(state):0};
}

export function groveRemedyCount(state){
  const {fang,wood}=groveSupplies(state).available;
  return Math.min(fang,wood);
}
