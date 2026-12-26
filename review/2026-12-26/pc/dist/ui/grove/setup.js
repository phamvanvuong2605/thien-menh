import {pathTrialStats,trialMartial} from '../../game/cultivation-paths.js';
import {groveExpedition,groveKind,grovePractice,groveStats,groveSupplies} from '../../game/grove-ledger.js';
import {activeMartial} from '../../game/martial.js';

export function groveSetup(state,trial){
  if(trial){
    return {kind:trial.kind,stats:pathTrialStats(trial.path),martial:{slots:trialMartial(trial.path)},
      practice:true,isolatedTrial:true,expedition:false,remedies:0};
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
