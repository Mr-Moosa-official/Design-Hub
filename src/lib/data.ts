export type ComponentProp = {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
};

export type ComponentReview = {
  id: number;
  user: string;
  avatar: string;
  rating: number;
  text: string;
};

export type ComponentData = {
  id: string;
  name: string;
  category: "Layout" | "Forms" | "Feedback" | "Overlay" | "Data Display";
  description: string;
  longDescription: string;
  tags: string[];
  documentation: {
    props: ComponentProp[];
  };
  codeSnippets: {
    react: string;
    vue: string;
    html: string;
  };
  reviews: ComponentReview[];
};

export const components: ComponentData[] = [
  {
    id: "button",
    name: "Button",
    category: "Forms",
    description: "A clickable element used to trigger an action.",
    longDescription: "Buttons are a fundamental part of any user interface. They allow users to perform actions, submit forms, and navigate through the application. Our button component is highly customizable and accessible.",
    tags: ["click", "action", "submit", "interactive"],
    documentation: {
      props: [
        { name: "variant", type: "'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'", defaultValue: "'default'", description: "The visual style of the button." },
        { name: "size", type: "'default' | 'sm' | 'lg' | 'icon'", defaultValue: "'default'", description: "The size of the button." },
        { name: "asChild", type: "boolean", defaultValue: "false", description: "Render as a child component, inheriting its props." },
      ],
    },
    codeSnippets: {
      react: `<Button variant="primary">Click Me</Button>`,
      vue: `<template><Button variant="primary">Click Me</Button></template>`,
      html: `<button class="btn btn-primary">Click Me</button>`,
    },
    reviews: [
      { id: 1, user: "Sarah Lee", avatar: "user-1", rating: 5, text: "So easy to customize and looks great!" },
      { id: 2, user: "John Doe", avatar: "user-2", rating: 4, text: "Good set of variants, but would love a loading state." },
    ],
  },
  {
    id: "card",
    name: "Card",
    category: "Layout",
    description: "A container for content with a header, content, and footer.",
    longDescription: "Cards are used to group related information in a flexible and extensible container. They are perfect for displaying summaries, profiles, or media. DesignHub cards come with pre-styled slots for headers, content, and footers.",
    tags: ["container", "layout", "surface", "content"],
    documentation: {
      props: [
        { name: "Card", type: "React.Component", defaultValue: "-", description: "The main card container." },
        { name: "CardHeader", type: "React.Component", defaultValue: "-", description: "Container for the card title and description." },
        { name: "CardContent", type: "React.Component", defaultValue: "-", description: "The main content area of the card." },
        { name: "CardFooter", type: "React.Component", defaultValue: "-", description: "Container for card actions or meta information." },
      ],
    },
    codeSnippets: {
      react: `<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card content goes here.</p>
  </CardContent>
</Card>`,
      vue: `<template>
  <Card>
    <CardHeader>Card Title</CardHeader>
    <CardContent>Card content goes here.</CardContent>
  </Card>
</template>`,
      html: `<div class="card">
  <div class="card-header">...</div>
  <div class="card-body">...</div>
</div>`,
    },
    reviews: [
      { id: 1, user: "Maria Garcia", avatar: "user-3", rating: 5, text: "My go-to component for any kind of list or grid display." },
    ],
  },
  {
    id: "modal",
    name: "Modal",
    category: "Overlay",
    description: "A dialog that appears on top of the main content.",
    longDescription: "Modals are used to display critical information, require user input, or show content without losing the context of the main page. Our modal component handles focus trapping and accessibility for you.",
    tags: ["dialog", "popup", "overlay", "alert"],
    documentation: {
      props: [
        { name: "Dialog", type: "React.Component", defaultValue: "-", description: "The root component for the modal." },
        { name: "DialogTrigger", type: "React.Component", defaultValue: "-", description: "The button that opens the modal." },
        { name: "DialogContent", type: "React.Component", defaultValue: "-", description: "The content of the modal window." },
      ],
    },
    codeSnippets: {
      react: `<Dialog>
  <DialogTrigger>Open Modal</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Modal Title</DialogTitle>
    </DialogHeader>
    <p>Modal content here.</p>
  </DialogContent>
</Dialog>`,
      vue: `<template>
  <Modal title="Modal Title">
    <p>Modal content here.</p>
  </Modal>
</template>`,
      html: `<div class="modal">...</div>`,
    },
    reviews: [
      { id: 1, user: "David Smith", avatar: "user-4", rating: 5, text: "Handles all the accessibility concerns out of the box. A lifesaver!" },
      { id: 2, user: "Emily White", avatar: "user-5", rating: 4, text: "Very robust. Styling can be a bit tricky for complex cases." },
    ],
  },
  {
    id: "input",
    name: "Input",
    category: "Forms",
    description: "A form control for accepting text input from the user.",
    longDescription: "Input fields are essential for any form. The DesignHub Input component is styled for consistency and provides states for focus, disabled, and error conditions, making form creation a breeze.",
    tags: ["form", "text", "field", "control"],
    documentation: {
      props: [
        { name: "type", type: "string", defaultValue: "'text'", description: "The type of input (e.g., 'text', 'password', 'email')." },
        { name: "placeholder", type: "string", defaultValue: "-", description: "Placeholder text for the input." },
        { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables the input field." },
      ],
    },
    codeSnippets: {
      react: `<Input type="email" placeholder="Email" />`,
      vue: `<template><Input type="email" placeholder="Email" /></template>`,
      html: `<input type="email" placeholder="Email" class="input" />`,
    },
    reviews: [
      { id: 1, user: "Michael Brown", avatar: "user-6", rating: 5, text: "Simple, clean, and does the job perfectly." },
    ],
  },
  {
    id: "alert",
    name: "Alert",
    category: "Feedback",
    description: "Displays a prominent message to the user.",
    longDescription: "Alerts provide contextual feedback messages for typical user actions. The component comes with several pre-defined variants for success, info, warning, and error messages.",
    tags: ["notification", "message", "feedback", "warning"],
    documentation: {
      props: [
        { name: "variant", type: "'default' | 'destructive'", defaultValue: "'default'", description: "The visual style of the alert." },
        { name: "AlertTitle", type: "React.Component", defaultValue: "-", description: "The title of the alert." },
        { name: "AlertDescription", type: "React.Component", defaultValue: "-", description: "The main content of the alert." },
      ],
    },
    codeSnippets: {
      react: `<Alert variant="destructive">
  <AlertTitle>Error</AlertTitle>
  <AlertDescription>Your session has expired. Please log in again.</AlertDescription>
</Alert>`,
      vue: `<template><Alert variant="destructive">Error message</Alert></template>`,
      html: `<div class="alert alert-danger">...</div>`,
    },
    reviews: [
        { id: 1, user: "Sarah Lee", avatar: "user-1", rating: 5, text: "The variants are perfect for different feedback states. Very useful!" },
    ],
  },
];

export type Project = {
  id: number;
  title: string;
  description: string;
  imageUrlId: string;
  tags: string[];
};

export const projects: Project[] = [
  { id: 1, title: "FinTech Dashboard", description: "A comprehensive dashboard for financial analytics and reporting.", imageUrlId: "project-1", tags: ["React", "Analytics", "Dashboard"] },
  { id: 2, title: "E-commerce Store", description: "A modern, responsive e-commerce platform with a clean user interface.", imageUrlId: "project-2", tags: ["Vue", "Shopping", "Web"] },
  { id: 3, title: "SaaS Platform", description: "A collaborative platform for project management and team communication.", imageUrlId: "project-3", tags: ["Next.js", "Productivity", "SaaS"] },
  { id: 4, title: "Mobile Banking App", description: "A secure and intuitive mobile app for personal banking.", imageUrlId: "project-4", tags: ["React Native", "Finance", "Mobile"] },
];

export type Review = {
  id: number;
  user: string;
  avatarId: string;
  rating: number;
  text: string;
};

export const reviews: Review[] = [
  { id: 1, user: "Sarah Lee", avatarId: "user-1", rating: 5, text: "DesignHub has completely transformed our development workflow. We're building more consistent and beautiful UIs in a fraction of the time." },
  { id: 2, user: "John Doe", avatarId: "user-2", rating: 5, text: "The component quality is top-notch, and the documentation is incredibly clear. The AI stylist is a game-changer for quick mockups." },
  { id: 3, user: "Maria Garcia", avatarId: "user-3", rating: 4, text: "A fantastic design system. I wish there were more components, but the existing ones are solid. Highly recommended!" },
  { id: 4, user: "David Smith", avatarId: "user-4", rating: 5, text: "As a solo developer, DesignHub gives me the power of a full design team. The copy-paste code snippets are a huge time saver." },
  { id: 5, user: "Emily White", avatarId: "user-5", rating: 5, text: "The accessibility features are baked right in, which is a huge plus for our team. It makes building inclusive products so much easier." },
  { id: 6, user: "Michael Brown", avatarId: "user-6", rating: 4, text: "Great library! It's been a pleasure to work with. Some of the more complex components could use more examples, but overall it's excellent." },
];

export type Guide = {
    id: number;
    title: string;
    description: string;
    imageUrlId: string;
    category: string;
}

export const guides: Guide[] = [
    { id: 1, title: "Getting Started with DesignHub", description: "Learn how to install and configure DesignHub in your project in just a few minutes.", imageUrlId: "guide-1", category: "Basics" },
    { id: 2, title: "Theming and Customization", description: "Discover how to customize colors, fonts, and spacing to match your brand identity.", imageUrlId: "guide-2", category: "Theming" },
    { id: 3, title: "Building Accessible Forms", description: "A step-by-step guide to creating inclusive and user-friendly forms with our components.", imageUrlId: "guide-3", category: "Accessibility" },
    { id: 4, title: "Using the AI Stylist", description: "Leverage the power of AI to get instant feedback and component suggestions for your designs.", imageUrlId: "ai-stylist-placeholder", category: "AI Tools" },
]
