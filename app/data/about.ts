export interface AboutSection {
  heading: string;
  body: string;
}

export interface About {
  intro: string;
  sections: AboutSection[];
}

export const about: About = {
  intro:
    "Hi, I'm Nadim Mahmud, a passionate full-stack web developer and bachelor's student. I enjoy building modern web applications using React, Next.js, TypeScript, Node.js, Express.js, and MongoDB. My programming journey started during the COVID-19 lockdown, inspired by my older brother, who is a software engineer. I love learning new technologies, solving real-world problems, and continuously improving my skills as a developer.",
  sections: [
    {
      heading: "My Journey",
      body: "I started my programming journey during the COVID-19 lockdown. I was inspired by my older brother, who is a software engineer, and watching him work made me curious about how websites and applications are built. I began learning HTML and CSS, then gradually moved on to JavaScript, React, Next.js, TypeScript, Node.js, Express.js, and MongoDB. As I built more projects, I discovered how much I enjoy solving real-world problems through web development. Since then, every project has motivated me to keep learning, improving my skills, and growing as a developer.",
    },
    {
      heading: "What I Enjoy",
      body: "I enjoy building full-stack web applications with clean, responsive, and user-friendly interfaces. I like working on projects that involve solving problems, optimizing performance, and creating features that provide a better user experience. I also enjoy learning new technologies and turning ideas into real applications.",
    },
    {
      heading: "Hobbies & Interests",
      body: "Gardening, learning about old history, reading novels, and watching football.",
    },
    {
      heading: "Beyond Programming",
      body: "Outside programming, I enjoy learning about new technology and AI, watching tech videos, and exploring web projects. I also like listening to music and spending time with friends and family. Sometimes I do gardening.",
    },
  ],
};
