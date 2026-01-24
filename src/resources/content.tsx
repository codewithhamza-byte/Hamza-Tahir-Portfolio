import type { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Hamza",
  lastName: "Tahir",
  name: "Hamza Tahir",
  role: "Full Stack Developer",
  avatar: "/images/avatar.jpg",
  email: "example@gmail.com",
  location: "Asia/Karachi", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "Urdu"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter: Newsletter = {
  display: true,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>Weekly insights on WordPress, Shopify, and modern web development</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/codewithhamza-byte",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/muhammad-hamza-tahir/",
    essential: true,
  },
  {
    name: "Twitter",
    icon: "x",
    link: "https://twitter.com/hamzatahir",
    essential: false,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Crafting Digital Experiences with Code</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">WordPress Theme Development</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/building-once-ui-a-customizable-design-system",
  },
  subline: (
    <>
    I'm Hamza, a full stack developer specializing in WordPress and Shopify store development, with expertise in Hydrogen, Oxygen, and React. I create high-performance, scalable web solutions that drive business growth.
</>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ24ac6LDyiErf-zf6JSGC5W7kLvpL1O2HOWd-iuExnsADWa4tjQnKMYt3RE8mNwrXkCdd6yjYRb",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Hamza is a Pakistan-based full stack developer with over 5 years of experience in WordPress and Shopify store development, including Hydrogen and Oxygen services, and React.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "Freelance",
        timeframe: "2021 - Present",
        role: "Full Stack Developer",
        achievements: [
          "Developed and customized WordPress websites and Shopify stores for various clients, improving user experience and conversion rates.",
          "Built e-commerce solutions using Shopify Hydrogen and Oxygen, integrating React for dynamic frontends.",
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          {
            src: "/images/projects/project-01/cover-01.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        company: "Tech Solutions Inc.",
        timeframe: "2019 - 2021",
        role: "Web Developer",
        achievements: [
          "Led development of multiple Shopify stores, utilizing Liquid templates and custom apps.",
          "Implemented React components for enhanced interactivity in web applications.",
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Education & Certifications",
    institutions: [
      {
        name: "Lahore University of Management Sciences (LUMS)",
        description: <>Bachelor's in Computer Science</>,
      },
      {
        name: "Shopify Partner Certification",
        description: <>Certified Shopify Developer and Theme Specialist</>,
      },
      {
        name: "WordPress Development Courses",
        description: <>Advanced WordPress development and plugin creation</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "WordPress",
        description: (
          <>Expert in WordPress development, themes, plugins, and custom solutions.</>
        ),
        tags: [
          {
            name: "WordPress",
            icon: "wordpress",
          },
          {
            name: "PHP",
            icon: "php",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-02.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/project-01/cover-03.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Shopify",
        description: (
          <>Proficient in Shopify store development, including Hydrogen and Oxygen services.</>
        ),
        tags: [
          {
            name: "Shopify",
            icon: "shopify",
          },
          {
            name: "Hydrogen",
            icon: "react",
          },
          {
            name: "Oxygen",
            icon: "cloud",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-04.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "React",
        description: (
          <>Building dynamic user interfaces with React and related technologies.</>
        ),
        tags: [
          {
            name: "React",
            icon: "react",
          },
          {
            name: "JavaScript",
            icon: "javascript",
          },
        ],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Thoughts on Web Development & E-Commerce",
  description: `Read ${person.name}'s latest insights on WordPress, Shopify, and modern web technologies`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `WordPress websites, Shopify stores, and React applications built by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Project Screenshots – ${person.name}`,
  description: `Screenshots and previews of websites and applications developed by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
