export type TalkCategory = 'phd' | 'guest' | 'conference' | 'undergrad';

export interface TalkItem {
  date: string;
  title: string;
  venue: string;
  category: TalkCategory;
  pdfUrl: string;
  extraLink?: {
    label: string;
    url: string;
  };
  highlight?: string;
}

export const TALK_CATEGORY_LABELS: Record<TalkCategory, string> = {
  phd: 'PhD Defense',
  guest: 'Guest Presentations',
  conference: 'Conference Presentations',
  undergrad: 'Undergraduate Projects',
};

export const TALKS: TalkItem[] = [
  {
    date: '2015-10-30',
    title: 'Nanoscale Control of Gap-Plasmon Enhanced Optical Processes',
    venue: 'CREOL, The College of Optics and Photonics (UCF)',
    category: 'phd',
    pdfUrl: '/talks/talks-pdf/2015-10-30_PhD-defense_Gap-Plasmon.pdf',
    highlight: 'PhD Dissertation Defense',
  },
  {
    date: '2019-09-06',
    title: 'Big Data and Marketing',
    venue: 'Microsoft Thailand — Global AI Nights by Microsoft Student Partners',
    category: 'guest',
    pdfUrl: '/talks/talks-pdf/2019-09-06_Microsoft-Global-AI-Nights_BigData-and-Marketing.pdf',
  },
  {
    date: '2018-05-26',
    title: 'Intro to Data Science: Development, Use Cases, and Prospect',
    venue: 'Thammasat University — MBA Seminar',
    category: 'guest',
    pdfUrl: '/talks/talks-pdf/2018-05-26_Intro_data science.pdf',
    extraLink: {
      label: "Project demo: England's Premier League prediction",
      url: '/talks/talks-pdf/2018-05-26_data_science_workflow.html',
    },
  },
  {
    date: '2018-02-02',
    title: 'Intro to Nanophotonics: Plasmonics and Applications',
    venue: 'Chulalongkorn University — Nano-Engineering Seminar',
    category: 'guest',
    pdfUrl: '/talks/talks-pdf/2018-02-02_Intro_plasmonics_and_applications.pdf',
  },
  {
    date: '2018-01-24',
    title: 'Intro to Data Science: Development, Use Cases, and Prospect',
    venue: 'Thammasat University — MBA Seminar',
    category: 'guest',
    pdfUrl: '/talks/talks-pdf/2018-01-24_Intro_data science.pdf',
  },
  {
    date: '2017-12-14',
    title: 'Nano-biosensors for Medical Research and Services',
    venue: 'Siriraj Hospital — 2nd International SiMPC Workshop: Metabolomics and Beyond',
    category: 'guest',
    pdfUrl: '/talks/talks-pdf/2017-12-14_Siriraj_Nanosensors.pdf',
  },
  {
    date: '2017-02',
    title: 'Nano-optics with a Spin: Interplay Between Light and Magnetism at the Nanoscale',
    venue: 'Chulalongkorn University, Naresuan University & KMITL — Guest Seminar Series (Feb 3, 6, 17)',
    category: 'guest',
    pdfUrl: '/talks/talks-pdf/2017-02-03,06,17_Guest-CU,NU,KMITL_Nano-opticsWithSpin.pdf',
  },
  {
    date: '2016-02-23',
    title: 'Manipulating Light at the Nanoscale: Gap-Plasmon Enhanced Optical Processes',
    venue: 'Mahidol University — Department of Materials Science Seminar',
    category: 'guest',
    pdfUrl: '/talks/talks-pdf/2016-02-23_Guest-Mahidol_ManipulatingLightAtNanoscale.pdf',
  },
  {
    date: '2013-12-12',
    title: 'Film-coupled Nanoparticle Structures for Controlled Plasmonic Resonances',
    venue: "CREOL's Graduate Research Symposium",
    category: 'guest',
    pdfUrl: '/talks/talks-pdf/2013-12-12_CREOL-StudentTalk_Film-coupledNPs.pdf',
  },
  {
    date: '2014-08-19',
    title: 'Effect of Nanoscale Surface Roughness on Surface-Tuned Nanoparticle Plasmon Resonances',
    venue: 'SPIE Optics+Photonics',
    category: 'conference',
    pdfUrl: '/talks/talks-pdf/2014-08-19_SPIE-OP_RouhnessEffect_invited.pdf',
    highlight: 'Invited Talk',
  },
  {
    date: '2013-08-29',
    title: 'Wide-band Spectral Control of Au Nanoparticle Plasmon Resonances on a Thermally and Chemically Robust Sensing Platform',
    venue: 'SPIE Optics+Photonics',
    category: 'conference',
    pdfUrl: '/talks/talks-pdf/2013-08-29_SPIE-OP_WideBandStableTuning.pdf',
  },
  {
    date: '2012-08-14',
    title: 'Voltage Controlled Nanoparticle Plasmon Resonance Tuning through Anodization',
    venue: 'SPIE Optics+Photonics',
    category: 'conference',
    pdfUrl: '/talks/talks-pdf/2012-08-14_SPIE-OP_VoltageControlledResonanceTuning.pdf',
  },
  {
    date: '2010-05',
    title: 'Electrical Characterization of InAs Quantum Dots based Devices',
    venue: 'Senior Project',
    category: 'undergrad',
    pdfUrl: '/talks/talks-pdf/2010-05-XX_SeniorProject_ElectricalCharacterizationInAsQDs.pdf',
  },
  {
    date: '2010-05',
    title: 'Numerical Modeling of Rectangular Quantum Dot',
    venue: 'Class Project',
    category: 'undergrad',
    pdfUrl: '/talks/talks-pdf/2010-05-XX_ClassProject_NumerModelRectQD.pdf',
  },
];
