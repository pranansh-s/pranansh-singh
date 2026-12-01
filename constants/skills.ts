export type Card = {
  name: string;
  logo: string;
  color: string;
};

const Row1: Card[] = [
  { name: 'Rust', logo: '/logos/rust.svg', color: 'E4E4E7' },
  { name: 'TypeScript', logo: '/logos/typescript.svg', color: 'E4E4E7' },
  { name: 'C/C++', logo: '/logos/c++.svg', color: '16161A' },
  { name: 'React', logo: '/logos/react.svg', color: '16161A' },
  { name: 'Next.js', logo: '/logos/nextjs.svg', color: 'E4E4E7' },
  { name: 'Node.js', logo: '/logos/nodejs.svg', color: 'E4E4E7' },
  { name: 'PostgreSQL', logo: '/logos/postgresql.svg', color: 'E4E4E7' },
  { name: 'SQL', logo: '/logos/sql.svg', color: 'E4E4E7' },
];

const Row2: Card[] = [
  { name: 'Tailwind CSS', logo: '/logos/tailwindcss.svg', color: 'E4E4E7' },
  { name: 'JavaScript', logo: '/logos/javascript.svg', color: 'E4E4E7' },
  { name: 'Python', logo: '/logos/python.svg', color: '16161A' },
  { name: 'Express', logo: '/logos/express.svg', color: 'E4E4E7' },
  { name: 'Prisma', logo: '/logos/prisma.svg', color: 'E4E4E7' },
  { name: 'GraphQL', logo: '/logos/graphql.svg', color: '16161A' },
  { name: 'Redux', logo: '/logos/redux.svg', color: 'E4E4E7' },
  { name: 'i18next', logo: '/logos/i18next.svg', color: 'E4E4E7' },
];

const Row3: Card[] = [
  { name: 'Redis', logo: '/logos/redis.svg', color: '16161A' },
  { name: 'Docker', logo: '/logos/docker.svg', color: 'E4E4E7' },
  { name: 'OpenGL', logo: '/logos/opengl.svg', color: '16161A' },
  { name: 'WebGPU', logo: '/logos/webgpu.svg', color: 'E4E4E7' },
  { name: 'Three.js', logo: '/logos/threejs.svg', color: 'E4E4E7' },
  { name: 'Socket.IO', logo: '/logos/socket-io.svg', color: 'E4E4E7' },
  { name: 'WebRTC', logo: '/logos/webrtc.svg', color: 'E4E4E7' },
  { name: 'SDL2', logo: '/logos/sdl2.svg', color: 'E4E4E7' },
];

const Row4: Card[] = [
  { name: 'GSAP', logo: '/logos/gsap.svg', color: '16161A' },
  { name: 'Framer Motion', logo: '/logos/framer-motion.svg', color: '16161A' },
  { name: 'MongoDB', logo: '/logos/mongodb.svg', color: 'E4E4E7' },
  { name: 'AWS', logo: '/logos/aws.svg', color: 'E4E4E7' },
  { name: 'Firebase', logo: '/logos/firebase.svg', color: '16161A' },
  { name: 'Cloudflare', logo: '/logos/cloudflare.svg', color: 'E4E4E7' },
  { name: 'DigitalOcean', logo: '/logos/digitalocean.svg', color: 'E4E4E7' },
  { name: 'CSS', logo: '/logos/css.svg', color: 'E4E4E7' },
];

export const RowAll: Card[][] = [[...Row4], [...Row3], [...Row2], [...Row1]];
export const RowAllResponsive: Card[][] = [
  [...Row1, ...Row3],
  [...Row2, ...Row4],
];
