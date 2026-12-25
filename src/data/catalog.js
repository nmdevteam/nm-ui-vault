import SplitRevealText from '../library/text-animations/SplitRevealText.jsx';
import SplitRevealTextCode from '../library/text-animations/SplitRevealText.jsx?raw';
import ScrambleCipherText from '../library/text-animations/ScrambleCipherText.jsx';
import ScrambleCipherTextCode from '../library/text-animations/ScrambleCipherText.jsx?raw';
import GradientWaveText from '../library/text-animations/GradientWaveText.jsx';
import GradientWaveTextCode from '../library/text-animations/GradientWaveText.jsx?raw';
import TypewriterLoopText from '../library/text-animations/TypewriterLoopText.jsx';
import TypewriterLoopTextCode from '../library/text-animations/TypewriterLoopText.jsx?raw';

import AuroraMeshBg from '../library/backgrounds/AuroraMeshBg.jsx';
import AuroraMeshBgCode from '../library/backgrounds/AuroraMeshBg.jsx?raw';
import ConstellationCanvasBg from '../library/backgrounds/ConstellationCanvasBg.jsx';
import ConstellationCanvasBgCode from '../library/backgrounds/ConstellationCanvasBg.jsx?raw';
import PerspectiveGridBg from '../library/backgrounds/PerspectiveGridBg.jsx';
import PerspectiveGridBgCode from '../library/backgrounds/PerspectiveGridBg.jsx?raw';
import OrbitalRingsBg from '../library/backgrounds/OrbitalRingsBg.jsx';
import OrbitalRingsBgCode from '../library/backgrounds/OrbitalRingsBg.jsx?raw';

import TiltPrismCard from '../library/cards-effects/TiltPrismCard.jsx';
import TiltPrismCardCode from '../library/cards-effects/TiltPrismCard.jsx?raw';
import SpotlightBentoCard from '../library/cards-effects/SpotlightBentoCard.jsx';
import SpotlightBentoCardCode from '../library/cards-effects/SpotlightBentoCard.jsx?raw';
import FlipGlassCard from '../library/cards-effects/FlipGlassCard.jsx';
import FlipGlassCardCode from '../library/cards-effects/FlipGlassCard.jsx?raw';
import MetricPulseCard from '../library/cards-effects/MetricPulseCard.jsx';
import MetricPulseCardCode from '../library/cards-effects/MetricPulseCard.jsx?raw';

import MagneticActionButton from '../library/buttons-ui/MagneticActionButton.jsx';
import MagneticActionButtonCode from '../library/buttons-ui/MagneticActionButton.jsx?raw';
import ShimmerPillButton from '../library/buttons-ui/ShimmerPillButton.jsx';
import ShimmerPillButtonCode from '../library/buttons-ui/ShimmerPillButton.jsx?raw';
import KineticToggleSwitch from '../library/buttons-ui/KineticToggleSwitch.jsx';
import KineticToggleSwitchCode from '../library/buttons-ui/KineticToggleSwitch.jsx?raw';
import CommandBadgeGroup from '../library/buttons-ui/CommandBadgeGroup.jsx';
import CommandBadgeGroupCode from '../library/buttons-ui/CommandBadgeGroup.jsx?raw';

import FloatingDockNav from '../library/navigation-layout/FloatingDockNav.jsx';
import FloatingDockNavCode from '../library/navigation-layout/FloatingDockNav.jsx?raw';
import GlassTabBar from '../library/navigation-layout/GlassTabBar.jsx';
import GlassTabBarCode from '../library/navigation-layout/GlassTabBar.jsx?raw';
import ScrollProgressRail from '../library/navigation-layout/ScrollProgressRail.jsx';
import ScrollProgressRailCode from '../library/navigation-layout/ScrollProgressRail.jsx?raw';

import SaasHeroSection from '../library/page-templates/SaasHeroSection.jsx';
import SaasHeroSectionCode from '../library/page-templates/SaasHeroSection.jsx?raw';
import PricingTierMatrix from '../library/page-templates/PricingTierMatrix.jsx';
import PricingTierMatrixCode from '../library/page-templates/PricingTierMatrix.jsx?raw';
import LaunchWaitlistPage from '../library/page-templates/LaunchWaitlistPage.jsx';
import LaunchWaitlistPageCode from '../library/page-templates/LaunchWaitlistPage.jsx?raw';

export const CATEGORIES = [
  { id: 'all', label: 'All Items', folder: 'src/library/', icon: 'bx-grid-alt' },
  { id: 'text-animations', label: 'Text Animations', folder: 'src/library/text-animations/', icon: 'bx-text' },
  { id: 'backgrounds', label: 'Backgrounds', folder: 'src/library/backgrounds/', icon: 'bx-layer' },
  { id: 'cards-effects', label: 'Cards & Effects', folder: 'src/library/cards-effects/', icon: 'bx-credit-card-front' },
  { id: 'buttons-ui', label: 'Buttons & UI', folder: 'src/library/buttons-ui/', icon: 'bx-radio-circle-marked' },
  { id: 'navigation-layout', label: 'Navigation', folder: 'src/library/navigation-layout/', icon: 'bx-compass' },
  { id: 'page-templates', label: 'Page Templates', folder: 'src/library/page-templates/', icon: 'bx-layout' }
];

export const COMPONENTS = [
  {
    id: 'split-reveal-text',
    name: 'SplitRevealText',
    title: 'Split Reveal Headline',
    category: 'text-animations',
    folder: 'src/library/text-animations/SplitRevealText.jsx',
    summary: 'Staggered character-by-character slide reveal with an optional accent word highlight and reduced-motion support.',
    tags: ['text', 'reveal', 'headline', 'hero'],
    component: SplitRevealText,
    code: SplitRevealTextCode,
    usage: `import SplitRevealText from './library/text-animations/SplitRevealText.jsx';\n\n<SplitRevealText text="Build interfaces that move" accentWord="move" accentColor="#38bdf8" staggerMs={28} />`,
    prompt: `Build a single-file React component named SplitRevealText with zero external animation dependencies. Split the input text prop into words and characters, wrap each word with overflow: hidden, and animate every character upward from translateY(115%) with a configurable staggerMs delay. Support highlighting one accentWord in accentColor, include an accessible aria-label on the heading, and disable the animation when prefers-reduced-motion: reduce is active.`
  },
  {
    id: 'scramble-cipher-text',
    name: 'ScrambleCipherText',
    title: 'Scramble Cipher Decode',
    category: 'text-animations',
    folder: 'src/library/text-animations/ScrambleCipherText.jsx',
    summary: 'Terminal-style glyph decode animation triggered on load, hover, click, or Enter key press.',
    tags: ['text', 'scramble', 'cyber', 'interactive'],
    component: ScrambleCipherText,
    code: ScrambleCipherTextCode,
    usage: `import ScrambleCipherText from './library/text-animations/ScrambleCipherText.jsx';\n\n<ScrambleCipherText text="OPEN SOURCE LAB" speedMs={30} />`,
    prompt: `Create a React ScrambleCipherText component using pure JavaScript intervals. Display text in a monospace gradient font, progressively locking in real characters while randomizing remaining letters from an uppercase symbol alphabet. Re-run the decode effect on mouse hover, click, or Enter key press, preserve spaces, clean up timers properly, and respect prefers-reduced-motion.`
  },
  {
    id: 'gradient-wave-text',
    name: 'GradientWaveText',
    title: 'Gradient Wave Display',
    category: 'text-animations',
    folder: 'src/library/text-animations/GradientWaveText.jsx',
    summary: 'Smooth animated cobalt-to-cyan specular text sweep crafted with pure CSS background-clip keyframes.',
    tags: ['text', 'gradient', 'css', 'display'],
    component: GradientWaveText,
    code: GradientWaveTextCode,
    usage: `import GradientWaveText from './library/text-animations/GradientWaveText.jsx';\n\n<GradientWaveText text="Luminous Motion Craft" />`,
    prompt: `Write a minimal single-file React component GradientWaveText that renders a responsive display heading filled with an animated horizontal gradient shifting smoothly between cobalt blue, cyan, ice blue, and indigo. Use background-size: 240%, background-clip: text, zero JS loops, and pause animation under prefers-reduced-motion.`
  },
  {
    id: 'typewriter-loop-text',
    name: 'TypewriterLoopText',
    title: 'Typewriter Loop Phrase',
    category: 'text-animations',
    folder: 'src/library/text-animations/TypewriterLoopText.jsx',
    summary: 'Accessible cycling typewriter phrase rotator with blinking cursor and natural typing/deleting cadence.',
    tags: ['text', 'typewriter', 'loop', 'hero'],
    component: TypewriterLoopText,
    code: TypewriterLoopTextCode,
    usage: `import TypewriterLoopText from './library/text-animations/TypewriterLoopText.jsx';\n\n<TypewriterLoopText prefix="Ship faster with" phrases={['clean React', 'live previews', 'MIT license']} />`,
    prompt: `Build a TypewriterLoopText React component accepting prefix and phrases props. Type one character at a time (~65ms), pause briefly (1.3s), delete faster (~36ms), and cycle continuously with a crisp blinking right-border caret. Mark the dynamic span with aria-live="polite" and immediately show the full phrase if prefers-reduced-motion is enabled.`
  },
  {
    id: 'aurora-mesh-bg',
    name: 'AuroraMeshBg',
    title: 'Aurora Mesh Background',
    category: 'backgrounds',
    folder: 'src/library/backgrounds/AuroraMeshBg.jsx',
    summary: 'Three drifting GPU-composited blurred color orbs creating a calm, atmospheric hero backdrop.',
    tags: ['background', 'aurora', 'gradient', 'css'],
    component: AuroraMeshBg,
    code: AuroraMeshBgCode,
    usage: `import AuroraMeshBg from './library/backgrounds/AuroraMeshBg.jsx';\n\n<AuroraMeshBg title="Aurora Mesh Canvas" subtitle="GPU-accelerated CSS backdrop" />`,
    prompt: `Create an AuroraMeshBg React component using pure CSS blurred rounded orbs on a deep obsidian #070b14 canvas. Drift three orbs (cobalt #2563eb, cyan #06b6d4, indigo #6366f1) along smooth alternate keyframes using transform only (no heavy WebGL). Overlay crisp centered text props and disable motion when reduced-motion is preferred.`
  },
  {
    id: 'constellation-canvas-bg',
    name: 'ConstellationCanvasBg',
    title: 'Constellation Particle Net',
    category: 'backgrounds',
    folder: 'src/library/backgrounds/ConstellationCanvasBg.jsx',
    summary: 'Responsive HTML5 Canvas node network that connects nearby particles and reacts smoothly to pointer movement.',
    tags: ['background', 'canvas', 'particles', 'interactive'],
    component: ConstellationCanvasBg,
    code: ConstellationCanvasBgCode,
    usage: `import ConstellationCanvasBg from './library/backgrounds/ConstellationCanvasBg.jsx';\n\n<ConstellationCanvasBg nodeCount={34} linkDistance={95} label="Interactive Constellation" />`,
    prompt: `Build a responsive ConstellationCanvasBg React component powered by HTML5 2D Canvas and ResizeObserver. Render floating nodes that bounce inside the container, draw distance-faded cyan lines between nearby nodes, and connect nodes near the user cursor. Clean up animation frames, listeners, and observer on unmount.`
  },
  {
    id: 'perspective-grid-bg',
    name: 'PerspectiveGridBg',
    title: 'Perspective Horizon Grid',
    category: 'backgrounds',
    folder: 'src/library/backgrounds/PerspectiveGridBg.jsx',
    summary: 'Infinite scrolling 3D horizon grid rendered strictly with CSS perspective and gradient masks.',
    tags: ['background', 'grid', '3d', 'horizon'],
    component: PerspectiveGridBg,
    code: PerspectiveGridBgCode,
    usage: `import PerspectiveGridBg from './library/backgrounds/PerspectiveGridBg.jsx';\n\n<PerspectiveGridBg title="Perspective Horizon" tag="CSS 3D TRANSFORM" />`,
    prompt: `Create a PerspectiveGridBg React section backdrop using CSS 3D perspective and rotateX(58deg) on a repeating linear-gradient grid plane. Scroll the background position vertically in an infinite smooth loop, fade the top edge into dark #070b14 so it blends seamlessly with hero copy, and respect prefers-reduced-motion.`
  },
  {
    id: 'orbital-rings-bg',
    name: 'OrbitalRingsBg',
    title: 'Orbital Rings Beacon',
    category: 'backgrounds',
    folder: 'src/library/backgrounds/OrbitalRingsBg.jsx',
    summary: 'Three counter-rotating concentric orbital rings with glowing satellite nodes around a brand core.',
    tags: ['background', 'orbit', 'loader', 'brand'],
    component: OrbitalRingsBg,
    code: OrbitalRingsBgCode,
    usage: `import OrbitalRingsBg from './library/backgrounds/OrbitalRingsBg.jsx';\n\n<OrbitalRingsBg centerText="NM" />`,
    prompt: `Build an OrbitalRingsBg React component featuring three concentric translucent circular tracks spinning at different speeds and directions with glowing cyan node dots placed on each ring edge. Anchor a luminous circular core badge in the center showing the centerText prop.`
  },
  {
    id: 'tilt-prism-card',
    name: 'TiltPrismCard',
    title: '3D Tilt Prism Card',
    category: 'cards-effects',
    folder: 'src/library/cards-effects/TiltPrismCard.jsx',
    summary: 'Pointer-responsive 3D perspective card with a live specular radial glare that tracks cursor coordinates.',
    tags: ['card', '3d', 'tilt', 'hover'],
    component: TiltPrismCard,
    code: TiltPrismCardCode,
    usage: `import TiltPrismCard from './library/cards-effects/TiltPrismCard.jsx';\n\n<TiltPrismCard title="3D Tilt Specimen" description="Hover to inspect specular depth." />`,
    prompt: `Write a TiltPrismCard React component with perspective transform rotation calculated from mouse position relative to the card bounding rect (max ±8deg on X and Y axes). Add a smooth radial-gradient glare overlay following the cursor and reset smoothly to flat on mouse leave.`
  },
  {
    id: 'spotlight-bento-card',
    name: 'SpotlightBentoCard',
    title: 'Radial Spotlight Bento Card',
    category: 'cards-effects',
    folder: 'src/library/cards-effects/SpotlightBentoCard.jsx',
    summary: 'Minimal dark bento grid card illuminated by a soft cursor-following cobalt spotlight cone.',
    tags: ['card', 'bento', 'spotlight', 'hover'],
    component: SpotlightBentoCard,
    code: SpotlightBentoCardCode,
    usage: `import SpotlightBentoCard from './library/cards-effects/SpotlightBentoCard.jsx';\n\n<SpotlightBentoCard badge="CURSOR LIGHT" title="Radial Spotlight" description="Pointer illumination for bento grids." />`,
    prompt: `Create a SpotlightBentoCard React component suitable for modern SaaS bento grids. Track mouse coordinates inside the card to project a 220px radial cobalt glow behind the card content while keeping text sharp at z-index 1. Include a small pill badge, heading, and description.`
  },
  {
    id: 'flip-glass-card',
    name: 'FlipGlassCard',
    title: 'Interactive Flip Glass Card',
    category: 'cards-effects',
    folder: 'src/library/cards-effects/FlipGlassCard.jsx',
    summary: 'Keyboard-accessible two-sided 3D flip card to tuck installation notes or details behind a clean face.',
    tags: ['card', 'flip', '3d', 'accessible'],
    component: FlipGlassCard,
    code: FlipGlassCardCode,
    usage: `import FlipGlassCard from './library/cards-effects/FlipGlassCard.jsx';\n\n<FlipGlassCard frontTitle="MIT Spec Card" backTitle="Zero Dependencies" />`,
    prompt: `Build a keyboard-accessible FlipGlassCard React component using CSS preserve-3d and backface-visibility: hidden. Toggle a 180-degree Y-axis flip on click, Enter, or Space, expose aria-pressed state, and let callers customize frontTitle, frontDesc, backTitle, and backDesc props.`
  },
  {
    id: 'metric-pulse-card',
    name: 'MetricPulseCard',
    title: 'Live Metric Pulse Card',
    category: 'cards-effects',
    folder: 'src/library/cards-effects/MetricPulseCard.jsx',
    summary: 'Compact KPI telemetry card featuring a live pulsing beacon and gradient sparkline bar visualization.',
    tags: ['card', 'stats', 'dashboard', 'chart'],
    component: MetricPulseCard,
    code: MetricPulseCardCode,
    usage: `import MetricPulseCard from './library/cards-effects/MetricPulseCard.jsx';\n\n<MetricPulseCard label="Lighthouse Score" value="99 / 100" series={[38, 52, 68, 81, 94, 100]} />`,
    prompt: `Create a MetricPulseCard dashboard KPI widget in React accepting label, value, and a numeric series array (0–100). Show a pulsing cyan "LIVE" indicator, crisp bold metric value in Space Grotesk, and a flexbox sparkline bar chart scaled proportionally to each value.`
  },
  {
    id: 'magnetic-action-button',
    name: 'MagneticActionButton',
    title: 'Magnetic Action Button',
    category: 'buttons-ui',
    folder: 'src/library/buttons-ui/MagneticActionButton.jsx',
    summary: 'Primary CTA button that subtly pulls toward the pointer for tactile physical feedback.',
    tags: ['button', 'magnetic', 'cta', 'interactive'],
    component: MagneticActionButton,
    code: MagneticActionButtonCode,
    usage: `import MagneticActionButton from './library/buttons-ui/MagneticActionButton.jsx';\n\n<MagneticActionButton label="Launch Project" strength={10} onClick={() => {}} />`,
    prompt: `Write a MagneticActionButton React component that shifts smoothly toward the pointer inside its bounding box proportional to the strength prop, then snaps cleanly back to (0, 0) on mouse leave. Style with a cobalt-to-cyan gradient, crisp Boxicon, and subtle elevation glow.`
  },
  {
    id: 'shimmer-pill-button',
    name: 'ShimmerPillButton',
    title: 'Shimmer Sweep Pill Button',
    category: 'buttons-ui',
    folder: 'src/library/buttons-ui/ShimmerPillButton.jsx',
    summary: 'High-contrast dark pill CTA with a diagonal glass sheen sweeping smoothly across the surface.',
    tags: ['button', 'shimmer', 'pill', 'css'],
    component: ShimmerPillButton,
    code: ShimmerPillButtonCode,
    usage: `import ShimmerPillButton from './library/buttons-ui/ShimmerPillButton.jsx';\n\n<ShimmerPillButton label="Explore Components" onClick={() => {}} />`,
    prompt: `Create a ShimmerPillButton React component using a skewed ::before pseudo-element sheen that sweeps periodically from left to right across a dark rounded-full button. Keep the sweep subtle and disable it cleanly under prefers-reduced-motion.`
  },
  {
    id: 'kinetic-toggle-switch',
    name: 'KineticToggleSwitch',
    title: 'Kinetic Spring Toggle',
    category: 'buttons-ui',
    folder: 'src/library/buttons-ui/KineticToggleSwitch.jsx',
    summary: 'Accessible ARIA switch toggle with a springy cubic-bezier thumb transition and active gradient track.',
    tags: ['ui', 'toggle', 'switch', 'accessible'],
    component: KineticToggleSwitch,
    code: KineticToggleSwitchCode,
    usage: `import KineticToggleSwitch from './library/buttons-ui/KineticToggleSwitch.jsx';\n\n<KineticToggleSwitch label="Enable FX" defaultChecked={true} />`,
    prompt: `Build a KineticToggleSwitch React component using role="switch", aria-checked, and an accessible aria-label. Animate the thumb horizontally with an overshoot spring cubic-bezier(0.34, 1.56, 0.64, 1) and transition the track background to a cobalt-cyan gradient when checked.`
  },
  {
    id: 'command-badge-group',
    name: 'CommandBadgeGroup',
    title: 'Keyboard Command Badges',
    category: 'buttons-ui',
    folder: 'src/library/buttons-ui/CommandBadgeGroup.jsx',
    summary: 'Crisp shortcut keycap pills for developer tools, command palettes, and docs headers.',
    tags: ['ui', 'keyboard', 'kbd', 'badge'],
    component: CommandBadgeGroup,
    code: CommandBadgeGroupCode,
    usage: `import CommandBadgeGroup from './library/buttons-ui/CommandBadgeGroup.jsx';\n\n<CommandBadgeGroup items={[{ label: 'Search', key: 'Ctrl K' }, { label: 'Copy', key: 'C' }]} />`,
    prompt: `Create a CommandBadgeGroup React component rendering a responsive row of semantic <kbd> shortcut keycap badges paired with action labels. Use monospace font for keys, subtle cyan border tinting, and flex-wrap for mobile safety.`
  },
  {
    id: 'floating-dock-nav',
    name: 'FloatingDockNav',
    title: 'Floating Glass Dock Nav',
    category: 'navigation-layout',
    folder: 'src/library/navigation-layout/FloatingDockNav.jsx',
    summary: 'Mac-inspired compact glassmorphic icon dock with spring lift hover states and active indicator.',
    tags: ['navigation', 'dock', 'glass', 'icons'],
    component: FloatingDockNav,
    code: FloatingDockNavCode,
    usage: `import FloatingDockNav from './library/navigation-layout/FloatingDockNav.jsx';\n\n<FloatingDockNav />`,
    prompt: `Build a FloatingDockNav React navigation bar using backdrop-filter glassmorphism and Boxicons. Lift hovered icons upward with slight scale spring transition, highlight the active item with a cobalt-cyan gradient fill, and provide accessible aria-label and title attributes on every button.`
  },
  {
    id: 'glass-tab-bar',
    name: 'GlassTabBar',
    title: 'Segmented Glass Tab Bar',
    category: 'navigation-layout',
    folder: 'src/library/navigation-layout/GlassTabBar.jsx',
    summary: 'Accessible ARIA tablist bar switching cleanly between live preview, code, and prompt views.',
    tags: ['navigation', 'tabs', 'aria', 'ui'],
    component: GlassTabBar,
    code: GlassTabBarCode,
    usage: `import GlassTabBar from './library/navigation-layout/GlassTabBar.jsx';\n\n<GlassTabBar tabs={[{ id: 'preview', label: 'Preview', note: 'Live UI' }, { id: 'code', label: 'Code', note: 'JSX source' }]} />`,
    prompt: `Create a GlassTabBar React component implementing proper role="tablist", role="tab", aria-selected, and role="tabpanel" semantics. Style the segmented control container cleanly in dark glass with a cobalt-cyan active pill and compact responsive spacing.`
  },
  {
    id: 'scroll-progress-rail',
    name: 'ScrollProgressRail',
    title: 'Scroll Reading Progress Rail',
    category: 'navigation-layout',
    folder: 'src/library/navigation-layout/ScrollProgressRail.jsx',
    summary: 'Top progress bar tracking container or article scroll percentage in real time.',
    tags: ['navigation', 'scroll', 'progress', 'docs'],
    component: ScrollProgressRail,
    code: ScrollProgressRailCode,
    usage: `import ScrollProgressRail from './library/navigation-layout/ScrollProgressRail.jsx';\n\n<ScrollProgressRail />`,
    prompt: `Build a ScrollProgressRail React component displaying a thin gradient progress bar that fills proportionally from 0% to 100% based on scrollTop divided by scrollable height. Include a crisp monospace percentage readout footer.`
  },
  {
    id: 'saas-hero-section',
    name: 'SaasHeroSection',
    title: 'SaaS Product Hero Template',
    category: 'page-templates',
    folder: 'src/library/page-templates/SaasHeroSection.jsx',
    summary: 'Conversion-focused dark hero section featuring release kicker pill, punchy headline, and dual CTAs.',
    tags: ['template', 'page', 'hero', 'saas'],
    component: SaasHeroSection,
    code: SaasHeroSectionCode,
    usage: `import SaasHeroSection from './library/page-templates/SaasHeroSection.jsx';\n\n<SaasHeroSection badge="V2.0 RELEASE" headline="Launch modern web apps in hours." />`,
    prompt: `Design a responsive SaasHeroSection React template with radial cyan ambient glow over a deep obsidian gradient background. Include a pill kicker badge, high-contrast Space Grotesk headline, concise value subcopy capped at 48ch, and primary + ghost CTA buttons.`
  },
  {
    id: 'pricing-tier-matrix',
    name: 'PricingTierMatrix',
    title: 'Monthly / Annual Pricing Matrix',
    category: 'page-templates',
    folder: 'src/library/page-templates/PricingTierMatrix.jsx',
    summary: 'Responsive 3-tier pricing matrix with interactive billing toggle and highlighted recommended plan.',
    tags: ['template', 'pricing', 'saas', 'grid'],
    component: PricingTierMatrix,
    code: PricingTierMatrixCode,
    usage: `import PricingTierMatrix from './library/page-templates/PricingTierMatrix.jsx';\n\n<PricingTierMatrix />`,
    prompt: `Create a PricingTierMatrix React page block with a Monthly / Annual billing toggle that updates prices dynamically. Display Hobby, Studio (highlighted with cyan border), and Scale tiers inside a responsive CSS grid using auto-fit minmax columns.`
  },
  {
    id: 'launch-waitlist-page',
    name: 'LaunchWaitlistPage',
    title: 'Validated Launch Waitlist Block',
    category: 'page-templates',
    folder: 'src/library/page-templates/LaunchWaitlistPage.jsx',
    summary: 'Clean early-access capture card with client-side email validation, error handling, and success feedback.',
    tags: ['template', 'form', 'waitlist', 'validation'],
    component: LaunchWaitlistPage,
    code: LaunchWaitlistPageCode,
    usage: `import LaunchWaitlistPage from './library/page-templates/LaunchWaitlistPage.jsx';\n\n<LaunchWaitlistPage />`,
    prompt: `Build a LaunchWaitlistPage React signup component with noValidate custom validation checking valid email format. Show accessible role="alert" error feedback on invalid input and role="status" confirmation on valid submission without storing secrets or hitting unsafe endpoints.`
  }
];
