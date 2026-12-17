import { HeroClassId } from '../types/game';
import { LanternTone } from '../components/GameArt';

export type StoryVignetteId =
  | 'blight_gate'
  | 'corsair_docks'
  | 'courtyard'
  | 'outskirts'
  | 'lighthouse'
  | 'mistwatch'
  | 'smugglers_cove'
  | 'coral_shrine'
  | 'reef_vaults'
  | 'cathedral'
  | 'frost_spire'
  | 'redhand_keep'
  | 'cinder_harbor'
  | 'drowned_crown'
  | 'abyss_rift'
  | 'storm_wall';

export type StorySpeakerId =
  | 'narrator'
  | 'hero'
  | 'vesper'
  | 'vance'
  | 'rowan'
  | 'lyra'
  | 'garrik'
  | 'npc'
  | 'malakor'
  | 'enemy';

export type StoryPortraitId =
  | 'narrator'
  | 'hero'
  | 'vesper'
  | 'vance'
  | 'rowan'
  | 'lyra'
  | 'garrik'
  | 'orlov'
  | 'mercer'
  | 'siegebreaker'
  | 'valkor'
  | 'pyra'
  | 'thalassa'
  | 'malakor';

export type StoryExpressionId = 'neutral' | 'tense' | 'injured' | 'smirk';

export type StoryCutsceneFx =
  | 'shake'
  | 'flash_white'
  | 'flash_violet'
  | 'lantern_flicker';

export interface StoryChoiceOption {
  id: string;
  label: string;
  replyLines: StoryDialogueLine[];
}

export interface StoryDialogueLine {
  speaker: StorySpeakerId;
  name: string;
  portrait?: StoryPortraitId;
  rightPortrait?: StoryPortraitId;
  expression?: StoryExpressionId;
  text: string;
  mageText?: string;
  fx?: StoryCutsceneFx;
  choices?: StoryChoiceOption[];
}

export interface StoryBeatDef {
  id: string;
  act: 'prologue' | 'act1';
  kind: 'intro_card' | 'pre_boss' | 'post_boss' | 'interlude';
  title: string;
  subtitle: string;
  vignette: StoryVignetteId;
  lanternTone: LanternTone;
  bossPortraitId?: string;
  enemyName?: string;
  lines: StoryDialogueLine[];
  chronicleTitle: string;
  chronicleSummary: string;
}

export interface BattleBarkDef {
  id: string;
  triggerHpPct?: number;
  speaker: 'vesper' | 'boss';
  name: string;
  lanternTone: LanternTone;
  text: string;
}

export const COMPANION_NAME = 'Vesper';
export const COMPANION_TITLE = 'The Lantern-Warden';

export const STORY_BEATS: StoryBeatDef[] = [
  // ==================== PROLOGUE (VALENPORT · LAST BASTION OF PELAGOS) ====================
  {
    id: 'prologue_1_intro',
    act: 'prologue',
    kind: 'intro_card',
    title: 'Prologue · I',
    subtitle: 'Valenport Inner Circle',
    vignette: 'blight_gate',
    lanternTone: 'amber',
    lines: [
      {
        speaker: 'narrator',
        name: 'Astralis',
        portrait: 'narrator',
        text: 'Six months ago, the sea split open in the middle of Astralis. People called it the Abyssal Maw. Out of that black throat came the Demon King’s fleets, spilling onto every continent of Light.',
      },
      {
        speaker: 'narrator',
        name: 'Pelagos',
        portrait: 'narrator',
        text: 'Pelagos fell town by town. Mistwatch went dark first. Then Reef Trade City. Then Solstice Harbor on the eastern cape. Only one city kept its gates barred and its harbor lanterns lit: Valenport.',
      },
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'vesper',
        expression: 'tense',
        text: 'We lost the eastern cistern grate ten minutes ago. Those Blight-crawlers didn’t even bother with the main gate. They came right up through the drinking wells.',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'vance',
        expression: 'tense',
        text: 'Of course they did. Water feeds the whole city, and Blight follows water. If we don’t plug the Inner Circle, they’ll be inside the hospital ward before midnight.',
      },
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'hero',
        expression: 'tense',
        text: 'I have forty militia left on this bridge, half of them dockhands with rusty pikes. Look at me, Vanguard. Are we holding this street, or am I ordering the civilians into the boats?',
        choices: [
          {
            id: 'p1_resolute',
            label: 'Nobody gets on a boat tonight. Put the militia behind the pillars and let me take the front.',
            replyLines: [
              {
                speaker: 'vance',
                name: 'Admiral Vance',
                portrait: 'vance',
                rightPortrait: 'hero',
                expression: 'neutral',
                text: 'Good. I’m too tired for speeches anyway. Keep them off the stairs.',
              },
            ],
          },
          {
            id: 'p1_pragmatic',
            label: 'Seal the hospital doors first. Hold the bridge only long enough to move the wounded up to the keep.',
            replyLines: [
              {
                speaker: 'vance',
                name: 'Admiral Vance',
                portrait: 'vance',
                rightPortrait: 'hero',
                expression: 'neutral',
                text: 'Smart. Pride won’t feed anyone tomorrow. I’ll pull the stretcher teams back while you break their line.',
              },
            ],
          },
          {
            id: 'p1_blunt',
            label: 'Forty dockhands is forty more than Mistwatch had. Give me a torch and clear the choke point.',
            replyLines: [
              {
                speaker: 'vesper',
                name: 'Vesper',
                portrait: 'vesper',
                rightPortrait: 'hero',
                expression: 'smirk',
                text: 'Careful, Admiral. Hand them a torch and they’ll burn half the guild quarter with it. Come on, then. Let’s clear the bridge.',
              },
            ],
          },
        ],
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'hero',
        expression: 'tense',
        fx: 'shake',
        text: 'Watch the gutters. They crawl out of the storm drains before you hear them.',
      },
    ],
    chronicleTitle: 'Prologue I · The Abyssal Maw & Last Bastion',
    chronicleSummary:
      'Six months after the Abyssal Maw tore open, Valenport stood as the last unbroken city in Pelagos while Blight monsters crept up through the Inner Circle cisterns.',
  },
  {
    id: 'prologue_2_market',
    act: 'prologue',
    kind: 'pre_boss',
    title: 'Prologue · II',
    subtitle: 'Betrayal in the Guild Market',
    vignette: 'corsair_docks',
    lanternTone: 'amber',
    lines: [
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'orlov',
        expression: 'smirk',
        text: 'Easy, Factor Orlov. You’ll throw your back out hauling the Republic’s treasury by yourself.',
      },
      {
        speaker: 'npc',
        name: 'Factor Orlov',
        portrait: 'orlov',
        rightPortrait: 'rowan',
        expression: 'tense',
        text: 'Stay back! You’re a harbor thief, Hale! Nobody pays you to guard the Exchange!',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'hero',
        expression: 'neutral',
        text: 'Nobody pays me when the city sinks either. Found your leak, Vanguard. While your boys bled on the bridge, our respectable merchant here unbarred the canal floodgate for the Black-Sail Corsairs.',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'orlov',
        expression: 'tense',
        text: 'Look at him. He isn’t even trembling from the monsters outside. Who paid you, Orlov? A Demon captain doesn’t carry Pelagos coin.',
      },
      {
        speaker: 'npc',
        name: 'Factor Orlov',
        portrait: 'orlov',
        rightPortrait: 'vesper',
        expression: 'injured',
        text: 'It wasn’t a demon! A tall fellow in a grey traveling coat came through three nights ago, before the blockade closed. Paid in clean silver and promised my family passage east if I left the water-gate unlatched!',
      },
      {
        speaker: 'hero',
        name: 'You',
        portrait: 'hero',
        rightPortrait: 'orlov',
        expression: 'tense',
        text: 'More Corsair skiffs are coming under the arch. Deal with Orlov fast.',
        choices: [
          {
            id: 'p2_interrogate',
            label: 'Who was the man in the grey coat? Did he wear a crest? Talk fast.',
            replyLines: [
              {
                speaker: 'npc',
                name: 'Factor Orlov',
                portrait: 'orlov',
                rightPortrait: 'hero',
                expression: 'tense',
                text: 'No house crest! Just a cracked white mask tucked at his belt, and eyes like wet slate. I swear that’s all I saw!',
              },
            ],
          },
          {
            id: 'p2_mercy',
            label: 'Drop the chest and get in the watch-cellar. We’ll sort out traitors if we survive sunrise.',
            replyLines: [
              {
                speaker: 'rowan',
                name: 'Rowan Hale',
                portrait: 'rowan',
                rightPortrait: 'hero',
                expression: 'smirk',
                text: 'Generous. Don’t expect him to still be there when you come back for him.',
              },
            ],
          },
          {
            id: 'p2_cold',
            label: 'Rowan, lock him in the vault with the empty crates. If the water rises, he can explain himself to the tide.',
            replyLines: [
              {
                speaker: 'npc',
                name: 'Factor Orlov',
                portrait: 'orlov',
                rightPortrait: 'rowan',
                expression: 'injured',
                text: 'Wait, no! You can’t leave me down here!',
              },
              {
                speaker: 'rowan',
                name: 'Rowan Hale',
                portrait: 'rowan',
                rightPortrait: 'orlov',
                expression: 'smirk',
                text: 'Relax, Orlov. At least the rats don’t charge interest.',
              },
            ],
          },
        ],
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'hero',
        expression: 'tense',
        text: 'A white mask? Probably just a smuggler trick. Cut the Corsairs down before they reach the upper streets.',
      },
    ],
    chronicleTitle: 'Prologue II · Betrayal in the Guild Market',
    chronicleSummary:
      'In the flooded Valenport Market, Rowan Hale caught Guild Factor Orlov unbarring the canal gate for Black-Sail Corsairs, revealing a stranger in a grey coat had paid him in silver.',
  },
  {
    id: 'prologue_3_courtyard',
    act: 'prologue',
    kind: 'pre_boss',
    title: 'Prologue · III',
    subtitle: 'The Flooded Courtyard',
    vignette: 'courtyard',
    lanternTone: 'amber',
    lines: [
      {
        speaker: 'garrik',
        name: 'Garrik Stonebrow',
        portrait: 'garrik',
        rightPortrait: 'lyra',
        expression: 'tense',
        text: 'Worst stone in the world, Pelagos marble. Looks pretty in the sun, cracks like stale bread the second you brace a door with it. Keep pushing, you rotten bastards! Hold!',
      },
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'hero',
        expression: 'injured',
        text: 'Thank the Light. The fountain burst from below. Every time we push the mire back into the drains, more crawls up. And the great bell tower is cut off.',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'lyra',
        expression: 'neutral',
        text: 'Why does the bell matter right now?',
      },
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'vesper',
        expression: 'tense',
        text: 'Because the seawall militia think the inner city has already fallen! Look at the smoke drifting over the roofs. If that bell doesn’t ring before the next tide, Vance’s men on the outer wall will break and run!',
      },
      {
        speaker: 'garrik',
        name: 'Garrik Stonebrow',
        portrait: 'garrik',
        rightPortrait: 'hero',
        expression: 'tense',
        fx: 'shake',
        text: 'Well, the oak door has about ten seconds left in it. Hope you brought sharp steel or good boots, friend.',
        choices: [
          {
            id: 'p3_civilians',
            label: 'Sister Lyra, keep everyone inside the chapel arches. I’ll clear the square and ring that bell myself.',
            replyLines: [
              {
                speaker: 'lyra',
                name: 'Sister Lyra',
                portrait: 'lyra',
                rightPortrait: 'hero',
                expression: 'tense',
                text: 'Be careful. The water around the fountain tastes like copper and rot. Don’t let it into your wounds.',
              },
            ],
          },
          {
            id: 'p3_garrik',
            label: 'Garrik, once we push them off the fountain, plug that drain with rubble. We’re not fighting the same hole twice.',
            replyLines: [
              {
                speaker: 'garrik',
                name: 'Garrik Stonebrow',
                portrait: 'garrik',
                rightPortrait: 'hero',
                expression: 'smirk',
                text: 'Now someone’s speaking Terravoran. Clear me thirty paces and I’ll bury that pipe under three tons of marble!',
              },
            ],
          },
          {
            id: 'p3_vesper',
            label: 'Vesper, keep your lantern on the mist. If anything slips behind the refugees, burn it.',
            replyLines: [
              {
                speaker: 'vesper',
                name: 'Vesper',
                portrait: 'vesper',
                rightPortrait: 'hero',
                expression: 'tense',
                text: 'Already watching. Stick close to the stone steps.',
              },
            ],
          },
        ],
      },
    ],
    chronicleTitle: 'Prologue III · Defense of the Courtyard',
    chronicleSummary:
      'Alongside Terravoran mason Garrik Stonebrow and Tide-Seer Lyra Thorne, the Vanguard cleared Blight packs from the Grand Courtyard so the city bells could rally the outer wall.',
  },
  {
    id: 'prologue_4_outskirts',
    act: 'prologue',
    kind: 'pre_boss',
    title: 'Prologue · IV',
    subtitle: 'The Aqueduct Steps',
    vignette: 'outskirts',
    lanternTone: 'amber',
    lines: [
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'hero',
        expression: 'neutral',
        text: 'Did you hear the way that bell sounded? Like hitting cracked ice. My order used to have seven wardens watching Pelagos. Seven. Now there’s just me, and a few old books nobody bothered to pack when Reef Trade City burned.',
        choices: [
          {
            id: 'p4_ask',
            label: 'You went quiet when Orlov mentioned a white mask. What aren’t you telling me?',
            replyLines: [
              {
                speaker: 'vesper',
                name: 'Vesper',
                portrait: 'vesper',
                rightPortrait: 'hero',
                expression: 'tense',
                text: 'Just old nonsense my master used to mutter when he drank too much sour wine. Forget it. Look down at the water instead.',
              },
            ],
          },
          {
            id: 'p4_care',
            label: 'You’ve been running since dusk, Vesper. If your lantern’s failing, say so now.',
            replyLines: [
              {
                speaker: 'vesper',
                name: 'Vesper',
                portrait: 'vesper',
                rightPortrait: 'hero',
                expression: 'injured',
                text: 'Lantern’s fine. My nerves aren’t. Look out by the breakwaters.',
              },
            ],
          },
          {
            id: 'p4_task',
            label: 'Save the past for morning. Look down at the harbor mouth.',
            replyLines: [
              {
                speaker: 'vesper',
                name: 'Vesper',
                portrait: 'vesper',
                rightPortrait: 'hero',
                expression: 'tense',
                text: 'You’re right. Look out beyond the lighthouses.',
              },
            ],
          },
        ],
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'hero',
        expression: 'tense',
        text: 'That isn’t a Corsair raid boat. Look at the prow. Cold blue fire, dead silent on the water. It’s heading straight for the Golden Horn sea-chain.',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'hero',
        expression: 'tense',
        text: 'If that ship snaps the harbor chain, the whole fleet behind it pours straight into Valenport Bay. Down the aqueduct steps!',
      },
    ],
    chronicleTitle: 'Prologue IV · Clash on the Aqueduct Steps',
    chronicleSummary:
      'From the Aqueduct parapet, Vesper spotted a black dreadnought gliding silently through the fog toward Valenport’s harbor chain.',
  },
  {
    id: 'prologue_5_port_pre',
    act: 'prologue',
    kind: 'pre_boss',
    title: 'Prologue · V',
    subtitle: 'The Golden Horn Sea-Chain',
    vignette: 'lighthouse',
    lanternTone: 'cyan',
    bossPortraitId: 'siegebreaker',
    enemyName: 'The Siegebreaker',
    lines: [
      {
        speaker: 'enemy',
        name: 'The Siegebreaker',
        portrait: 'siegebreaker',
        rightPortrait: 'vance',
        expression: 'smirk',
        fx: 'shake',
        text: 'Look at your little harbor! Mistwatch burned in an hour! Reef Trade City drowned in its own canals! Do you truly think one miserable rock of merchants can hold back the Demon King’s tide?',
      },
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'siegebreaker',
        expression: 'injured',
        text: 'Hold the wheel! Nobody drops the chain! Vanguard, board that bastard or sink him before his ram hits the tower!',
      },
      {
        speaker: 'enemy',
        name: 'The Siegebreaker',
        portrait: 'siegebreaker',
        rightPortrait: 'hero',
        expression: 'tense',
        text: 'Strike the chain! Let the last lamp in Pelagos go out!',
        choices: [
          {
            id: 'p5_defy',
            label: 'You took half a continent and you’re still stuck outside one harbor wall. Come down off that prow.',
            replyLines: [
              {
                speaker: 'enemy',
                name: 'The Siegebreaker',
                portrait: 'siegebreaker',
                rightPortrait: 'hero',
                expression: 'tense',
                text: 'Brave little tide-rat. Come aboard and bleed on my planks!',
              },
            ],
          },
          {
            id: 'p5_vance',
            label: 'Get back behind the parapet, Admiral! We’re taking the fight onto their deck!',
            replyLines: [
              {
                speaker: 'vance',
                name: 'Admiral Vance',
                portrait: 'vance',
                rightPortrait: 'hero',
                expression: 'injured',
                text: 'Don’t get clever, just break his knees! We’ll keep the chain taut!',
              },
            ],
          },
        ],
      },
    ],
    chronicleTitle: 'Prologue V · The Siegebreaker at the Golden Horn',
    chronicleSummary:
      'Bleeding at the chain winch, Admiral Vance held the harbor gate while the Vanguard boarded The Siegebreaker’s black dreadnought.',
  },
  {
    id: 'prologue_5_port_post',
    act: 'prologue',
    kind: 'post_boss',
    title: 'Prologue · VI',
    subtitle: 'Dawn Over Valenport',
    vignette: 'storm_wall',
    lanternTone: 'amber',
    lines: [
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'hero',
        expression: 'injured',
        text: 'Three hundred dead between the Inner Circle and the docks. Half our grain barges are at the bottom of the bay. And yet, the banner is still up.',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'vance',
        expression: 'neutral',
        text: 'Hate to spoil the sunrise, Admiral, but winning a siege doesn’t feed anybody. As long as the Demon Army holds Mistwatch, Reedford, and Solstice Harbor, Valenport is just a prettier tomb.',
      },
      {
        speaker: 'garrik',
        name: 'Garrik Stonebrow',
        portrait: 'garrik',
        rightPortrait: 'rowan',
        expression: 'neutral',
        text: 'The smuggler’s right. My people in Terravora haven’t seen a Pelagos ship in four months. Either we open the sea lanes east, or we starve eating salted rope.',
      },
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'vesper',
        expression: 'tense',
        text: 'And something worse is happening in the north. The river ice isn’t melting cleanly anymore. It smells like rot, even in the freeze.',
      },
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'hero',
        expression: 'neutral',
        text: 'Valenport can hold its walls now, barely. I’m stripping every spare blade, skiff, and ration barrel we have to outfit a counter-expedition. You led them through the breach tonight. Will you carry the banner back across Pelagos?',
        choices: [
          {
            id: 'p6_lead',
            label: 'Give me the charts and whoever can still march. We take Mistwatch first, and we don’t stop until Solstice is ours.',
            replyLines: [
              {
                speaker: 'vance',
                name: 'Admiral Vance',
                portrait: 'vance',
                rightPortrait: 'hero',
                expression: 'neutral',
                text: 'That’s the spirit that saved this port. Rowan knows the coves. Vesper knows the dark. Make them bleed for every mile.',
              },
            ],
          },
          {
            id: 'p6_odds',
            label: 'We barely held one city with every militia man we had. How do we take back an entire continent?',
            replyLines: [
              {
                speaker: 'vance',
                name: 'Admiral Vance',
                portrait: 'vance',
                rightPortrait: 'hero',
                expression: 'neutral',
                text: 'Piece by piece. The Demon Army spread itself thin thinking Valenport would fold in a week. Hit their outposts before their Generals rally.',
              },
            ],
          },
          {
            id: 'p6_traitor',
            label: 'I’ll lead it. But find out who else in your Merchant Council knew that grey-coated man in the market.',
            replyLines: [
              {
                speaker: 'vance',
                name: 'Admiral Vance',
                portrait: 'vance',
                rightPortrait: 'hero',
                expression: 'tense',
                text: 'You have my word. Anyone else selling this city out gets weighted boots and a walk off the end of this pier.',
              },
            ],
          },
        ],
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'hero',
        expression: 'tense',
        text: 'Just remember one thing before we march north. Monsters break gates. They don’t hire merchants in secret. Someone with a plan is already ahead of us in Pelagos.',
      },
    ],
    chronicleTitle: 'Prologue VI · Victory at Valenport',
    chronicleSummary:
      'Sinking The Siegebreaker saved Valenport at heavy cost. With dawn breaking over the damaged seawalls, Vance commissioned the counter-expedition to liberate Pelagos.',
  },

  // ==================== ACT I · PELAGOS (LIBERATION & THE SURFACE CRACK) ====================
  {
    id: 'act1_i1_intro',
    act: 'act1',
    kind: 'intro_card',
    title: 'Act I · Chapter 1',
    subtitle: 'Mistwatch Causeway',
    vignette: 'mistwatch',
    lanternTone: 'cyan',
    lines: [
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'lyra',
        expression: 'tense',
        text: 'Used to be forty fishing families here. Good smoked eel, terrible ale. Now look at it. Half the roofs torn off for firewood, and Corsair flags hanging over the pier.',
      },
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'rowan',
        expression: 'injured',
        text: 'Look at the tide-line on the pilings. Black scum, three feet thick. Even the gulls won’t land on the water.',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'hero',
        expression: 'tense',
        text: 'They turned Mistwatch into a staging pen for coastal raids. Take the watchtower here, and we open the western road toward Smuggler’s Cove and Reef Trade City.',
        choices: [
          {
            id: 'a1_fast',
            label: 'Hit the watchtower before they light their signal brazier.',
            replyLines: [
              {
                speaker: 'rowan',
                name: 'Rowan Hale',
                portrait: 'rowan',
                rightPortrait: 'hero',
                expression: 'smirk',
                text: 'Fine by me. Less screaming, fewer reinforcements.',
              },
            ],
          },
          {
            id: 'a1_survivors',
            label: 'Rowan, scout the cellar doors while we draw them onto the bridge. Get any survivors clear.',
            replyLines: [
              {
                speaker: 'rowan',
                name: 'Rowan Hale',
                portrait: 'rowan',
                rightPortrait: 'hero',
                expression: 'smirk',
                text: 'Always the hero. Try not to drop dead before I get back.',
              },
            ],
          },
        ],
      },
    ],
    chronicleTitle: 'Act I · Mistwatch Causeway',
    chronicleSummary:
      'Marching beyond Valenport’s gates, the expedition reached Mistwatch’s blighted docks to break the western blockade.',
  },
  {
    id: 'act1_smugglers_cove',
    act: 'act1',
    kind: 'interlude',
    title: 'Act I · Chapter 1',
    subtitle: 'Smuggler’s Cove',
    vignette: 'smugglers_cove',
    lanternTone: 'amber',
    lines: [
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'garrik',
        expression: 'smirk',
        text: 'Welcome to my actual office. Don’t touch the brass crates on the left; those belong to folks who hold grudges.',
      },
      {
        speaker: 'garrik',
        name: 'Garrik Stonebrow',
        portrait: 'garrik',
        rightPortrait: 'rowan',
        expression: 'tense',
        text: 'Half of Valenport’s missing flour barrels are sitting right there behind your rum casks.',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'vesper',
        expression: 'neutral',
        text: 'Stored safely out of Demon reach, you mean. Here’s what matters: my lookouts saw two separate flags flying over Pelagos now. Up north around Frostcrown and Obsidian Eclipse, it’s all Rimeblight monsters under some horned bastard they call Valkor. Out east around Solstice, it’s Pyra’s ash-troops.',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'rowan',
        expression: 'tense',
        text: 'Two Demon Generals in one small republic? Why split Pelagos in half instead of crushing Valenport together?',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'hero',
        expression: 'neutral',
        text: 'Beats me. Word from my runners is Valkor and Pyra’s scouts don’t even speak to each other. Almost like they aren’t fighting the same war.',
      },
    ],
    chronicleTitle: 'Act I · Two Banners in Pelagos',
    chronicleSummary:
      'At Smuggler’s Cove, Rowan’s informants revealed two Demon Generals hold Pelagos: Valkor in the frozen north and Pyra in the eastern harbor, yet neither cooperates with the other.',
  },
  {
    id: 'act1_coral_shrine',
    act: 'act1',
    kind: 'interlude',
    title: 'Act I · Chapter 2',
    subtitle: 'Coral Cliff Shrine',
    vignette: 'coral_shrine',
    lanternTone: 'cyan',
    lines: [
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'vesper',
        expression: 'injured',
        text: 'Before the Maw opened, sailors left salt and silver here so the currents stayed kind. Look what the Blight did to the stone. It isn’t just frozen. It’s rotting from the inside.',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'lyra',
        expression: 'neutral',
        text: 'Light Water flows, changes shape, feeds the coast. Blight keeps the shape of water, then turns it poison so nothing can drink it. Darkness hollows out what’s already there.',
        choices: [
          {
            id: 'a1_coral_comfort',
            label: 'When we break their hold on the north, the shrines will clear again. Hold onto that.',
            replyLines: [
              {
                speaker: 'lyra',
                name: 'Sister Lyra',
                portrait: 'lyra',
                rightPortrait: 'hero',
                expression: 'neutral',
                text: 'I hope so. Half my sisters from the Cathedral are still missing.',
              },
            ],
          },
          {
            id: 'a1_coral_boil',
            label: 'If the water’s poisoned, tell the troops to boil everything twice and stay out of the channels.',
            replyLines: [
              {
                speaker: 'vesper',
                name: 'Vesper',
                portrait: 'vesper',
                rightPortrait: 'hero',
                expression: 'neutral',
                text: 'Good call. Faith doesn’t cure belly-rot.',
              },
            ],
          },
        ],
      },
    ],
    chronicleTitle: 'Act I · The Poisoned Channels',
    chronicleSummary:
      'Passing Coral Cliff Shrine, Lyra and Vesper saw how Blight hollows out Pelagos’s living tides into toxic rime.',
  },
  {
    id: 'act1_i5_reef_post',
    act: 'act1',
    kind: 'post_boss',
    title: 'Act I · Chapter 2',
    subtitle: 'Reef Trade City Vaults',
    vignette: 'reef_vaults',
    lanternTone: 'cyan',
    enemyName: 'Malakor',
    lines: [
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'malakor',
        expression: 'tense',
        text: 'Wait a minute. Those vaults have fifty thousand crowns in them. Nobody touched a single coin.',
      },
      {
        speaker: 'malakor',
        name: 'Malakor',
        portrait: 'malakor',
        rightPortrait: 'vesper',
        expression: 'smirk',
        fx: 'lantern_flicker',
        text: 'Gold only buys things from people who expect to live until Tuesday. Good evening. You must be the ones who spoiled the Siegebreaker’s schedule at Valenport.',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'malakor',
        expression: 'tense',
        text: 'Who are you? That coat. You’re the man from Valenport Market.',
      },
      {
        speaker: 'malakor',
        name: 'Malakor',
        portrait: 'malakor',
        rightPortrait: 'hero',
        expression: 'neutral',
        text: 'Names are tedious when nobody writes them down properly. Call me Malakor, if your logbook needs ink. I only came for the pre-war harbor soundings. Reef Trade City keeps the best depth-charts in Pelagos.',
        choices: [
          {
            id: 'a1_reef_corner',
            label: 'Drop the charts and step away from the stairs. You’re not walking out of this city.',
            replyLines: [
              {
                speaker: 'malakor',
                name: 'Malakor',
                portrait: 'malakor',
                rightPortrait: 'hero',
                expression: 'smirk',
                text: 'Everyone in Valenport leads with steel. Still, I appreciate enthusiasm.',
              },
            ],
          },
          {
            id: 'a1_reef_charts',
            label: 'Depth-charts? You sold out Valenport’s canal gate for old sailor maps?',
            replyLines: [
              {
                speaker: 'malakor',
                name: 'Malakor',
                portrait: 'malakor',
                rightPortrait: 'hero',
                expression: 'neutral',
                text: 'Sea-walls show you what sits above the waves. Depth-charts tell you what was buried beneath them before your republic even built its first pier.',
              },
            ],
          },
          {
            id: 'a1_reef_general',
            label: 'Are you working for Valkor, or Pyra? Which General sent a clerk to do their sneaking?',
            replyLines: [
              {
                speaker: 'malakor',
                name: 'Malakor',
                portrait: 'malakor',
                rightPortrait: 'hero',
                expression: 'smirk',
                text: 'How comforting it must be to think only the Demon King gives orders on this coast. Enjoy your liberation, Vanguard. Do mind the deep water east of Solstice.',
              },
            ],
          },
        ],
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'rowan',
        expression: 'tense',
        text: 'Did you see the flame when he smiled? It didn’t turn cyan for Darkness. It went violet.',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'vesper',
        expression: 'neutral',
        text: 'Violet? What’s violet mean?',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'rowan',
        expression: 'tense',
        text: 'Means my wick is foul with sea-salt. Forget it. Check the upstairs rooms for survivors and move out.',
      },
    ],
    chronicleTitle: 'Act I · Missing Depth-Charts at Reef City',
    chronicleSummary:
      'In Reef Trade City’s untouched gold vaults, the party cornered Malakor stealing pre-war harbor depth-charts. As he slipped away, Vesper’s lantern flickered violet for the first time.',
  },
  {
    id: 'act1_cathedral',
    act: 'act1',
    kind: 'interlude',
    title: 'Act I · Chapter 3',
    subtitle: 'Glass-Tide Cathedral',
    vignette: 'cathedral',
    lanternTone: 'cyan',
    lines: [
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'garrik',
        expression: 'injured',
        text: 'Merin... No. She wouldn’t have fought them. She stayed behind to tend the bells.',
      },
      {
        speaker: 'garrik',
        name: 'Garrik Stonebrow',
        portrait: 'garrik',
        rightPortrait: 'vesper',
        expression: 'tense',
        text: 'This isn’t a raid. Look at the altar stone. Someone chiseled fresh grooves into the flood-channels. They weren’t trying to destroy the cathedral. They were using it like a giant tuning fork.',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'lyra',
        expression: 'tense',
        text: 'A tuning fork? For what?',
      },
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'hero',
        expression: 'tense',
        text: 'Old Pelagos hymns weren’t just prayers. Before Valenport was built, the Tide-Seers sang to keep something asleep in the deep trench off Solstice Bay. A drowned saint, the stories called her. Thalassa. Look at the altar water. It’s vibrating toward the northeast.',
        choices: [
          {
            id: 'a1_cath_comfort',
            label: 'We’ll bury them properly when Pelagos is free, Lyra. Tell me everything you know about Thalassa.',
            replyLines: [
              {
                speaker: 'lyra',
                name: 'Sister Lyra',
                portrait: 'lyra',
                rightPortrait: 'hero',
                expression: 'injured',
                text: 'All our texts say she was a maiden sacrificed to calm the first storm. Nobody believed she was real.',
              },
            ],
          },
          {
            id: 'a1_cath_blame',
            label: 'Who did this? Valkor’s Rimeblight troops?',
            replyLines: [
              {
                speaker: 'garrik',
                name: 'Garrik Stonebrow',
                portrait: 'garrik',
                rightPortrait: 'hero',
                expression: 'tense',
                text: 'Look at the chisel marks. Too neat for Orcs or Blight-hounds. Someone knew exact Terravoran stone-math to cut those channels. Same mind that wanted those Reef depth-charts, I’d bet my hammer.',
              },
            ],
          },
        ],
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'hero',
        expression: 'tense',
        text: 'Valkor sits north at Frostcrown and Obsidian Eclipse Citadel. If we want the north road open, we break the General commanding it.',
      },
    ],
    chronicleTitle: 'Act I · The Frozen Choir',
    chronicleSummary:
      'Inside Glass-Tide Cathedral, the party found the choir frozen mid-hymn and fresh resonance grooves cut into the altar, vibrating northeast toward Solstice Bay.',
  },
  {
    id: 'act1_frostcrown_pre',
    act: 'act1',
    kind: 'pre_boss',
    title: 'Act I · Chapter 4',
    subtitle: 'Valkor of the Rimeblight',
    vignette: 'frost_spire',
    lanternTone: 'cyan',
    bossPortraitId: 'frostcrown_spire',
    enemyName: 'Valkor, Marshal of the Rimeblight',
    lines: [
      {
        speaker: 'enemy',
        name: 'General Valkor',
        portrait: 'valkor',
        rightPortrait: 'vesper',
        expression: 'tense',
        fx: 'shake',
        text: 'Wait outside, you useless wretches, I told you... Ah. Not another messenger from that cowardly ash-witch at Solstice. The Valenport survivors.',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'valkor',
        expression: 'tense',
        text: 'You’re Valkor. Marshal of the Northern Occupation. You’re the one who froze Glass-Tide Cathedral.',
      },
      {
        speaker: 'enemy',
        name: 'General Valkor',
        portrait: 'valkor',
        rightPortrait: 'hero',
        expression: 'tense',
        text: 'I broke Pelagos’s forts and starved its ports, as my King commanded! Don’t pin that cathedral filth on my legion. Half my scouts sent to the eastern bay vanished, and these blasted purple cracks started creeping up my own walls three days ago!',
        choices: [
          {
            id: 'a1_valkor_challenge',
            label: 'Spare us the excuses. You marched out of the Maw and drowned half a continent. Answer for it.',
            replyLines: [
              {
                speaker: 'enemy',
                name: 'General Valkor',
                portrait: 'valkor',
                rightPortrait: 'hero',
                expression: 'smirk',
                text: 'I answer only to the Demon King! Let’s see how long Valenport’s finest last in real cold!',
              },
            ],
          },
          {
            id: 'a1_valkor_crack',
            label: 'Purple cracks? You mean you don’t know who’s altering your orders?',
            replyLines: [
              {
                speaker: 'enemy',
                name: 'General Valkor',
                portrait: 'valkor',
                rightPortrait: 'hero',
                expression: 'tense',
                text: 'Silence! Whatever parasites are sneaking behind my lines, I’ll gut them right after I paint these flagstones with yours!',
              },
            ],
          },
        ],
      },
    ],
    chronicleTitle: 'Act I · Before the Rimeblight Throne',
    chronicleSummary:
      'Confronting Demon General Valkor at Frostcrown Spire revealed he was furious over vanished scouts and strange violet fractures sabotaging his own fortress.',
  },
  {
    id: 'act1_frostcrown_post',
    act: 'act1',
    kind: 'post_boss',
    title: 'Act I · Chapter 4',
    subtitle: 'Valkor’s Final Warning',
    vignette: 'frost_spire',
    lanternTone: 'cyan',
    bossPortraitId: 'frostcrown_spire',
    enemyName: 'General Valkor',
    lines: [
      {
        speaker: 'enemy',
        name: 'General Valkor',
        portrait: 'valkor',
        rightPortrait: 'garrik',
        expression: 'injured',
        text: 'What is that? That isn’t the Demon King’s banner. Those aren’t his eyes...',
      },
      {
        speaker: 'garrik',
        name: 'Garrik Stonebrow',
        portrait: 'garrik',
        rightPortrait: 'valkor',
        expression: 'tense',
        text: 'Nothing’s up there, General. Just sleet.',
      },
      {
        speaker: 'enemy',
        name: 'General Valkor',
        portrait: 'valkor',
        rightPortrait: 'hero',
        expression: 'injured',
        text: 'Pyra knew. That’s why she locked Solstice down... Don’t break her wall, fool... If you break her wall...',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'vesper',
        expression: 'tense',
        text: 'Did a Demon General just tell us not to attack his own ally?',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'hero',
        expression: 'tense',
        text: 'Pack the gear. We’re marching east to Redhand and Solstice Harbor. Fast.',
      },
    ],
    chronicleTitle: 'Act I · Fall of Demon General Valkor',
    chronicleSummary:
      'With his dying breath atop Frostcrown Spire, Demon General Valkor warned the party not to breach Pyra’s eastern wall at Solstice Harbor.',
  },
  {
    id: 'act1_redhand_fortress',
    act: 'act1',
    kind: 'interlude',
    title: 'Act I · Chapter 5',
    subtitle: 'The Desperate East (Redhand Fortress)',
    vignette: 'redhand_keep',
    lanternTone: 'amber',
    lines: [
      {
        speaker: 'npc',
        name: 'Captain Mercer',
        portrait: 'mercer',
        rightPortrait: 'rowan',
        expression: 'injured',
        text: 'Hold your steel! Look at our shields, damn you! We’re Pelagos! Fourth Solstice Regiment!',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'mercer',
        expression: 'tense',
        text: 'Fourth Regiment? You’ve been robbing supply barges at Reedford and slaughtering your own neighbors!',
      },
      {
        speaker: 'npc',
        name: 'Captain Mercer',
        portrait: 'mercer',
        rightPortrait: 'hero',
        expression: 'injured',
        text: 'And what did Valenport send us for five months? Nothing! When the Demon Army hit Solstice, General Pyra didn’t march west to burn us. She marched in, took the harbor, and built a giant furnace wall across the piers! Anyone who tried sailing out to see what was in the bay got roasted alive! We stayed inside these rocks because out there, the sea started singing at night!',
        choices: [
          {
            id: 'a1_redhand_mercy',
            label: 'Drop your banners and tend your wounded. Any man who can walk reports to Valenport’s supply lines.',
            replyLines: [
              {
                speaker: 'npc',
                name: 'Captain Mercer',
                portrait: 'mercer',
                rightPortrait: 'hero',
                expression: 'neutral',
                text: 'We’ll march. Just don’t make us go near Solstice Bay after dark.',
              },
            ],
          },
          {
            id: 'a1_redhand_justice',
            label: 'You preyed on refugees at Reedford to save your own skins. Disarm them, Rowan, and march them back in chains.',
            replyLines: [
              {
                speaker: 'garrik',
                name: 'Garrik Stonebrow',
                portrait: 'garrik',
                rightPortrait: 'hero',
                expression: 'neutral',
                text: 'Harsh, but fair. A soldier who eats his own flock doesn’t get to keep his badge.',
              },
            ],
          },
        ],
      },
    ],
    chronicleTitle: 'Act I · Survivors of Redhand Fortress',
    chronicleSummary:
      'Redhand’s "bandits" proved to be starved remnants of the Fourth Solstice Regiment, hiding between Valkor’s frost and Pyra’s burning bay wall.',
  },
  {
    id: 'act1_i13_pyra_pre',
    act: 'act1',
    kind: 'pre_boss',
    title: 'Act I · Chapter 6',
    subtitle: 'Pyra’s Furnace Wall (Solstice Harbor)',
    vignette: 'cinder_harbor',
    lanternTone: 'amber',
    bossPortraitId: 'solstice_harbor',
    enemyName: 'Pyra, Cinder Warlord',
    lines: [
      {
        speaker: 'enemy',
        name: 'General Pyra',
        portrait: 'pyra',
        rightPortrait: 'garrik',
        expression: 'tense',
        fx: 'shake',
        text: 'Turn around and crawl back to Valenport! You killed Valkor, didn’t you? Idiots. He never read a single dispatch that didn’t come stamped with a horn!',
      },
      {
        speaker: 'garrik',
        name: 'Garrik Stonebrow',
        portrait: 'garrik',
        rightPortrait: 'pyra',
        expression: 'tense',
        text: 'You’re Pyra! You burned half the eastern cliffs to cinders!',
      },
      {
        speaker: 'enemy',
        name: 'General Pyra',
        portrait: 'pyra',
        rightPortrait: 'vesper',
        expression: 'tense',
        text: 'I built a wall of iron and ash across this bay! Look behind me, blind little surface-worms! Do you see a fleet invading Valenport? Do you see troops marching west? No! Because I’m keeping this harbor shut!',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'pyra',
        expression: 'tense',
        text: 'Shut against what? You’re a General of the Demon King!',
      },
      {
        speaker: 'enemy',
        name: 'General Pyra',
        portrait: 'pyra',
        rightPortrait: 'hero',
        expression: 'tense',
        text: 'And even the Demon King wasn’t told what crawled out of the Abyssal Maw behind his ships! If my wall cools tonight, the thing singing under that water wakes up! Now step off my pier, or burn with the rest of them!',
        choices: [
          {
            id: 'a1_pyra_fight',
            label: 'You slaughtered Solstice’s citizens to build that wall, Pyra. Whatever’s in the bay, we’ll face it after you fall.',
            replyLines: [
              {
                speaker: 'enemy',
                name: 'General Pyra',
                portrait: 'pyra',
                rightPortrait: 'hero',
                expression: 'tense',
                text: 'Fine! Come die on my iron, then! Let’s see how your precious Light holds up when the water opens!',
              },
            ],
          },
          {
            id: 'a1_pyra_truth',
            label: 'If you’re trying to hold something back, why fight us at all? Lower the gate and tell us what’s down there!',
            replyLines: [
              {
                speaker: 'enemy',
                name: 'General Pyra',
                portrait: 'pyra',
                rightPortrait: 'hero',
                expression: 'injured',
                text: 'Because if I drop my spear, the shadow wearing a white mask kills every soldier under my command before sunrise! There is no truce left! Draw your weapon!',
              },
            ],
          },
        ],
      },
    ],
    chronicleTitle: 'Act I · Solstice Ash Wall',
    chronicleSummary:
      'At Solstice Harbor, Demon General Pyra fought desperately to keep her furnace barricade burning, terrified of what slept beneath the eastern bay.',
  },
  {
    id: 'act1_i13_pyra_post',
    act: 'act1',
    kind: 'post_boss',
    title: 'Act I · Chapter 6',
    subtitle: 'Collapse of the Ash Wall',
    vignette: 'cinder_harbor',
    lanternTone: 'violet',
    bossPortraitId: 'solstice_harbor',
    enemyName: 'General Pyra',
    lines: [
      {
        speaker: 'enemy',
        name: 'General Pyra',
        portrait: 'pyra',
        rightPortrait: 'hero',
        expression: 'injured',
        fx: 'shake',
        text: 'Fools. All of us... Demon King, Valenport... just firewood...',
      },
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'vesper',
        expression: 'tense',
        text: 'No... Listen. That’s the hymn from the Cathedral. It’s coming from under the bay.',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'hero',
        expression: 'tense',
        fx: 'flash_violet',
        text: 'My old master burned a page of warnings before he died. I thought he’d gone senile from staring into the dark too long. Whatever is down there, it isn’t from the Demon King’s army.',
      },
    ],
    chronicleTitle: 'Act I · The Black Bay Wakes',
    chronicleSummary:
      'With Pyra’s death, the iron furnace wall collapsed into steam, and Vesper’s lantern burned solid violet as an unnatural swell rose from Solstice Bay.',
  },
  {
    id: 'act1_thalassa_pre',
    act: 'act1',
    kind: 'pre_boss',
    title: 'Act I Finale',
    subtitle: 'The Drowned Choir',
    vignette: 'drowned_crown',
    lanternTone: 'violet',
    bossPortraitId: 'water',
    enemyName: 'Thalassa',
    lines: [
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'thalassa',
        expression: 'tense',
        text: 'Lady Thalassa... the drowned saint from the old fisherman prayers...',
      },
      {
        speaker: 'enemy',
        name: 'Thalassa',
        portrait: 'thalassa',
        rightPortrait: 'vesper',
        expression: 'neutral',
        text: 'Fishermen always give pretty names to things they are afraid to understand. Look at how proud you are. You broke Valkor on his mountain. You broke Pyra on her wall. And still, you think this whole war came marching up out of the Demon King’s throne room.',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'thalassa',
        expression: 'tense',
        text: 'What are you? You aren’t Blight, and you aren’t Ash. My lantern doesn’t burn like this for Demons.',
      },
      {
        speaker: 'enemy',
        name: 'Thalassa',
        portrait: 'thalassa',
        rightPortrait: 'hero',
        expression: 'neutral',
        text: 'A clever little bird, carrying an old order’s lamp. Tell me, warden: when the hammer splits the floor of the sea, do you blame the iron head, or the hand that swung it? Pelagos was only meant to soften the coast.',
        choices: [
          {
            id: 'a1_thalassa_defy',
            label: 'Save the riddles. Valkor thought he couldn’t lose, and Pyra died in the mud. Let’s see what you’re made of.',
            replyLines: [
              {
                speaker: 'enemy',
                name: 'Thalassa',
                portrait: 'thalassa',
                rightPortrait: 'hero',
                expression: 'smirk',
                text: 'Bold, for someone fighting in the dark. Come test your steel against deep water, then.',
              },
            ],
          },
          {
            id: 'a1_thalassa_lyra',
            label: 'Look at her, Lyra. That isn’t your saint. It’s a liar wearing Pelagos robes. Stay behind me.',
            replyLines: [
              {
                speaker: 'lyra',
                name: 'Sister Lyra',
                portrait: 'lyra',
                rightPortrait: 'hero',
                expression: 'tense',
                text: 'She isn’t ours. Put her down, Vanguard.',
              },
            ],
          },
        ],
      },
    ],
    chronicleTitle: 'Act I · Thalassa of the Black Bay',
    chronicleSummary:
      'Rising from Solstice Bay beneath violet resonance, Thalassa mocked the Demon Generals as mere tools used to soften Pelagos’s coast.',
  },
  {
    id: 'act1_thalassa_post',
    act: 'act1',
    kind: 'post_boss',
    title: 'Act I Finale',
    subtitle: 'The Torn Seam',
    vignette: 'abyss_rift',
    lanternTone: 'violet',
    bossPortraitId: 'water',
    enemyName: 'Malakor',
    lines: [
      {
        speaker: 'enemy',
        name: 'Thalassa',
        portrait: 'thalassa',
        rightPortrait: 'hero',
        expression: 'injured',
        text: 'Sharper than your priests... Still... one drowned voice changes nothing. The envoy already took what lies beneath your piers... Wait until you see what wakes beneath the stone...',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'malakor',
        expression: 'tense',
        text: 'Malakor! Cut off the tower stairs! Don’t let him reach the causeway!',
      },
      {
        speaker: 'malakor',
        name: 'Malakor',
        portrait: 'malakor',
        rightPortrait: 'vesper',
        expression: 'smirk',
        fx: 'flash_violet',
        text: 'You really shouldn’t look so upset. You got everything you marched out of Valenport for. Pelagos is yours! Go patch your fishing boats and tell your Admiral you won the war.',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'malakor',
        expression: 'tense',
        fx: 'shake',
        text: 'What is that? Neither Light nor Darkness tears the air like that!',
      },
      {
        speaker: 'malakor',
        name: 'Malakor',
        portrait: 'malakor',
        rightPortrait: 'hero',
        expression: 'neutral',
        text: 'The Demon King breaks walls loudly. We prefer taking what’s underneath while everyone is watching the fire. Come east to Terravora if you want to keep asking questions.',
        choices: [
          {
            id: 'a1_malakor_threat',
            label: 'Run east all you want, Malakor. We’re crossing that strait, and we’re taking that mask off your face.',
            replyLines: [
              {
                speaker: 'malakor',
                name: 'Malakor',
                portrait: 'malakor',
                rightPortrait: 'hero',
                expression: 'smirk',
                text: 'Mind the sandstone, Vanguard. It crumbles faster than ice.',
              },
            ],
          },
          {
            id: 'a1_malakor_track',
            label: 'Vesper, watch where the sparks drift! Don’t lose his heading!',
            replyLines: [
              {
                speaker: 'vesper',
                name: 'Vesper',
                portrait: 'vesper',
                rightPortrait: 'hero',
                expression: 'tense',
                text: 'The smoke trail’s pulling straight east, toward the canyon coast!',
              },
            ],
          },
        ],
      },
      {
        speaker: 'garrik',
        name: 'Garrik Stonebrow',
        portrait: 'garrik',
        rightPortrait: 'hero',
        expression: 'tense',
        text: 'Terravora. Those are the Sunforge cliffs. Whatever that masked bastard is hunting, it’s in my homeland now.',
      },
    ],
    chronicleTitle: 'Act I · The Torn Seam to Terravora',
    chronicleSummary:
      'Thalassa fell in Solstice Bay, only for Malakor to crush a violet shard atop the lighthouse and vanish eastward through a torn seam toward Terravora.',
  },
  {
    id: 'act1_malakor_escape',
    act: 'act1',
    kind: 'post_boss',
    title: 'The Missing Envoy',
    subtitle: 'Trail Eastward',
    vignette: 'abyss_rift',
    lanternTone: 'violet',
    enemyName: 'Malakor',
    lines: [
      {
        speaker: 'malakor',
        name: 'Malakor',
        portrait: 'malakor',
        rightPortrait: 'hero',
        expression: 'smirk',
        fx: 'flash_violet',
        text: 'Keep your broken harbors. What we need isn’t floating in Pelagos anyway. It’s waiting beneath the red sandstone of Terravora.',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'hero',
        expression: 'tense',
        text: 'He tore straight through the air and left a burn line pointing east across the strait! Whatever he stole from Reef Trade City, he’s taking it straight into Terravora.',
      },
    ],
    chronicleTitle: 'Act I · The Envoy’s Escape',
    chronicleSummary:
      'Cornered during the Pelagos campaign, Malakor tore open a violet seam and fled east across the strait toward Terravora.',
  },
  {
    id: 'act1_epilogue_valenport',
    act: 'act1',
    kind: 'interlude',
    title: 'End of Act I',
    subtitle: 'Return to Valenport Quay',
    vignette: 'storm_wall',
    lanternTone: 'amber',
    lines: [
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'hero',
        expression: 'neutral',
        text: 'Mistwatch is clearing its harbor. Reef Trade City has its counting bells ringing again. By every measure our scouts have, Pelagos is free.',
      },
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'vance',
        expression: 'tense',
        text: 'Then why does it feel like we only kicked open the first door in a dark house?',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'garrik',
        expression: 'neutral',
        text: 'Because two Demon Generals tried to kill each other’s plans, a dead saint rose out of the bay, and a clerk in a white mask punched a hole through thin air and vanished toward Terravora.',
      },
      {
        speaker: 'vesper',
        name: 'Vesper',
        portrait: 'vesper',
        rightPortrait: 'vance',
        expression: 'tense',
        text: 'Whatever Malakor and Thalassa are, they aren’t serving the Demon King. If we tell the council there’s an older shadow hiding behind the invasion, half of them will call us crazy and the rest will panic. Better we hunt Malakor east first, and find hard proof before we bring it home.',
      },
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'hero',
        expression: 'neutral',
        text: 'Agreed. Keep it on this deck until you have answers. Good winds, Vanguard. Bring Pelagos back the truth. And bring my mason back in one piece.',
      },
      {
        speaker: 'garrik',
        name: 'Garrik Stonebrow',
        portrait: 'garrik',
        rightPortrait: 'vance',
        expression: 'smirk',
        text: 'Try burying me in wet Pelagos dirt first, old man.',
        choices: [
          {
            id: 'a1_end_rally',
            label: 'Cast off. We held Valenport, we freed Pelagos, and we won’t stop until whatever is hiding in Terravora is dragged into daylight.',
            replyLines: [
              {
                speaker: 'vesper',
                name: 'Vesper',
                portrait: 'vesper',
                rightPortrait: 'hero',
                expression: 'neutral',
                text: 'Sails are up. Next stop is the canyon shore.',
              },
            ],
          },
          {
            id: 'a1_end_hunt',
            label: 'Eyes east. Malakor thinks buying himself a head start saves him. Let’s catch up.',
            replyLines: [
              {
                speaker: 'rowan',
                name: 'Rowan Hale',
                portrait: 'rowan',
                rightPortrait: 'hero',
                expression: 'smirk',
                text: 'Now you’re talking. Wind’s at our backs.',
              },
            ],
          },
          {
            id: 'a1_end_duty',
            label: 'Keep Valenport standing while we’re gone, Admiral. Make sure what we paid for stays safe.',
            replyLines: [
              {
                speaker: 'vance',
                name: 'Admiral Vance',
                portrait: 'vance',
                rightPortrait: 'hero',
                expression: 'neutral',
                text: 'The Golden Horn won’t fall on my watch. Come back alive, all of you.',
              },
            ],
          },
        ],
      },
    ],
    chronicleTitle: 'End of Act I · Sailing for Terravora',
    chronicleSummary:
      'With Pelagos reclaimed, the crew kept the quiet truth of the masked third faction off the public ledger and set sail across the parted eastern storm toward Terravora.',
  },
];

export const STORY_BATTLE_BARKS: Record<string, BattleBarkDef[]> = {
  'The Siegebreaker': [
    {
      id: 'bark_siege_start',
      speaker: 'vesper',
      name: 'Vesper',
      lanternTone: 'cyan',
      text: 'Hold the sea-chain! Don’t let that black ram reach the towers!',
    },
    {
      id: 'bark_siege_55',
      triggerHpPct: 55,
      speaker: 'boss',
      name: 'The Siegebreaker',
      lanternTone: 'cyan',
      text: 'The last harbor in Pelagos goes dark tonight!',
    },
  ],
  'Valkor, Void-Warden': [
    {
      id: 'bark_valkor_start',
      speaker: 'boss',
      name: 'General Valkor',
      lanternTone: 'cyan',
      text: 'I answer to the Demon King alone! Freeze in the rime!',
    },
    {
      id: 'bark_valkor_55',
      triggerHpPct: 55,
      speaker: 'vesper',
      name: 'Vesper',
      lanternTone: 'violet',
      text: 'Look at the pillars behind him. Those purple cracks aren’t his magic.',
    },
  ],
  'Pyra, Cinder Warlord': [
    {
      id: 'bark_pyra_start',
      speaker: 'boss',
      name: 'General Pyra',
      lanternTone: 'amber',
      text: 'Keep off my furnace wall! You have no idea what you’re waking!',
    },
    {
      id: 'bark_pyra_50',
      triggerHpPct: 50,
      speaker: 'vesper',
      name: 'Vesper',
      lanternTone: 'violet',
      text: 'She isn’t holding us back from Solstice. She’s holding the sea down!',
    },
  ],
  'Malakor, Rift-Mask Envoy': [
    {
      id: 'bark_malakor_55',
      triggerHpPct: 55,
      speaker: 'boss',
      name: 'Malakor',
      lanternTone: 'violet',
      text: 'Mind the depth-charts. The real prize waits in Terravora.',
    },
  ],
  'Thalassa': [
    {
      id: 'bark_thalassa_start',
      speaker: 'vesper',
      name: 'Vesper',
      lanternTone: 'violet',
      text: 'My lantern went dead violet! Watch the black surf!',
    },
    {
      id: 'bark_thalassa_50',
      triggerHpPct: 50,
      speaker: 'boss',
      name: 'Thalassa',
      lanternTone: 'violet',
      text: 'Blame the iron hammer if it comforts you, mortal.',
    },
  ],
};

export function findBattleBarksForUnit(name: string): BattleBarkDef[] {
  const clean = name.trim();
  if (STORY_BATTLE_BARKS[clean]) return STORY_BATTLE_BARKS[clean];
  if (clean.startsWith('Thalassa')) return STORY_BATTLE_BARKS['Thalassa'];
  if (clean.startsWith('Malakor')) return STORY_BATTLE_BARKS['Malakor, Rift-Mask Envoy'];
  if (clean.startsWith('Pyra')) return STORY_BATTLE_BARKS['Pyra, Cinder Warlord'];
  if (clean.startsWith('Valkor')) return STORY_BATTLE_BARKS['Valkor, Void-Warden'];
  return [];
}

export function getHeroStoryText(line: StoryDialogueLine, heroClass: HeroClassId): string {
  if (heroClass === 'mage' && line.mageText) return line.mageText;
  return line.text;
}
