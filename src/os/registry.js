import AboutApp from '../apps/AboutApp'
import ProjectsApp from '../apps/ProjectsApp'
import ExperienceApp from '../apps/ExperienceApp'
import ContactApp from '../apps/ContactApp'
import TerminalApp from '../apps/TerminalApp'
import SnakeApp from '../apps/SnakeApp'
import SoccerApp from '../apps/SoccerApp'
import ResumeApp from '../apps/ResumeApp'
import PrivacyApp from '../apps/PrivacyApp'
import {
  IconUser,
  IconFolder,
  IconLog,
  IconMail,
  IconTerminal,
  IconSnake,
  IconDoc,
  IconLock,
  IconBall,
} from './Icons'

// appId -> window definition. `desktop` controls icon placement (percent
// coordinates, scattered around the hero — no navbar on this site).
export const REGISTRY = {
  about: {
    title: 'about.exe',
    icon: IconUser,
    component: AboutApp,
    w: 680,
    h: 560,
    desktop: { x: 4, y: 12, accent: 'neon' },
  },
  projects: {
    title: 'projects_',
    icon: IconFolder,
    component: ProjectsApp,
    w: 760,
    h: 580,
    desktop: { x: 4, y: 34, accent: 'neon' },
  },
  experience: {
    title: 'experience.log',
    icon: IconLog,
    component: ExperienceApp,
    w: 640,
    h: 560,
    desktop: { x: 4, y: 56, accent: 'neon' },
  },
  contact: {
    title: 'contact.msg',
    icon: IconMail,
    component: ContactApp,
    w: 600,
    h: 540,
    desktop: { x: 12, y: 23, accent: 'cyan' },
  },
  terminal: {
    title: 'terminal.exe',
    icon: IconTerminal,
    component: TerminalApp,
    w: 640,
    h: 420,
    desktop: { x: 12, y: 45, accent: 'cyan' },
  },
  snake: {
    title: 'snake.exe',
    icon: IconSnake,
    component: SnakeApp,
    w: 500,
    h: 540,
    desktop: { x: 88, y: 14, accent: 'magenta' },
  },
  soccer: {
    title: 'soccer.exe',
    icon: IconBall,
    component: SoccerApp,
    w: 720,
    h: 620,
    desktop: { x: 88, y: 36, accent: 'magenta' },
  },
  resume: {
    title: 'resume.pdf',
    icon: IconDoc,
    component: ResumeApp,
    w: 520,
    h: 380,
    desktop: { x: 88, y: 58, accent: 'neon' },
  },
  privacy: {
    title: 'privacy.txt',
    icon: IconLock,
    component: PrivacyApp,
    w: 620,
    h: 540,
    desktop: null, // start menu only
  },
}
