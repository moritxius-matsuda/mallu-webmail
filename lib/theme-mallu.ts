// "mallu" - the mallu Cloud Solutions design carried into the webmail (brand 2027).
//
// Same idea as the website (mal.lu): the arcs of the mallu mark are the only
// curves, everything else is square like the ends of the logo line. Moos
// #1F3A32 is the brand on light surfaces, Funke #D8F24A on dark ones (never as
// text on Kalk), Kalk #F2EFE8 and Papier #FBFAF6 the quiet surfaces, Graphit
// #1B1C1A the text. Type: Instrument Sans for text, Bricolage Grotesque for
// headings, JetBrains Mono for codes and addresses, all self-hosted by the
// root layout (--font-mallu-body, --font-mallu-display, --font-mallu-mono).
//
// The component rules reuse the "Flat fields" skin (square panes, no blur,
// no gradients), only re-keyed to this theme's id. Colours come from the
// tokens below, so the skin needs no colour of its own.

import { flatFieldsSkin } from './theme-flat-fields';

export const MALLU_THEME_ID = 'builtin-mallu';

export const malluCSS = `
:root {
  --color-background: #fbfaf6;
  --color-foreground: #1b1c1a;
  --color-card: #fbfaf6;
  --color-card-foreground: #1b1c1a;
  --color-popover: #fbfaf6;
  --color-popover-foreground: #1b1c1a;
  --color-secondary: #f2efe8;
  --color-secondary-foreground: #1b1c1a;
  --color-muted: #f2efe8;
  --color-muted-foreground: #5e625c;
  --color-accent: #e9e5dc;
  --color-accent-foreground: #1b1c1a;
  --color-sidebar: #f2efe8;
  --color-sidebar-foreground: #1b1c1a;
  --color-sidebar-border: #ddd8cc;
  --color-sidebar-accent: #e6dfd1;
  --color-sidebar-accent-foreground: #1b1c1a;
  --color-selection: #e3e5e0;
  --color-selection-foreground: #1b1c1a;
  --color-border: #ddd8cc;
  --color-input: #7e827a;
  --color-ring: #1f3a32;
  --color-primary: #1f3a32;
  --color-primary-foreground: #f2efe8;
  --color-unread: #1f3a32;
  --color-unread-wash: color-mix(in srgb, #1f3a32 6%, #fbfaf6);
  --color-destructive: #b8432b;
  --color-destructive-foreground: #ffffff;
  --color-success: #2f6b3f;
  --color-success-foreground: #ffffff;
  --color-warning: #8a5d00;
  --color-warning-foreground: #ffffff;
  --color-info: #2c4d43;
  --color-info-foreground: #ffffff;
  --color-chart-1: #1f3a32;
  --color-chart-2: #b8432b;
  --color-chart-3: #8fa79b;
  --color-chart-4: #8a5d00;
  --color-chart-5: #5e625c;

  /* Square everywhere, like the website. Only the logo has curves. */
  --radius-xs: 0px;
  --radius-sm: 0px;
  --radius-md: 0px;
  --radius-lg: 0px;
  --radius-xl: 0px;
  --radius-2xl: 0px;
  --radius-3xl: 0px;
  --radius-4xl: 0px;

  --blur-xs: 0px;
  --blur-sm: 0px;
  --blur-md: 0px;
  --blur-lg: 0px;
  --blur-xl: 0px;
  --blur-2xl: 0px;
  --blur-3xl: 0px;
}

.dark {
  --color-background: #1b1c1a;
  --color-foreground: #f2efe8;
  --color-card: #242622;
  --color-card-foreground: #f2efe8;
  --color-popover: #242622;
  --color-popover-foreground: #f2efe8;
  --color-secondary: #242622;
  --color-secondary-foreground: #f2efe8;
  --color-muted: #242622;
  --color-muted-foreground: #a3a79e;
  --color-accent: #2d302b;
  --color-accent-foreground: #f2efe8;
  --color-sidebar: #151614;
  --color-sidebar-foreground: #f2efe8;
  --color-sidebar-border: #33352f;
  --color-sidebar-accent: #262922;
  --color-sidebar-accent-foreground: #f2efe8;
  --color-selection: #353a21;
  --color-selection-foreground: #f2efe8;
  --color-border: #33352f;
  --color-input: #74786f;
  --color-ring: #d8f24a;
  --color-primary: #d8f24a;
  --color-primary-foreground: #1b1c1a;
  --color-unread: #d8f24a;
  --color-unread-wash: color-mix(in srgb, #d8f24a 8%, #1b1c1a);
  --color-destructive: #f2a894;
  --color-destructive-foreground: #1b1c1a;
  --color-success: #8fd19e;
  --color-success-foreground: #1b1c1a;
  --color-warning: #e2b341;
  --color-warning-foreground: #1b1c1a;
  --color-info: #c8d5c5;
  --color-info-foreground: #1b1c1a;
  --color-chart-1: #d8f24a;
  --color-chart-2: #f2a894;
  --color-chart-3: #8fa79b;
  --color-chart-4: #e2b341;
  --color-chart-5: #c8d5c5;
}
`;

/* The website's Linienwerk tile (mal.lu/mallu-linienwerk.svg) as a data URL, so it needs no path under /webmail. */
const LINIENWERK = "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 720 720%22 width=%22720%22 height=%22720%22%3E%3Cpath d=%22M30.0,0 A30.0,30.0 0 0 1 0,30.0 M60,30.0 A30.0,30.0 0 0 0 30.0,60 M90.0,0 A30.0,30.0 0 0 1 60,30.0 M120,30.0 A30.0,30.0 0 0 0 90.0,60 M150.0,0 A30.0,30.0 0 0 0 180,30.0 M120,30.0 A30.0,30.0 0 0 1 150.0,60 M210.0,0 A30.0,30.0 0 0 1 180,30.0 M240,30.0 A30.0,30.0 0 0 0 210.0,60 M270.0,0 A30.0,30.0 0 0 0 300,30.0 M240,30.0 A30.0,30.0 0 0 1 270.0,60 M330.0,0 A30.0,30.0 0 0 1 300,30.0 M360,30.0 A30.0,30.0 0 0 0 330.0,60 M390.0,0 A30.0,30.0 0 0 1 360,30.0 M420,30.0 A30.0,30.0 0 0 0 390.0,60 M450.0,0 A30.0,30.0 0 0 0 480,30.0 M420,30.0 A30.0,30.0 0 0 1 450.0,60 M510.0,0 A30.0,30.0 0 0 1 480,30.0 M540,30.0 A30.0,30.0 0 0 0 510.0,60 M570.0,0 A30.0,30.0 0 0 1 540,30.0 M600,30.0 A30.0,30.0 0 0 0 570.0,60 M630.0,0 A30.0,30.0 0 0 1 600,30.0 M660,30.0 A30.0,30.0 0 0 0 630.0,60 M690.0,0 A30.0,30.0 0 0 1 660,30.0 M720,30.0 A30.0,30.0 0 0 0 690.0,60 M30.0,60 A30.0,30.0 0 0 1 0,90.0 M60,90.0 A30.0,30.0 0 0 0 30.0,120 M90.0,60 A30.0,30.0 0 0 0 120,90.0 M60,90.0 A30.0,30.0 0 0 1 90.0,120 M150.0,60 A30.0,30.0 0 0 1 120,90.0 M180,90.0 A30.0,30.0 0 0 0 150.0,120 M210.0,60 A30.0,30.0 0 0 1 180,90.0 M240,90.0 A30.0,30.0 0 0 0 210.0,120 M270.0,60 A30.0,30.0 0 0 0 300,90.0 M240,90.0 A30.0,30.0 0 0 1 270.0,120 M330.0,60 A30.0,30.0 0 0 0 360,90.0 M300,90.0 A30.0,30.0 0 0 1 330.0,120 M390.0,60 A30.0,30.0 0 0 0 420,90.0 M360,90.0 A30.0,30.0 0 0 1 390.0,120 M450.0,60 A30.0,30.0 0 0 1 420,90.0 M480,90.0 A30.0,30.0 0 0 0 450.0,120 M510.0,60 A30.0,30.0 0 0 0 540,90.0 M480,90.0 A30.0,30.0 0 0 1 510.0,120 M570.0,60 A30.0,30.0 0 0 1 540,90.0 M600,90.0 A30.0,30.0 0 0 0 570.0,120 M630.0,60 A30.0,30.0 0 0 0 660,90.0 M600,90.0 A30.0,30.0 0 0 1 630.0,120 M690.0,60 A30.0,30.0 0 0 1 660,90.0 M720,90.0 A30.0,30.0 0 0 0 690.0,120 M30.0,120 A30.0,30.0 0 0 1 0,150.0 M60,150.0 A30.0,30.0 0 0 0 30.0,180 M90.0,120 A30.0,30.0 0 0 1 60,150.0 M120,150.0 A30.0,30.0 0 0 0 90.0,180 M150.0,120 A30.0,30.0 0 0 1 120,150.0 M180,150.0 A30.0,30.0 0 0 0 150.0,180 M210.0,120 A30.0,30.0 0 0 0 240,150.0 M180,150.0 A30.0,30.0 0 0 1 210.0,180 M270.0,120 A30.0,30.0 0 0 1 240,150.0 M300,150.0 A30.0,30.0 0 0 0 270.0,180 M330.0,120 A30.0,30.0 0 0 0 360,150.0 M300,150.0 A30.0,30.0 0 0 1 330.0,180 M390.0,120 A30.0,30.0 0 0 0 420,150.0 M360,150.0 A30.0,30.0 0 0 1 390.0,180 M450.0,120 A30.0,30.0 0 0 1 420,150.0 M480,150.0 A30.0,30.0 0 0 0 450.0,180 M510.0,120 A30.0,30.0 0 0 0 540,150.0 M480,150.0 A30.0,30.0 0 0 1 510.0,180 M570.0,120 A30.0,30.0 0 0 1 540,150.0 M600,150.0 A30.0,30.0 0 0 0 570.0,180 M630.0,120 A30.0,30.0 0 0 1 600,150.0 M660,150.0 A30.0,30.0 0 0 0 630.0,180 M690.0,120 A30.0,30.0 0 0 1 660,150.0 M720,150.0 A30.0,30.0 0 0 0 690.0,180 M30.0,180 A30.0,30.0 0 0 0 60,210.0 M0,210.0 A30.0,30.0 0 0 1 30.0,240 M90.0,180 A30.0,30.0 0 0 1 60,210.0 M120,210.0 A30.0,30.0 0 0 0 90.0,240 M150.0,180 A30.0,30.0 0 0 1 120,210.0 M180,210.0 A30.0,30.0 0 0 0 150.0,240 M210.0,180 A30.0,30.0 0 0 0 240,210.0 M180,210.0 A30.0,30.0 0 0 1 210.0,240 M270.0,180 A30.0,30.0 0 0 1 240,210.0 M300,210.0 A30.0,30.0 0 0 0 270.0,240 M330.0,180 A30.0,30.0 0 0 1 300,210.0 M360,210.0 A30.0,30.0 0 0 0 330.0,240 M390.0,180 A30.0,30.0 0 0 0 420,210.0 M360,210.0 A30.0,30.0 0 0 1 390.0,240 M450.0,180 A30.0,30.0 0 0 0 480,210.0 M420,210.0 A30.0,30.0 0 0 1 450.0,240 M510.0,180 A30.0,30.0 0 0 1 480,210.0 M540,210.0 A30.0,30.0 0 0 0 510.0,240 M570.0,180 A30.0,30.0 0 0 0 600,210.0 M540,210.0 A30.0,30.0 0 0 1 570.0,240 M630.0,180 A30.0,30.0 0 0 0 660,210.0 M600,210.0 A30.0,30.0 0 0 1 630.0,240 M690.0,180 A30.0,30.0 0 0 0 720,210.0 M660,210.0 A30.0,30.0 0 0 1 690.0,240 M30.0,240 A30.0,30.0 0 0 0 60,270.0 M0,270.0 A30.0,30.0 0 0 1 30.0,300 M90.0,240 A30.0,30.0 0 0 1 60,270.0 M120,270.0 A30.0,30.0 0 0 0 90.0,300 M150.0,240 A30.0,30.0 0 0 0 180,270.0 M120,270.0 A30.0,30.0 0 0 1 150.0,300 M210.0,240 A30.0,30.0 0 0 1 180,270.0 M240,270.0 A30.0,30.0 0 0 0 210.0,300 M270.0,240 A30.0,30.0 0 0 1 240,270.0 M300,270.0 A30.0,30.0 0 0 0 270.0,300 M330.0,240 A30.0,30.0 0 0 0 360,270.0 M300,270.0 A30.0,30.0 0 0 1 330.0,300 M390.0,240 A30.0,30.0 0 0 1 360,270.0 M420,270.0 A30.0,30.0 0 0 0 390.0,300 M450.0,240 A30.0,30.0 0 0 1 420,270.0 M480,270.0 A30.0,30.0 0 0 0 450.0,300 M510.0,240 A30.0,30.0 0 0 1 480,270.0 M540,270.0 A30.0,30.0 0 0 0 510.0,300 M570.0,240 A30.0,30.0 0 0 0 600,270.0 M540,270.0 A30.0,30.0 0 0 1 570.0,300 M630.0,240 A30.0,30.0 0 0 0 660,270.0 M600,270.0 A30.0,30.0 0 0 1 630.0,300 M690.0,240 A30.0,30.0 0 0 0 720,270.0 M660,270.0 A30.0,30.0 0 0 1 690.0,300 M30.0,300 A30.0,30.0 0 0 0 60,330.0 M0,330.0 A30.0,30.0 0 0 1 30.0,360 M90.0,300 A30.0,30.0 0 0 1 60,330.0 M120,330.0 A30.0,30.0 0 0 0 90.0,360 M150.0,300 A30.0,30.0 0 0 0 180,330.0 M120,330.0 A30.0,30.0 0 0 1 150.0,360 M210.0,300 A30.0,30.0 0 0 0 240,330.0 M180,330.0 A30.0,30.0 0 0 1 210.0,360 M270.0,300 A30.0,30.0 0 0 0 300,330.0 M240,330.0 A30.0,30.0 0 0 1 270.0,360 M330.0,300 A30.0,30.0 0 0 1 300,330.0 M360,330.0 A30.0,30.0 0 0 0 330.0,360 M390.0,300 A30.0,30.0 0 0 0 420,330.0 M360,330.0 A30.0,30.0 0 0 1 390.0,360 M450.0,300 A30.0,30.0 0 0 0 480,330.0 M420,330.0 A30.0,30.0 0 0 1 450.0,360 M510.0,300 A30.0,30.0 0 0 1 480,330.0 M540,330.0 A30.0,30.0 0 0 0 510.0,360 M570.0,300 A30.0,30.0 0 0 0 600,330.0 M540,330.0 A30.0,30.0 0 0 1 570.0,360 M630.0,300 A30.0,30.0 0 0 1 600,330.0 M660,330.0 A30.0,30.0 0 0 0 630.0,360 M690.0,300 A30.0,30.0 0 0 0 720,330.0 M660,330.0 A30.0,30.0 0 0 1 690.0,360 M30.0,360 A30.0,30.0 0 0 0 60,390.0 M0,390.0 A30.0,30.0 0 0 1 30.0,420 M90.0,360 A30.0,30.0 0 0 0 120,390.0 M60,390.0 A30.0,30.0 0 0 1 90.0,420 M150.0,360 A30.0,30.0 0 0 0 180,390.0 M120,390.0 A30.0,30.0 0 0 1 150.0,420 M210.0,360 A30.0,30.0 0 0 1 180,390.0 M240,390.0 A30.0,30.0 0 0 0 210.0,420 M270.0,360 A30.0,30.0 0 0 1 240,390.0 M300,390.0 A30.0,30.0 0 0 0 270.0,420 M330.0,360 A30.0,30.0 0 0 0 360,390.0 M300,390.0 A30.0,30.0 0 0 1 330.0,420 M390.0,360 A30.0,30.0 0 0 1 360,390.0 M420,390.0 A30.0,30.0 0 0 0 390.0,420 M450.0,360 A30.0,30.0 0 0 1 420,390.0 M480,390.0 A30.0,30.0 0 0 0 450.0,420 M510.0,360 A30.0,30.0 0 0 1 480,390.0 M540,390.0 A30.0,30.0 0 0 0 510.0,420 M570.0,360 A30.0,30.0 0 0 1 540,390.0 M600,390.0 A30.0,30.0 0 0 0 570.0,420 M630.0,360 A30.0,30.0 0 0 1 600,390.0 M660,390.0 A30.0,30.0 0 0 0 630.0,420 M690.0,360 A30.0,30.0 0 0 0 720,390.0 M660,390.0 A30.0,30.0 0 0 1 690.0,420 M30.0,420 A30.0,30.0 0 0 1 0,450.0 M60,450.0 A30.0,30.0 0 0 0 30.0,480 M90.0,420 A30.0,30.0 0 0 1 60,450.0 M120,450.0 A30.0,30.0 0 0 0 90.0,480 M150.0,420 A30.0,30.0 0 0 1 120,450.0 M180,450.0 A30.0,30.0 0 0 0 150.0,480 M210.0,420 A30.0,30.0 0 0 0 240,450.0 M180,450.0 A30.0,30.0 0 0 1 210.0,480 M270.0,420 A30.0,30.0 0 0 1 240,450.0 M300,450.0 A30.0,30.0 0 0 0 270.0,480 M330.0,420 A30.0,30.0 0 0 1 300,450.0 M360,450.0 A30.0,30.0 0 0 0 330.0,480 M390.0,420 A30.0,30.0 0 0 0 420,450.0 M360,450.0 A30.0,30.0 0 0 1 390.0,480 M450.0,420 A30.0,30.0 0 0 0 480,450.0 M420,450.0 A30.0,30.0 0 0 1 450.0,480 M510.0,420 A30.0,30.0 0 0 0 540,450.0 M480,450.0 A30.0,30.0 0 0 1 510.0,480 M570.0,420 A30.0,30.0 0 0 0 600,450.0 M540,450.0 A30.0,30.0 0 0 1 570.0,480 M630.0,420 A30.0,30.0 0 0 1 600,450.0 M660,450.0 A30.0,30.0 0 0 0 630.0,480 M690.0,420 A30.0,30.0 0 0 1 660,450.0 M720,450.0 A30.0,30.0 0 0 0 690.0,480 M30.0,480 A30.0,30.0 0 0 1 0,510.0 M60,510.0 A30.0,30.0 0 0 0 30.0,540 M90.0,480 A30.0,30.0 0 0 0 120,510.0 M60,510.0 A30.0,30.0 0 0 1 90.0,540 M150.0,480 A30.0,30.0 0 0 0 180,510.0 M120,510.0 A30.0,30.0 0 0 1 150.0,540 M210.0,480 A30.0,30.0 0 0 1 180,510.0 M240,510.0 A30.0,30.0 0 0 0 210.0,540 M270.0,480 A30.0,30.0 0 0 1 240,510.0 M300,510.0 A30.0,30.0 0 0 0 270.0,540 M330.0,480 A30.0,30.0 0 0 1 300,510.0 M360,510.0 A30.0,30.0 0 0 0 330.0,540 M390.0,480 A30.0,30.0 0 0 1 360,510.0 M420,510.0 A30.0,30.0 0 0 0 390.0,540 M450.0,480 A30.0,30.0 0 0 1 420,510.0 M480,510.0 A30.0,30.0 0 0 0 450.0,540 M510.0,480 A30.0,30.0 0 0 0 540,510.0 M480,510.0 A30.0,30.0 0 0 1 510.0,540 M570.0,480 A30.0,30.0 0 0 1 540,510.0 M600,510.0 A30.0,30.0 0 0 0 570.0,540 M630.0,480 A30.0,30.0 0 0 1 600,510.0 M660,510.0 A30.0,30.0 0 0 0 630.0,540 M690.0,480 A30.0,30.0 0 0 1 660,510.0 M720,510.0 A30.0,30.0 0 0 0 690.0,540 M30.0,540 A30.0,30.0 0 0 1 0,570.0 M60,570.0 A30.0,30.0 0 0 0 30.0,600 M90.0,540 A30.0,30.0 0 0 0 120,570.0 M60,570.0 A30.0,30.0 0 0 1 90.0,600 M150.0,540 A30.0,30.0 0 0 0 180,570.0 M120,570.0 A30.0,30.0 0 0 1 150.0,600 M210.0,540 A30.0,30.0 0 0 0 240,570.0 M180,570.0 A30.0,30.0 0 0 1 210.0,600 M270.0,540 A30.0,30.0 0 0 0 300,570.0 M240,570.0 A30.0,30.0 0 0 1 270.0,600 M330.0,540 A30.0,30.0 0 0 0 360,570.0 M300,570.0 A30.0,30.0 0 0 1 330.0,600 M390.0,540 A30.0,30.0 0 0 0 420,570.0 M360,570.0 A30.0,30.0 0 0 1 390.0,600 M450.0,540 A30.0,30.0 0 0 1 420,570.0 M480,570.0 A30.0,30.0 0 0 0 450.0,600 M510.0,540 A30.0,30.0 0 0 0 540,570.0 M480,570.0 A30.0,30.0 0 0 1 510.0,600 M570.0,540 A30.0,30.0 0 0 0 600,570.0 M540,570.0 A30.0,30.0 0 0 1 570.0,600 M630.0,540 A30.0,30.0 0 0 0 660,570.0 M600,570.0 A30.0,30.0 0 0 1 630.0,600 M690.0,540 A30.0,30.0 0 0 0 720,570.0 M660,570.0 A30.0,30.0 0 0 1 690.0,600 M30.0,600 A30.0,30.0 0 0 1 0,630.0 M60,630.0 A30.0,30.0 0 0 0 30.0,660 M90.0,600 A30.0,30.0 0 0 1 60,630.0 M120,630.0 A30.0,30.0 0 0 0 90.0,660 M150.0,600 A30.0,30.0 0 0 1 120,630.0 M180,630.0 A30.0,30.0 0 0 0 150.0,660 M210.0,600 A30.0,30.0 0 0 0 240,630.0 M180,630.0 A30.0,30.0 0 0 1 210.0,660 M270.0,600 A30.0,30.0 0 0 1 240,630.0 M300,630.0 A30.0,30.0 0 0 0 270.0,660 M330.0,600 A30.0,30.0 0 0 1 300,630.0 M360,630.0 A30.0,30.0 0 0 0 330.0,660 M390.0,600 A30.0,30.0 0 0 1 360,630.0 M420,630.0 A30.0,30.0 0 0 0 390.0,660 M450.0,600 A30.0,30.0 0 0 1 420,630.0 M480,630.0 A30.0,30.0 0 0 0 450.0,660 M510.0,600 A30.0,30.0 0 0 1 480,630.0 M540,630.0 A30.0,30.0 0 0 0 510.0,660 M570.0,600 A30.0,30.0 0 0 1 540,630.0 M600,630.0 A30.0,30.0 0 0 0 570.0,660 M630.0,600 A30.0,30.0 0 0 1 600,630.0 M660,630.0 A30.0,30.0 0 0 0 630.0,660 M690.0,600 A30.0,30.0 0 0 1 660,630.0 M720,630.0 A30.0,30.0 0 0 0 690.0,660 M30.0,660 A30.0,30.0 0 0 1 0,690.0 M60,690.0 A30.0,30.0 0 0 0 30.0,720 M90.0,660 A30.0,30.0 0 0 1 60,690.0 M120,690.0 A30.0,30.0 0 0 0 90.0,720 M150.0,660 A30.0,30.0 0 0 1 120,690.0 M180,690.0 A30.0,30.0 0 0 0 150.0,720 M210.0,660 A30.0,30.0 0 0 0 240,690.0 M180,690.0 A30.0,30.0 0 0 1 210.0,720 M270.0,660 A30.0,30.0 0 0 0 300,690.0 M240,690.0 A30.0,30.0 0 0 1 270.0,720 M330.0,660 A30.0,30.0 0 0 1 300,690.0 M360,690.0 A30.0,30.0 0 0 0 330.0,720 M390.0,660 A30.0,30.0 0 0 1 360,690.0 M420,690.0 A30.0,30.0 0 0 0 390.0,720 M450.0,660 A30.0,30.0 0 0 1 420,690.0 M480,690.0 A30.0,30.0 0 0 0 450.0,720 M510.0,660 A30.0,30.0 0 0 1 480,690.0 M540,690.0 A30.0,30.0 0 0 0 510.0,720 M570.0,660 A30.0,30.0 0 0 1 540,690.0 M600,690.0 A30.0,30.0 0 0 0 570.0,720 M630.0,660 A30.0,30.0 0 0 0 660,690.0 M600,690.0 A30.0,30.0 0 0 1 630.0,720 M690.0,660 A30.0,30.0 0 0 0 720,690.0 M660,690.0 A30.0,30.0 0 0 1 690.0,720%22 fill=%22none%22 stroke=%22%232C4D43%22 stroke-width=%2220.00%22/%3E%3C/svg%3E";

const bodyStack = `var(--font-mallu-body, "Instrument Sans"), ui-sans-serif, system-ui,
    -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue",
    Arial, "Noto Sans", "Noto Sans Thai", "Leelawadee UI", sans-serif`;

export const malluSkin =
  flatFieldsSkin
    .replaceAll('builtin-flat-fields', MALLU_THEME_ID)
    .replace(/var\(--font-hanken, "Hanken Grotesk"\)[^;]*;/, `${bodyStack};`) +
  `
/* ── Headings in the website's display face ── */
body[data-theme-skin="${MALLU_THEME_ID}"] :is(h1, h2) {
  font-family: var(--font-mallu-display, "Bricolage Grotesque"), var(--font-mallu-body, "Instrument Sans"), ui-sans-serif, system-ui, sans-serif;
  font-weight: 700;
  letter-spacing: -0.02em;
}

/* ── Avatars without a photo: initials on the brand colour, like the app icon.
   The avatar sets the initials colour inline for its random hue (black on
   light hues); the Flat fields rule above swaps only the background, which
   left black text on the dark surface. Kalk on Moos is 11.5:1, Graphit on
   Funke 13.9:1. ── */
body[data-theme-skin="${MALLU_THEME_ID}"] .rounded-full.overflow-hidden.text-white[title]:not(:has(img)) {
  background-color: #1f3a32 !important;
  color: #f2efe8 !important;
  box-shadow: none;
}
.dark body[data-theme-skin="${MALLU_THEME_ID}"] .rounded-full.overflow-hidden.text-white[title]:not(:has(img)) {
  background-color: #d8f24a !important;
  color: #1b1c1a !important;
}

/* ── Login page without an admin image: the website's line pattern
   (Linienwerk) in the brand colour, fading out towards the form. ── */
html:not([data-login-bg]) body[data-theme-skin="${MALLU_THEME_ID}"] .login-backdrop {
  background: var(--color-sidebar);
}
html:not([data-login-bg]) body[data-theme-skin="${MALLU_THEME_ID}"] .login-backdrop::before {
  content: "";
  position: absolute;
  inset: 0;
  background-color: var(--color-primary);
  -webkit-mask: url("${LINIENWERK}") 0 0 / 380px repeat;
  mask: url("${LINIENWERK}") 0 0 / 380px repeat;
  opacity: 0.13;
}
html:not([data-login-bg]) body[data-theme-skin="${MALLU_THEME_ID}"] .login-backdrop::after {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 70% at 50% 45%, var(--color-sidebar) 30%, transparent 100%);
}
.dark body[data-theme-skin="${MALLU_THEME_ID}"] .login-backdrop::before {
  opacity: 0.085;
}

/* ── Code and addresses in the website's mono face ── */
body[data-theme-skin="${MALLU_THEME_ID}"] :is(.font-mono, code, kbd, pre) {
  font-family: var(--font-mallu-mono, "JetBrains Mono"), ui-monospace, Consolas, monospace;
}
`;
