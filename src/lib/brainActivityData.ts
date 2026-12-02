export interface ActivityStage {
  id: string;
  name: string;
  description: string;
  partIds: string[];
}

export interface BrainActivity {
  id: string;
  title: string;
  icon: string;
  category: 'Daily' | 'Entertainment' | 'Cognition' | 'Physical' | 'Emotional & Relaxation';
  description: string;
  partIds: string[];
  stages: ActivityStage[];
  partRoles: Record<string, string>;
  primaryLobes: string[];
  neurotransmitters: string[];
}

export const presetActivities: BrainActivity[] = [
  {
    id: 'reading',
    title: 'Reading a Book',
    icon: 'BookOpen',
    category: 'Cognition',
    description: 'Engages visual recognition of typography, phonological decoding, semantic language parsing, and episodic memory synthesis.',
    primaryLobes: ['Occipital Lobe', 'Temporal Lobe', 'Frontal Lobe', 'Parietal Lobe'],
    neurotransmitters: ['Acetylcholine (Attention & Focus)', 'Glutamate (Memory Formation)'],
    partIds: [
      '1.1.3.1.0.glb', // Primary visual cortex
      '1.1.3.0.0.glb', // Occipital Lobe
      '1.1.4.7.0.glb', // Wernicke's area
      '1.1.1.3.1.glb', // Broca’s area
      '1.1.4.0.0.glb', // Temporal Lobe
      '1.1.2.0.0.glb', // Parietal Lobe
      '1.1.4.3.3.glb', // Hippocampus proper
      '3.4.0.0.0.glb', // Thalamus
      '1.1.1.0.0.glb', // Frontal Lobe
    ],
    stages: [
      {
        id: 'stage_1',
        name: 'Visual Character Ingestion',
        description: 'Retinal signals hit the Primary Visual Cortex to register letters, punctuation, and typographical contours.',
        partIds: ['1.1.3.1.0.glb', '1.1.3.0.0.glb', '3.4.0.0.0.glb']
      },
      {
        id: 'stage_2',
        name: 'Semantic & Phonological Decoding',
        description: 'Wernicke’s Area decodes vocabulary meanings while Broca’s Area coordinates internal subvocal reading narration.',
        partIds: ['1.1.4.7.0.glb', '1.1.1.3.1.glb', '1.1.4.0.0.glb']
      },
      {
        id: 'stage_3',
        name: 'Contextual Integration & Memory Storage',
        description: 'The Parietal Cortex maps narrative spatial context, while the Hippocampus consolidates storylines into working memory.',
        partIds: ['1.1.2.0.0.glb', '1.1.4.3.3.glb', '1.1.1.0.0.glb']
      }
    ],
    partRoles: {
      '1.1.3.1.0.glb': 'Decodes letter glyphs, paragraph spacing, and line scanning.',
      '1.1.3.0.0.glb': 'Processes primary visual input of printed words.',
      '1.1.4.7.0.glb': 'Accesses vocabulary lexicon and extracts contextual meanings.',
      '1.1.1.3.1.glb': 'Coordinates internal monologue and phonological subvocal rehearsal.',
      '1.1.4.0.0.glb': 'Stores long-term semantic associations and language concepts.',
      '1.1.2.0.0.glb': 'Directs spatial attention across words and tracks line progression.',
      '1.1.4.3.3.glb': 'Encodes chapter plotlines and facts into long-term recall.',
      '3.4.0.0.0.glb': 'Gates and relays optic signals from the retina to the visual cortex.',
      '1.1.1.0.0.glb': 'Maintains executive attention and deep narrative comprehension.'
    }
  },
  {
    id: 'watching_movies',
    title: 'Watching Movies & Cinematics',
    icon: 'Tv',
    category: 'Entertainment',
    description: 'Coordinates multi-sensory visual and auditory immersion with intense limbic emotional valuation and empathetic character mirror networks.',
    primaryLobes: ['Occipital Lobe', 'Temporal Lobe', 'Limbic System', 'Frontal Lobe'],
    neurotransmitters: ['Dopamine (Plot Twists & Anticipation)', 'Endorphins (Dramatic Catharsis)', 'Norepinephrine (Suspense)'],
    partIds: [
      '1.1.3.1.0.glb', // Primary visual cortex
      '1.1.3.0.0.glb', // Occipital Lobe
      '1.1.4.6.0.glb', // Primary auditory cortex
      '1.1.4.0.0.glb', // Temporal Lobe
      '1.1.6.5.0.glb', // Amygdala
      '1.1.10.0.0.glb', // Nucleus accumbens
      '4.2.6.0.0.glb', // Superior colliculus
      '4.2.7.0.0.glb', // Inferior colliculus
      '3.4.0.0.0.glb', // Thalamus
      '1.1.1.0.0.glb', // Frontal Lobe
    ],
    stages: [
      {
        id: 'stage_1',
        name: 'Audiovisual Scene Parsing',
        description: 'Visual and auditory cortices capture high-framerate motion, color grading, dialogues, and orchestral film scores.',
        partIds: ['1.1.3.1.0.glb', '1.1.3.0.0.glb', '1.1.4.6.0.glb', '4.2.6.0.0.glb', '4.2.7.0.0.glb', '3.4.0.0.0.glb']
      },
      {
        id: 'stage_2',
        name: 'Emotional Reaction & Tension',
        description: 'The Amygdala and Nucleus Accumbens ignite fear during jump scares, suspense during climaxes, and reward during triumphant moments.',
        partIds: ['1.1.6.5.0.glb', '1.1.10.0.0.glb', '1.1.4.0.0.glb']
      },
      {
        id: 'stage_3',
        name: 'Narrative Theory of Mind',
        description: 'The Prefrontal Cortex evaluates character motivations, plot twists, and moral dilemmas.',
        partIds: ['1.1.1.0.0.glb', '3.4.0.0.0.glb']
      }
    ],
    partRoles: {
      '1.1.3.1.0.glb': 'Detects lighting, camera angles, color grading, and rapid screen motion.',
      '1.1.3.0.0.glb': 'Synthesizes cinematic visual imagery.',
      '1.1.4.6.0.glb': 'Parses dialogue dynamics, sound effects, and orchestral soundtrack nuances.',
      '1.1.4.0.0.glb': 'Interprets actor facial expressions and acoustic tone.',
      '1.1.6.5.0.glb': 'Triggers rapid autonomic fear, empathy, and emotional arousal during intense scenes.',
      '1.1.10.0.0.glb': 'Releases dopamine during rewarding storylines and climactic reveals.',
      '4.2.6.0.0.glb': 'Drives rapid saccadic eye movements to follow on-screen action.',
      '4.2.7.0.0.glb': 'Coordinates acoustic orientation and startle reflexes.',
      '3.4.0.0.0.glb': 'Synchronizes sound and image timings for seamless perception.',
      '1.1.1.0.0.glb': 'Tracks thematic narrative arc and deduces plot implications.'
    }
  },
  {
    id: 'playing_video_games',
    title: 'Playing Video Games',
    icon: 'Gamepad2',
    category: 'Entertainment',
    description: 'Demands peak hand-eye coordination, rapid spatial decision-making, predictive motor planning, and high-frequency dopamine reward loops.',
    primaryLobes: ['Frontal Lobe', 'Parietal Lobe', 'Cerebellum', 'Basal Ganglia'],
    neurotransmitters: ['Dopamine (Rewards, Level-Ups & Kills)', 'Norepinephrine (High-Stakes Arousal)', 'Acetylcholine (Target Tracking)'],
    partIds: [
      '1.1.1.5.1.glb', // Precentral Gyrus (Motor Cortex)
      '1.1.1.4.0.glb', // Premotor Cortex
      '1.1.2.0.0.glb', // Parietal Lobe
      '1.1.2.1.1.glb', // Sensory Cortex
      '1.1.3.1.0.glb', // Primary visual cortex
      '2.1.0.0.0.glb', // Cerebellum
      '2.4.1.4.0.glb', // Dentate nucleus
      '1.1.6.4.1.glb', // Caudate nucleus
      '1.1.6.4.2.1.glb', // Putamen
      '1.1.10.0.0.glb', // Nucleus accumbens
      '4.3.1.0.0.glb', // Locus coeruleus
    ],
    stages: [
      {
        id: 'stage_1',
        name: 'HUD & Threat Detection',
        description: 'Visual Cortex and Parietal Lobe analyze enemy positions, mini-maps, crosshairs, and spatial geometry.',
        partIds: ['1.1.3.1.0.glb', '1.1.2.0.0.glb', '4.3.1.0.0.glb']
      },
      {
        id: 'stage_2',
        name: 'Tactical Choice & Motor Prep',
        description: 'Premotor Cortex and Basal Ganglia calculate keyboard/controller button sequences and movement timing.',
        partIds: ['1.1.1.4.0.glb', '1.1.6.4.1.glb', '1.1.6.4.2.1.glb', '2.4.1.4.0.glb']
      },
      {
        id: 'stage_3',
        name: 'Millisecond Motor Execution & Reward',
        description: 'Motor Cortex drives precise finger micro-adjustments via Cerebellar timing, while Nucleus Accumbens rewards victories.',
        partIds: ['1.1.1.5.1.glb', '1.1.2.1.1.glb', '2.1.0.0.0.glb', '1.1.10.0.0.glb']
      }
    ],
    partRoles: {
      '1.1.1.5.1.glb': 'Dispatches nerve impulses to thumbs and fingers for instant key/button presses.',
      '1.1.1.4.0.glb': 'Pre-programs complex combo sequences and strafe maneuvers.',
      '1.1.2.0.0.glb': 'Maps 3D in-game camera angles, spatial depth, and hitbox locations.',
      '1.1.2.1.1.glb': 'Processes tactile controller vibration feedback and mouse resistance.',
      '1.1.3.1.0.glb': 'Tracks fast 144Hz+ high-speed frame motion and visual enemy indicators.',
      '2.1.0.0.0.glb': 'Calibrates sub-millisecond mouse aim precision and motor trajectory.',
      '2.4.1.4.0.glb': 'Calculates predictive corrections for recoil and joystick deadzones.',
      '1.1.6.4.1.glb': 'Automates habitual movement macros and learned gameplay patterns.',
      '1.1.6.4.2.1.glb': 'Executes muscle memory routines under pressure.',
      '1.1.10.0.0.glb': 'Surges with dopamine upon completing objectives, victories, or rare drops.',
      '4.3.1.0.0.glb': 'Maintains razor-sharp adrenaline arousal and alertness.'
    }
  },
  {
    id: 'sports_exercise',
    title: 'Sports & Physical Exercise',
    icon: 'Dumbbell',
    category: 'Physical',
    description: 'Requires full-body somatomotor orchestration, vestibular balance equilibrium, cerebellar trajectory calibration, and autonomic cardiorespiratory regulation.',
    primaryLobes: ['Motor Cortex', 'Cerebellum', 'Brainstem', 'Basal Ganglia'],
    neurotransmitters: ['Epinephrine (Cardiovascular Drive)', 'Endorphins ("Runner’s High")', 'Dopamine (Motor Vigor)'],
    partIds: [
      '1.1.1.5.1.glb', // Precentral Gyrus (Motor Cortex)
      '1.1.1.4.0.glb', // Premotor Cortex
      '1.1.2.1.1.glb', // Sensory Cortex (Proprioception)
      '2.1.0.0.0.glb', // Cerebellum
      '2.3.0.0.0.glb', // Vermis
      '2.4.1.1.0.glb', // Fastigial nucleus
      '1.1.6.4.2.1.glb', // Putamen
      '1.1.6.4.2.2.glb', // Globus pallidus
      '4.1.0.0.0.glb', // Medulla oblongata
      '4.3.0.0.0.glb', // Brain stem : Pons
      '3.2.0.0.0.glb', // Hypothalamus
    ],
    stages: [
      {
        id: 'stage_1',
        name: 'Kinematic Movement Formulation',
        description: 'Premotor Cortex and Basal Ganglia synthesize athletic motor programs (running stride, ball strike, jump).',
        partIds: ['1.1.1.4.0.glb', '1.1.6.4.2.1.glb', '1.1.6.4.2.2.glb']
      },
      {
        id: 'stage_2',
        name: 'Full-Body Contraction & Proprioception',
        description: 'Motor Cortex contracts skeletal muscles while Sensory Cortex monitors muscle spindle tension and joint angles.',
        partIds: ['1.1.1.5.1.glb', '1.1.2.1.1.glb', '2.1.0.0.0.glb']
      },
      {
        id: 'stage_3',
        name: 'Dynamic Balance & Autonomic Drive',
        description: 'Cerebellar Vermis prevents falls, while the Medulla surges heart rate, oxygen uptake, and vascular blood pressure.',
        partIds: ['2.3.0.0.0.glb', '2.4.1.1.0.glb', '4.1.0.0.0.glb', '4.3.0.0.0.glb', '3.2.0.0.0.glb']
      }
    ],
    partRoles: {
      '1.1.1.5.1.glb': 'Transmits electrical motor commands down the corticospinal tract to working muscles.',
      '1.1.1.4.0.glb': 'Coordinates body posture, momentum transfer, and stance anticipation.',
      '1.1.2.1.1.glb': 'Receives sensory feedback on joint flexion, foot strike impact, and strain.',
      '2.1.0.0.0.glb': 'Fine-tunes agility, acceleration velocity, and muscular coordination.',
      '2.3.0.0.0.glb': 'Regulates core balance, head orientation, and gait stability.',
      '2.4.1.1.0.glb': 'Integrates vestibular signals from the inner ear for equilibrium.',
      '1.1.6.4.2.1.glb': 'Manages smooth continuous repetitive movement rhythms.',
      '1.1.6.4.2.2.glb': 'Prevents unwanted muscle tremor and modulates force magnitude.',
      '4.1.0.0.0.glb': 'Directs rapid cardiorespiratory acceleration to supply muscle oxygen.',
      '4.3.0.0.0.glb': 'Relays respiratory rhythm signals and connects descending motor tracts.',
      '3.2.0.0.0.glb': 'Regulates internal body temperature, sweat gland activation, and hydration.'
    }
  },
  {
    id: 'listening_to_music',
    title: 'Listening to & Playing Music',
    icon: 'Volume2',
    category: 'Entertainment',
    description: 'Activates tonotopic pitch processing, rhythmic synchronization across motor and cerebellar networks, and goosebumps-inducing reward cascades.',
    primaryLobes: ['Temporal Lobe', 'Cerebellum', 'Limbic System', 'Frontal Lobe'],
    neurotransmitters: ['Dopamine (Musical Chills / Cadence)', 'Oxytocin (Social Harmony)', 'Endorphins'],
    partIds: [
      '1.1.4.6.0.glb', // Primary auditory cortex
      '1.1.4.0.0.glb', // Temporal Lobe
      '2.1.0.0.0.glb', // Cerebellum
      '1.1.1.4.0.glb', // Premotor Cortex
      '1.1.6.5.0.glb', // Amygdala
      '1.1.10.0.0.glb', // Nucleus accumbens
      '1.1.5.1.0.glb', // Corpus Callosum
      '3.4.0.0.0.glb', // Thalamus
    ],
    stages: [
      {
        id: 'stage_1',
        name: 'Acoustic Frequency & Harmonic Analysis',
        description: 'Auditory cortex decomposes sound waves into timbres, chords, bass frequencies, and overtone series.',
        partIds: ['1.1.4.6.0.glb', '1.1.4.0.0.glb', '3.4.0.0.0.glb']
      },
      {
        id: 'stage_2',
        name: 'Rhythmic Entrainment & Beat Sync',
        description: 'Cerebellum and Premotor Cortex anticipate tempo changes, inciting involuntary foot tapping and head bobbing.',
        partIds: ['2.1.0.0.0.glb', '1.1.1.4.0.glb']
      },
      {
        id: 'stage_3',
        name: 'Harmonic Expectation & Dopamine Release',
        description: 'Resolution of musical tension floods the Nucleus Accumbens and Amygdala, producing emotional chills (frisson).',
        partIds: ['1.1.10.0.0.glb', '1.1.6.5.0.glb', '1.1.5.1.0.glb']
      }
    ],
    partRoles: {
      '1.1.4.6.0.glb': 'Maps sonic frequency spectrums, key signatures, and stereo sound separation.',
      '1.1.4.0.0.glb': 'Recognizes melodic patterns, familiar lyrics, and instruments.',
      '2.1.0.0.0.glb': 'Tracks temporal meter, syncopation, and micro-timing of the groove.',
      '1.1.1.4.0.glb': 'Primes motor systems to dance or perform instruments to the rhythm.',
      '1.1.6.5.0.glb': 'Extracts nostalgia, melancholy, or intense euphoria from harmony.',
      '1.1.10.0.0.glb': 'Surges with dopamine during harmonic drops and musical resolutions.',
      '1.1.5.1.0.glb': 'Facilitates interhemispheric dialogue between analytical and emotional hemispheres.',
      '3.4.0.0.0.glb': 'Relays cochlear auditory signals from the midbrain to cortex.'
    }
  },
  {
    id: 'meditation_mindfulness',
    title: 'Meditation & Mindfulness',
    icon: 'Sparkles',
    category: 'Emotional & Relaxation',
    description: 'Induces alpha and theta brainwave coherence, quiets default mode chatter, strengthens insular interoception, and dampens amygdala reactivity.',
    primaryLobes: ['Frontal Lobe', 'Limbic System', 'Brainstem'],
    neurotransmitters: ['GABA (Deep Neural Calming)', 'Serotonin (Emotional Serenity)', 'Melatonin'],
    partIds: [
      '1.1.1.0.0.glb', // Frontal Lobe / Prefrontal
      '1.1.6.5.0.glb', // Amygdala (downregulated)
      '1.1.4.3.3.glb', // Hippocampus proper
      '4.5.0.0.0.glb', // Raphe nuclei
      '3.1.1.0.0.glb', // Pineal gland
      '4.1.0.0.0.glb', // Medulla oblongata
      '4.3.0.0.0.glb', // Brain stem : Pons
      '3.4.0.0.0.glb', // Thalamus
    ],
    stages: [
      {
        id: 'stage_1',
        name: 'Anchoring Attention & Breath Focus',
        description: 'Prefrontal cortex stabilizes focus onto respiration cycles, suppressing wandering thoughts.',
        partIds: ['1.1.1.0.0.glb', '3.4.0.0.0.glb']
      },
      {
        id: 'stage_2',
        name: 'Parasympathetic Nervous Activation',
        description: 'The Medulla and Pons slow respiration and heart rate, prompting deep physiological relaxation.',
        partIds: ['4.1.0.0.0.glb', '4.3.0.0.0.glb']
      },
      {
        id: 'stage_3',
        name: 'Amygdala Quelling & Serotonin Influx',
        description: 'Emotional fear centers quiet down as the Raphe Nuclei distribute stabilizing serotonin across the cortex.',
        partIds: ['1.1.6.5.0.glb', '4.5.0.0.0.glb', '1.1.4.3.3.glb', '3.1.1.0.0.glb']
      }
    ],
    partRoles: {
      '1.1.1.0.0.glb': 'Exerts meta-cognitive awareness and returns attention to the present moment.',
      '1.1.6.5.0.glb': 'Undergoes down-regulated synaptic activity, soothing stress and anxiety loops.',
      '1.1.4.3.3.glb': 'Fosters neuroplasticity and emotional resilience through mindful presence.',
      '4.5.0.0.0.glb': 'Synthesizes and secretes serotonin to foster tranquil mood states.',
      '3.1.1.0.0.glb': 'Harmonizes circadian rhythm and prepares calm systemic recovery.',
      '4.1.0.0.0.glb': 'Shifts vagal tone to reduce resting blood pressure and slow cardiac rate.',
      '4.3.0.0.0.glb': 'Supports smooth, diaphragmatic autonomic breathing patterns.',
      '3.4.0.0.0.glb': 'Filters extraneous ambient sensory distractions.'
    }
  },
  {
    id: 'math_logic_puzzles',
    title: 'Solving Complex Math & Logic',
    icon: 'Sliders',
    category: 'Cognition',
    description: 'Rallies the frontoparietal central executive network for abstract spatial-numerical representation, working memory holding, and deductive calculation.',
    primaryLobes: ['Parietal Lobe', 'Frontal Lobe', 'Thalamus'],
    neurotransmitters: ['Norepinephrine (Cognitive Effort)', 'Acetylcholine (Working Memory Holding)'],
    partIds: [
      '1.1.2.0.0.glb', // Parietal Lobe (Intraparietal Sulcus area)
      '1.1.1.0.0.glb', // Frontal Lobe / Dorsolateral Prefrontal
      '1.1.5.1.0.glb', // Corpus Callosum
      '1.1.6.4.1.glb', // Caudate nucleus
      '3.4.4.0.0.glb', // Dorsomedial nucleus
      '3.4.0.0.0.glb', // Thalamus
    ],
    stages: [
      {
        id: 'stage_1',
        name: 'Symbolic & Spatial Mental Modeling',
        description: 'Parietal Lobe translates algebraic formulas, numbers, and geometric variables into mental objects.',
        partIds: ['1.1.2.0.0.glb', '3.4.0.0.0.glb']
      },
      {
        id: 'stage_2',
        name: 'Working Memory Arithmetic Loop',
        description: 'Dorsolateral Prefrontal Cortex and Caudate hold multiple computational sub-steps in working memory.',
        partIds: ['1.1.1.0.0.glb', '1.1.6.4.1.glb', '3.4.4.0.0.glb']
      },
      {
        id: 'stage_3',
        name: 'Deductive Verification & Insight',
        description: 'Corpus Callosum coordinates inter-hemispheric checks to verify logic consistency and confirm solutions.',
        partIds: ['1.1.5.1.0.glb', '1.1.1.0.0.glb']
      }
    ],
    partRoles: {
      '1.1.2.0.0.glb': 'Serves as the internal mental number line and calculates geometric proofs.',
      '1.1.1.0.0.glb': 'Applies formal logical rules, manages working memory stacks, and prevents erroneous guesses.',
      '1.1.5.1.0.glb': 'Facilitates fast cross-hemisphere transfers of verbal logic and visual-spatial intuition.',
      '1.1.6.4.1.glb': 'Executes algorithmic procedural sequences and rule-based calculations.',
      '3.4.4.0.0.glb': 'Mediates focused cognitive communication between prefrontal networks.',
      '3.4.0.0.0.glb': 'Coordinates sensory input routing and focused attentional gating.'
    }
  },
  {
    id: 'conversation_speech',
    title: 'Social Conversation & Public Speaking',
    icon: 'MessageSquare',
    category: 'Daily',
    description: 'Requires rapid real-time phonetic vocal articulation, social theory-of-mind mentalizing, semantic syntax assembly, and acoustic feedback loops.',
    primaryLobes: ['Frontal Lobe', 'Temporal Lobe', 'Parietal Lobe', 'Cerebellum'],
    neurotransmitters: ['Oxytocin (Social Bonding)', 'Dopamine (Social Engagement)'],
    partIds: [
      '1.1.1.3.1.glb', // Broca’s area
      '1.1.4.7.0.glb', // Wernicke's area
      '1.1.1.5.1.glb', // Motor Cortex (Vocal Tract / Face)
      '1.1.4.6.0.glb', // Primary auditory cortex
      '1.1.1.0.0.glb', // Frontal Lobe
      '2.1.0.0.0.glb', // Cerebellum
      '1.1.6.5.0.glb', // Amygdala
    ],
    stages: [
      {
        id: 'stage_1',
        name: 'Auditory Intake & Semantic Decoding',
        description: 'Auditory cortex and Wernicke’s Area decode incoming phrases and extract nuanced social meanings.',
        partIds: ['1.1.4.6.0.glb', '1.1.4.7.0.glb']
      },
      {
        id: 'stage_2',
        name: 'Response Formulation & Grammatical Assembly',
        description: 'Prefrontal cortex models the listener’s perspective while Broca’s Area structures spoken grammar.',
        partIds: ['1.1.1.0.0.glb', '1.1.1.3.1.glb', '1.1.6.5.0.glb']
      },
      {
        id: 'stage_3',
        name: 'Vocal Motor Articulation & Real-time Pitch Control',
        description: 'Motor cortex activates 100+ vocal, tongue, and diaphragm muscles with cerebellar timing.',
        partIds: ['1.1.1.5.1.glb', '2.1.0.0.0.glb']
      }
    ],
    partRoles: {
      '1.1.1.3.1.glb': 'Compiles phrases into motor speech plans and structures linguistic grammar.',
      '1.1.4.7.0.glb': 'Decodes conversational semantics, nuances, and vocabulary comprehension.',
      '1.1.1.5.1.glb': 'Drives vocal cords, lips, larynx, and tongue for clear verbal articulation.',
      '1.1.4.6.0.glb': 'Listens to one’s own speech and conversational partner voice pitch.',
      '1.1.1.0.0.glb': 'Navigates social etiquette, empathy, humor, and conversation strategy.',
      '2.1.0.0.0.glb': 'Calibrates speech cadence, inflection rhythm, and fluid syllables.',
      '1.1.6.5.0.glb': 'Processes vocal tone emotion, warmth, and social rapport.'
    }
  },
  {
    id: 'culinary_tasting',
    title: 'Cooking & Tasting Gourmet Food',
    icon: 'Utensils',
    category: 'Daily',
    description: 'Fuses chemical olfaction, gustatory taste bud processing, manual chef knife motor skills, and hedonic reward evaluation.',
    primaryLobes: ['Temporal Lobe', 'Frontal Lobe', 'Sensory Cortex', 'Basal Ganglia'],
    neurotransmitters: ['Dopamine (Appetite & Flavor Satisfaction)', 'Endorphins (Hedonic Savoring)'],
    partIds: [
      '1.1.4.5.1.glb', // Olfactory bulb
      '1.1.4.5.0.glb', // Olfactory tract
      '3.4.6.0.0.glb', // Ventral posteromedial nucleus (Taste)
      '1.1.2.1.1.glb', // Sensory Cortex (Mouth texture & temperature)
      '1.1.10.0.0.glb', // Nucleus accumbens
      '3.2.0.0.0.glb', // Hypothalamus
      '1.1.1.5.1.glb', // Motor Cortex (Culinary prep)
    ],
    stages: [
      {
        id: 'stage_1',
        name: 'Olfactory Aroma & Culinary Motor Prep',
        description: 'Olfactory bulb registers volatile scent molecules while Motor Cortex chops, stirs, and sautes ingredients.',
        partIds: ['1.1.4.5.1.glb', '1.1.4.5.0.glb', '1.1.1.5.1.glb']
      },
      {
        id: 'stage_2',
        name: 'Gustatory & Oral Texture Fusion',
        description: 'Taste buds transmit sweet, umami, sour, and salty signals via Thalamus, merged with oral mouthfeel.',
        partIds: ['3.4.6.0.0.glb', '1.1.2.1.1.glb']
      },
      {
        id: 'stage_3',
        name: 'Hedonic Satiety & Reward Cascade',
        description: 'The Nucleus Accumbens and Hypothalamus signal culinary pleasure, appetite fulfillment, and contentment.',
        partIds: ['1.1.10.0.0.glb', '3.2.0.0.0.glb']
      }
    ],
    partRoles: {
      '1.1.4.5.1.glb': 'Detects subtle volatile food aromas and cooking spices.',
      '1.1.4.5.0.glb': 'Channels scent signals directly into memory and flavor centers.',
      '3.4.6.0.0.glb': 'Relays gustatory taste perception (sweet, salty, sour, bitter, umami).',
      '1.1.2.1.1.glb': 'Assesses mouthfeel, crunchiness, viscosity, and hot/cold dish temperatures.',
      '1.1.10.0.0.glb': 'Floods with dopamine upon savoring delicious flavor combinations.',
      '3.2.0.0.0.glb': 'Monitors metabolic satiety, hunger hormones, and nutritional satisfaction.',
      '1.1.1.5.1.glb': 'Executes precise knife skills, seasoning pinches, and cooking motions.'
    }
  },
  {
    id: 'rem_sleep_dreaming',
    title: 'REM Sleep & Vivid Dreaming',
    icon: 'Moon',
    category: 'Emotional & Relaxation',
    description: 'Characterized by high-voltage visual cortex hallucinations, uninhibited limbic emotional narratives, motor paralysis via the pons, and hippocampal memory sorting.',
    primaryLobes: ['Occipital Lobe', 'Limbic System', 'Brainstem', 'Temporal Lobe'],
    neurotransmitters: ['Acetylcholine (Cortical Dream Generation)', 'Serotonin & Norepinephrine (Inhibited)', 'GABA (Muscle Atonia)'],
    partIds: [
      '1.1.3.0.0.glb', // Occipital Lobe
      '1.1.6.5.0.glb', // Amygdala
      '1.1.4.3.3.glb', // Hippocampus proper
      '4.3.0.0.0.glb', // Brain stem : Pons (initiates REM)
      '3.1.1.0.0.glb', // Pineal gland
      '3.2.0.0.0.glb', // Hypothalamus
      '3.4.0.0.0.glb', // Thalamus (PGO spikes)
    ],
    stages: [
      {
        id: 'stage_1',
        name: 'Pons Activation & Motor Muscle Paralysis',
        description: 'The Pons initiates REM and shuts down spinal motor output (atonia) so dreams are not acted out physically.',
        partIds: ['4.3.0.0.0.glb', '3.2.0.0.0.glb']
      },
      {
        id: 'stage_2',
        name: 'Internal Visual & Emotional Hallucination',
        description: 'PGO waves stimulate Occipital and Amygdalar networks, generating vivid surreal scenes with deep emotional stakes.',
        partIds: ['1.1.3.0.0.glb', '1.1.6.5.0.glb', '3.4.0.0.0.glb']
      },
      {
        id: 'stage_3',
        name: 'Hippocampal Memory Replay & Consolidation',
        description: 'Hippocampus replays daytime experiences, weaving memories into long-term associative storage.',
        partIds: ['1.1.4.3.3.glb', '3.1.1.0.0.glb']
      }
    ],
    partRoles: {
      '1.1.3.0.0.glb': 'Constructs vivid visual scenery and dreamscapes internally without retinal input.',
      '1.1.6.5.0.glb': 'Imbues dreams with primal emotional themes (flying euphoria, mystery, fear).',
      '1.1.4.3.3.glb': 'Replays and re-organizes synaptic daytime memory traces.',
      '4.3.0.0.0.glb': 'Acts as the master REM switch and blocks voluntary muscle movement during sleep.',
      '3.1.1.0.0.glb': 'Maintains nocturnal melatonin circulation throughout the sleep cycle.',
      '3.2.0.0.0.glb': 'Coordinates sleep homeostasis and body temperature drops.',
      '3.4.0.0.0.glb': 'Generates PGO wave spikes that ignite dream episodes.'
    }
  }
];

// Predictive algorithm for any custom user prompt
export function predictBrainActivity(userInput: string): BrainActivity {
  const query = userInput.toLowerCase().trim();

  // Find direct preset match if available
  const existing = presetActivities.find(a => 
    a.title.toLowerCase().includes(query) || 
    a.id.toLowerCase().includes(query) ||
    query.includes(a.id)
  );
  if (existing) return existing;

  // Domain keyword analysis
  const hasVisual = /look|watch|see|paint|art|draw|visual|movie|screen|read|film|drive|photo|vr|game/i.test(query);
  const hasAudio = /listen|hear|music|song|sing|audio|podcast|talk|speak|voice|sound|instrument|guitar|piano/i.test(query);
  const hasMotor = /run|sport|play|jump|swim|dance|drive|cook|type|write|lift|gym|workout|climb|box|fight|kick|throw|game/i.test(query);
  const hasLanguage = /read|write|speak|talk|chat|language|code|program|poem|story|translate|debate/i.test(query);
  const hasEmotion = /love|fear|scary|horror|cry|laugh|relax|meditat|zen|calm|stress|angry|excited|thrill|date/i.test(query);
  const hasMemory = /learn|study|exam|history|remember|puzzle|chess|math|strategy|solve|navigate|map/i.test(query);
  const hasSmellTaste = /eat|food|cook|taste|bake|wine|coffee|drink|flavor|smell|aroma|dinner/i.test(query);
  const hasBalance = /climb|skate|surf|ski|gymnastics|yoga|balance|bike|ride|dance/i.test(query);

  const activePartsSet = new Set<string>();
  const partRoles: Record<string, string> = {};
  const primaryLobesSet = new Set<string>();
  const neurotransmittersSet = new Set<string>();

  // Always include central relay
  activePartsSet.add('3.4.0.0.0.glb');
  partRoles['3.4.0.0.0.glb'] = 'Coordinates multi-sensory relay and attentional gating for this activity.';

  if (hasVisual) {
    activePartsSet.add('1.1.3.1.0.glb');
    activePartsSet.add('1.1.3.0.0.glb');
    partRoles['1.1.3.1.0.glb'] = 'Primary visual recognition and feature extraction.';
    partRoles['1.1.3.0.0.glb'] = 'Processes visual spatial patterns and scenes.';
    primaryLobesSet.add('Occipital Lobe');
  }

  if (hasAudio) {
    activePartsSet.add('1.1.4.6.0.glb');
    activePartsSet.add('1.1.4.0.0.glb');
    partRoles['1.1.4.6.0.glb'] = 'Processes sound frequencies, acoustic timbre, and pitch.';
    partRoles['1.1.4.0.0.glb'] = 'Recognizes auditory patterns and environmental sounds.';
    primaryLobesSet.add('Temporal Lobe');
  }

  if (hasMotor) {
    activePartsSet.add('1.1.1.5.1.glb');
    activePartsSet.add('1.1.1.4.0.glb');
    activePartsSet.add('1.1.2.1.1.glb');
    activePartsSet.add('2.1.0.0.0.glb');
    activePartsSet.add('1.1.6.4.2.1.glb');
    partRoles['1.1.1.5.1.glb'] = 'Sends voluntary motor commands to required muscle groups.';
    partRoles['1.1.1.4.0.glb'] = 'Prepares motor sequences and postural adjustments.';
    partRoles['1.1.2.1.1.glb'] = 'Gathers somatosensory feedback and proprioceptive cues.';
    partRoles['2.1.0.0.0.glb'] = 'Calibrates movement precision, error correction, and timing.';
    partRoles['1.1.6.4.2.1.glb'] = 'Automates fluid physical movement patterns.';
    primaryLobesSet.add('Motor Cortex');
    primaryLobesSet.add('Cerebellum');
    neurotransmittersSet.add('Dopamine (Motor Vigor)');
  }

  if (hasLanguage) {
    activePartsSet.add('1.1.1.3.1.glb');
    activePartsSet.add('1.1.4.7.0.glb');
    partRoles['1.1.1.3.1.glb'] = 'Assembles linguistic grammar, code syntax, and articulation.';
    partRoles['1.1.4.7.0.glb'] = 'Decodes semantic concepts, vocabulary, and meaning.';
    primaryLobesSet.add('Frontal Lobe');
    primaryLobesSet.add('Temporal Lobe');
    neurotransmittersSet.add('Acetylcholine (Focus & Working Memory)');
  }

  if (hasEmotion) {
    activePartsSet.add('1.1.6.5.0.glb');
    activePartsSet.add('1.1.10.0.0.glb');
    partRoles['1.1.6.5.0.glb'] = 'Monitors emotional significance, threat, and arousal levels.';
    partRoles['1.1.10.0.0.glb'] = 'Mediates motivational drive and reward anticipation.';
    primaryLobesSet.add('Limbic System');
    neurotransmittersSet.add('Dopamine (Reward)');
    neurotransmittersSet.add('Serotonin (Mood)');
  }

  if (hasMemory || query.length > 0) {
    activePartsSet.add('1.1.1.0.0.glb');
    activePartsSet.add('1.1.4.3.3.glb');
    partRoles['1.1.1.0.0.glb'] = 'Guides executive planning, goal prioritization, and strategic focus.';
    partRoles['1.1.4.3.3.glb'] = 'Recalls stored experiences and encodes newly learned information.';
    primaryLobesSet.add('Frontal Lobe');
    neurotransmittersSet.add('Glutamate (Synaptic Plasticity)');
  }

  if (hasBalance) {
    activePartsSet.add('2.3.0.0.0.glb');
    activePartsSet.add('2.4.1.1.0.glb');
    partRoles['2.3.0.0.0.glb'] = 'Maintains postural alignment and core equilibrium.';
    partRoles['2.4.1.1.0.glb'] = 'Integrates vestibular balance signals.';
  }

  if (hasSmellTaste) {
    activePartsSet.add('1.1.4.5.1.glb');
    activePartsSet.add('1.1.4.5.0.glb');
    activePartsSet.add('3.4.6.0.0.glb');
    activePartsSet.add('3.2.0.0.0.glb');
    partRoles['1.1.4.5.1.glb'] = 'Detects flavor scent chemistry.';
    partRoles['1.1.4.5.0.glb'] = 'Channels olfaction to memory pathways.';
    partRoles['3.4.6.0.0.glb'] = 'Relays taste signals to gustatory networks.';
    partRoles['3.2.0.0.0.glb'] = 'Monitors autonomic metabolic drives.';
  }

  const partIds = Array.from(activePartsSet);
  if (primaryLobesSet.size === 0) {
    primaryLobesSet.add('Frontal Lobe');
    primaryLobesSet.add('Parietal Lobe');
  }
  if (neurotransmittersSet.size === 0) {
    neurotransmittersSet.add('Dopamine (Attention & Engagement)');
    neurotransmittersSet.add('Acetylcholine (Cognitive Processing)');
  }

  // Construct sequential stages
  const stage1Parts = partIds.filter(id => id.startsWith('1.1.3.') || id.startsWith('1.1.4.6') || id.startsWith('1.1.4.5') || id.startsWith('3.4.'));
  const stage2Parts = partIds.filter(id => id.startsWith('1.1.1.0') || id.startsWith('1.1.4.7') || id.startsWith('1.1.2.0') || id.startsWith('1.1.4.3') || id.startsWith('1.1.6.5'));
  const stage3Parts = partIds.filter(id => id.startsWith('1.1.1.5') || id.startsWith('1.1.1.4') || id.startsWith('2.') || id.startsWith('1.1.10') || id.startsWith('4.'));

  const formattedTitle = userInput.charAt(0).toUpperCase() + userInput.slice(1);

  return {
    id: `custom_${Date.now()}`,
    title: formattedTitle,
    icon: 'Sparkles',
    category: hasMotor ? 'Physical' : hasLanguage || hasMemory ? 'Cognition' : hasEmotion ? 'Emotional & Relaxation' : 'Daily',
    description: `Predicted neuroanatomical activation map for "${userInput}", engaging coordinated sensory ingestion, frontoparietal cognitive processing, and cerebellar motor loops.`,
    partIds,
    stages: [
      {
        id: 'pred_stage_1',
        name: 'Sensory Ingestion & Attentional Gating',
        description: 'The brain receives incoming environmental and task cues, routed through thalamic and primary sensory cortices.',
        partIds: stage1Parts.length > 0 ? stage1Parts : partIds.slice(0, Math.ceil(partIds.length / 3))
      },
      {
        id: 'pred_stage_2',
        name: 'Executive Synthesis & Memory Retrieval',
        description: 'Prefrontal and limbic networks evaluate task parameters, retrieve past experiences, and formulate strategies.',
        partIds: stage2Parts.length > 0 ? stage2Parts : partIds.slice(Math.floor(partIds.length / 3), Math.ceil((2 * partIds.length) / 3))
      },
      {
        id: 'pred_stage_3',
        name: 'Execution, Motor Calibration & Reward',
        description: 'Motor cortices, basal ganglia, and cerebellar circuits execute task actions with millisecond precision.',
        partIds: stage3Parts.length > 0 ? stage3Parts : partIds.slice(Math.floor((2 * partIds.length) / 3))
      }
    ],
    partRoles,
    primaryLobes: Array.from(primaryLobesSet),
    neurotransmitters: Array.from(neurotransmittersSet)
  };
}
