import { Deck } from './engine/Deck';
import type { SceneDefinition } from './engine/types';
import { TitleScene } from './scenes/TitleScene';
import { ProblemOppScene, PROBLEM_OPP_STEPS } from './scenes/ProblemOppScene';
import { TwoTracksScene, TWO_TRACKS_STEPS } from './scenes/TwoTracksScene';
import { WaveOneScene, WAVE_ONE_STEPS } from './scenes/WaveOneScene';
import { WaveTwoScene, WAVE_TWO_STEPS } from './scenes/WaveTwoScene';
import { SubsidyScene, SUBSIDY_STEPS } from './scenes/SubsidyScene';
import { GovernanceScene, GOVERNANCE_STEPS } from './scenes/GovernanceScene';

const scenes: SceneDefinition[] = [
  { id: 'capa', title: 'Proposta de Parceria', steps: 1, Component: TitleScene },
  { id: 'oportunidade', title: 'Problema & Oportunidade', steps: PROBLEM_OPP_STEPS, Component: ProblemOppScene },
  { id: 'dois-trilhos', title: 'Atuação em Dois Trilhos', steps: TWO_TRACKS_STEPS, Component: TwoTracksScene },
  { id: 'onda-1', title: 'Portfólio · Onda 1', steps: WAVE_ONE_STEPS, Component: WaveOneScene },
  { id: 'onda-2', title: 'Produto Âncora · ECU', steps: WAVE_TWO_STEPS, Component: WaveTwoScene },
  { id: 'subvencao', title: 'Financiamento · SC', steps: SUBSIDY_STEPS, Component: SubsidyScene },
  { id: 'governanca', title: 'Governança & 30 Dias', steps: GOVERNANCE_STEPS, Component: GovernanceScene },
];

export function App() {
  return <Deck scenes={scenes} />;
}
