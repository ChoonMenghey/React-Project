// export interface SubMenuList {
//     name: string,
//     link: string,
// }
export interface MenuItem {
  name: string,
  icon: string,
  linkTo: string,
}

// export const menuItems: MenuItem[] = [
//     { name: "Home", icon: "🏠" },
//     { 
//     name: "Subscriptions", 
//     icon: "📺",
//     children: [
//       { name: "React Weekly", link: "/react" },
//       { name: "Tailwind Tips", link: "/tailwind" },
//       { name: "Web Dev Simplified", link: "/webdev" }
//     ] 
//   },
//   { 
//     name: "Playlists", 
//     icon: "📂",
//     children: [
//       { name: "Coding Music", link: "/music" },
//       { name: "Tutorials", link: "/tutorials" }
//     ] 
//   },
// ];

export const menuItems: MenuItem[] = [
  {
    name: "Dash Board",
    icon: "🏠",
    linkTo: "/"
  },
  {
    name: "Ticket",
    icon: "🗃️",
    linkTo: "/tickets"
  },
  {
    name: "Video",
    icon: "📺",
    linkTo: "/videos"
  },
  {
    name: "Profile",
    icon: "📂",
    linkTo: "/profile"
  },

  {
    name: "Setting",
    icon: "⚙️",
    linkTo: "/"
  },
]


