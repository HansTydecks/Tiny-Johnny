/** Texte der Bedienoberfläche (Deutsch/Englisch). */
import { t, type I18n } from './zoom';

export const OVERVIEW = 0.47;
export const STOPS = [
  { id: 'board', span: OVERVIEW, name: t('Platine', 'Board') },
  { id: 'cpu.die', span: 0.008, name: t('Chip', 'Die') },
  { id: 'cpu.core', span: 0.001, name: t('Kern', 'Core') },
  { id: 'cpu.metal', span: 1e-5, name: t('Leitungen', 'Wiring') },
  { id: 'cpu.gates', span: 4e-7, name: t('FinFET', 'FinFET') },
  { id: 'cpu.gaa', span: 1e-7, name: t('Nanosheets', 'Nanosheets') },
  { id: 'cpu.atoms', span: 5e-9, name: t('Kristall', 'Crystal') },
  { id: 'cpu.atoms', span: 8e-10, name: t('Atom', 'Atom') },
];

export const UI = {
  inspect: t('CPU · Sichtfeld wählen', 'CPU · Select field of view'),
  sources: t('Modell & Quellen', 'Model & sources'),
  pause: t('Anhalten', 'Pause'),
  labels: t('Beschriftungen', 'Labels'),
  close: t('Schließen', 'Close'),
  loading: t('Mainboard wird gebaut …', 'Building the motherboard …'),
  noWebgl: t('Dein Browser unterstützt kein WebGL 2 – ohne das lässt sich die 3D-Ansicht leider nicht anzeigen.', 'Your browser does not support WebGL 2 – the 3D view cannot be shown without it.'),
  failed: t('Die 3D-Ansicht konnte nicht gestartet werden.', 'The 3D view could not be started.'),
  canvasLabel: t('3D-Ansicht eines Mainboards. Mit dem Mausrad oder Plus/Minus zoomen, mit den Pfeiltasten drehen, Escape zoomt eine Stufe heraus.', '3D view of a motherboard. Zoom with the mouse wheel or plus/minus, rotate with the arrow keys, Escape zooms out one level.'),
  pathLabel: t('Zoomstufen', 'Zoom levels'),
  langLabel: t('Sprache', 'Language'),
  reset: t('Übersicht', 'Overview'),
  fov: t('Sichtfeld', 'Field of view'),
  mag: t('Zur Übersicht', 'Relative zoom'),
  dive: t('Tauchgang bis zum Atom', 'Dive down to the atom'),
  hintScroll: t('Scrollen: zoomen', 'Scroll: zoom'),
  hintDrag: t('Ziehen: drehen', 'Drag: rotate'),
  hintPan: t('Shift/Rechtsklick: verschieben', 'Shift/right-drag: pan'),
} satisfies Record<string, I18n>;

export const PATH_BUTTONS: { leaf: string; label: string; color: string; title: I18n }[] = [
  { leaf: 'cpu.atoms', label: 'CPU', color: '#8b87ff', title: t('Vom Prozessor bis zu den Silizium-Atomen', 'From the processor down to silicon atoms') },
  { leaf: 'ram.atoms', label: 'RAM', color: '#6ea8ff', title: t('Vom Arbeitsspeicher bis in einen Kondensator', 'From the RAM stick into a capacitor') },
  { leaf: 'ssd.atoms', label: 'SSD', color: '#34d399', title: t('Von der SSD bis zu gefangenen Elektronen', 'From the SSD down to trapped electrons') },
  { leaf: 'hdd.atoms', label: 'HDD', color: '#f5a524', title: t('Von der Festplatte bis zu magnetischen Atomen', 'From the hard disk down to magnetic atoms') },
  { leaf: 'gpu.atoms', label: 'GPU', color: '#ff7ab6', title: t('Von der Grafikkarte bis zur Speicherzelle', 'From the graphics card down to a memory cell') },
];
