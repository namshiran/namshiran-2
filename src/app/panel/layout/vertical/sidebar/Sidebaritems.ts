export interface ChildItem {
  id?: number | string;
  name?: string;
  icon?: any;
  children?: ChildItem[];
  item?: any;
  url?: any;
  color?: string;
  disabled?: boolean;
  subtitle?: string;
  badge?: boolean;
  badgeType?: string;
  badgeContent?: string;
}

export interface MenuItem {
  heading?: string;
  name?: string;
  icon?: any;
  id?: number;
  to?: string;
  items?: MenuItem[];
  children?: ChildItem[];
  url?: any;
  disabled?: boolean;
  subtitle?: string;
  badgeType?: string;
  badge?: boolean;
  badgeContent?: string;
}

import { uniqueId } from "lodash";

const SidebarContent: MenuItem[] = [
  {
    heading: "Home",
    children: [
      {
        name: "Modern",
        icon: "solar:widget-2-linear",
        id: uniqueId(),
        url: "/panel/",
      },
      {
        name: "eCommerce",
        icon: "solar:bag-5-linear",
        id: uniqueId(),
        url: "/panel/dashboards/eCommerce",
      },
      {
        name: "Music",
        icon: "solar:music-note-linear",
        id: uniqueId(),
        url: "/panel/dashboards/music",
      },
      {
        name: "General",
        icon: "solar:chart-linear",
        id: uniqueId(),
        url: "/panel/dashboards/general",
      },
      {
        name: "Front Pages",
        id: uniqueId(),
        icon: "solar:document-linear",
        children: [
          {
            id: uniqueId(),
            name: "Homepage",
            url: "/",
          },
          {
            id: uniqueId(),
            name: "About Us",
            url: "/about",
          },
          {
            id: uniqueId(),
            name: "Blog",
            url: "/blog",
          },
          {
            id: uniqueId(),
            name: "Blog Details",
            url: "/blog/detail/as-yen-tumbles-gadget-loving-japan-goes-for-secondhand-iphones-",
          },
          {
            id: uniqueId(),
            name: "Portfolio",
            url: "/portfolio",
          },
          {
            id: uniqueId(),
            name: "Pricing",
            url: "/pricing",
          },
          {
            id: uniqueId(),
            name: "Contact Us",
            url: "/contact",
          },
        ],
      },
    ],
  },
  {
    heading: "Apps",
    children: [
      {
        name: "AI",
        icon: "solar:star-circle-linear",
        id: uniqueId(),
        children: [
          {
            id: uniqueId(),
            name: "Chat",
            url: "/panel/apps/chat-ai",
            badge: true,
            badgeType: 'filled',
            badgeContent: 'New',
          },
          {
            id: uniqueId(),
            name: "Image ",
            url: "/panel/apps/image-ai",
            badge: true,
            badgeType: 'filled',
            badgeContent: 'New',
          },
        ],
      },
      {
        id: uniqueId(),
        name: "Calendar",
        icon: "solar:calendar-linear",
        url: "/panel/apps/calendar",
      },
      {
        id: uniqueId(),
        name: "Kanban",
        icon: "solar:server-minimalistic-linear",
        url: "/panel/apps/kanban",
      },
      {
        id: uniqueId(),
        name: "Chats",
        icon: "solar:dialog-linear",
        url: "/panel/apps/chats",
      },

      {
        id: uniqueId(),
        name: "Email",
        icon: "solar:letter-linear",
        url: "/panel/apps/email",
      },

      {
        id: uniqueId(),
        name: "Notes",
        icon: "solar:notes-linear",
        url: "/panel/apps/notes",
      },
      {
        id: uniqueId(),
        name: "Contacts",
        icon: "solar:users-group-rounded-linear",
        url: "/panel/apps/contacts",
      },
      {
        name: "Invoice",
        id: uniqueId(),
        icon: "solar:bill-list-linear",
        children: [
          {
            id: uniqueId(),
            name: "List",
            url: "/panel/apps/invoice/list",
          },
          {
            id: uniqueId(),
            name: "Details",
            url: "/panel/apps/invoice/detail/PineappleInc",
          },
          {
            id: uniqueId(),
            name: "Create",
            url: "/panel/apps/invoice/create",
          },
          {
            id: uniqueId(),
            name: "Edit",
            url: "/panel/apps/invoice/edit/PineappleInc",
          },
        ],
      },
      {
        name: "User Profile",
        id: uniqueId(),
        icon: "solar:user-circle-linear",
        children: [
          {
            id: uniqueId(),
            name: "Profile",
            url: "/panel/apps/user-profile/profile",
          },
          {
            id: uniqueId(),
            name: "Followers",
            url: "/panel/apps/user-profile/followers",
          },
          {
            id: uniqueId(),
            name: "Friends",
            url: "/panel/apps/user-profile/friends",
          },
          {
            id: uniqueId(),
            name: "Gallery",
            url: "/panel/apps/user-profile/gallery",
          },
        ],
      },

      {
        name: "Blogs",
        id: uniqueId(),
        icon: "solar:sort-by-alphabet-linear",
        children: [
          {
            id: uniqueId(),
            name: "Blog Post",
            url: "/panel/apps/blog/post",
          },
          {
            id: uniqueId(),
            name: "Blog Detail",
            url: "/panel/apps/blog/detail/streaming-video-way-before-it-was-cool-go-dark-tomorrow",
          },
          {
            id: uniqueId(),
            name: "Blog Edit",
            url: "/panel/apps/blog/edit",
          },
          {
            id: uniqueId(),
            name: "Blog Create",
            url: "/panel/apps/blog/create",
          },
          {
            id: uniqueId(),
            name: "Manage Blog",
            url: "/panel/apps/blog/manage-blog",
          },
        ],
      },
      {
        name: "Ecommerce",
        id: uniqueId(),
        icon: "solar:cart-large-2-linear",
        children: [
          {
            id: uniqueId(),
            name: "Shop",
            url: "/panel/apps/ecommerce/shop",
          },
          {
            id: uniqueId(),
            name: "Details",
            url: "/panel/apps/ecommerce/detail/3",
          },
          {
            id: uniqueId(),
            name: "List",
            url: "/panel/apps/ecommerce/list",
          },
          {
            id: uniqueId(),
            name: "Checkout",
            url: "/panel/apps/ecommerce/checkout",
          },
          {
            id: uniqueId(),
            name: "Add Product",
            url: "/panel/apps/ecommerce/addproduct",
          },
          {
            id: uniqueId(),
            name: "Edit Product",
            url: "/panel/apps/ecommerce/editproduct",
          },
        ],
      },
      {
        id: uniqueId(),
        name: "Tickets",
        icon: "solar:ticker-star-linear",
        url: "/panel/apps/tickets",
      },
      {
        id: uniqueId(),
        icon: "solar:bedside-table-2-linear",
        name: "Customers",
        url: "/panel/react-tables/user-datatable",
      },
      {
        id: uniqueId(),
        icon: "solar:bedside-table-4-linear",
        name: "Orders",
        url: "/panel/react-tables/order-datatable",
      },
    ],
  },
  {
    heading: "UI ELEMENTS",
    children: [
      {
        name: "ShadCn",
        id: uniqueId(),
        icon: "solar:slash-square-linear",
        children: [
          {
            id: uniqueId(),
            name: "Avatar",
            url: "https://tailwind-admin.com/components/shadcn/avatar",
          },
          {
            id: uniqueId(),
            name: "Badge",
            url: "https://tailwind-admin.com/components/shadcn/badge",
          },
          {
            id: uniqueId(),
            name: "Tooltip",
            url: "https://tailwind-admin.com/components/shadcn/tooltip",
          },
          {
            id: uniqueId(),
            name: "Skeleton",
            url: "https://tailwind-admin.com/components/shadcn/skeleton",
          },
          {
            id: uniqueId(),
            name: "Alert",
            url: "https://tailwind-admin.com/components/shadcn/alert",
          },
          {
            id: uniqueId(),
            name: "Progressbar",
            url: "https://tailwind-admin.com/components/shadcn/progressbar",
          },
          {
            id: uniqueId(),
            name: "Breadcrumb",
            url: "https://tailwind-admin.com/components/shadcn/breadcrumb",
          },
          {
            id: uniqueId(),
            name: "Tab",
            url: "https://tailwind-admin.com/components/shadcn/tab",
          },
          {
            id: uniqueId(),
            name: "Dropdown",
            url: "https://tailwind-admin.com/components/shadcn/dropdown",
          },
          {
            id: uniqueId(),
            name: "Accordion",
            url: "https://tailwind-admin.com/components/shadcn/accordion",
          },
          {
            id: uniqueId(),
            name: "Card",
            url: "https://tailwind-admin.com/components/shadcn/card",
          },
          {
            id: uniqueId(),
            name: "Carousel",
            url: "https://tailwind-admin.com/components/shadcn/carousel",
          },
          {
            id: uniqueId(),
            name: "Collapsible",
            url: "https://tailwind-admin.com/components/shadcn/collapsible",
          },
          {
            id: uniqueId(),
            name: "Dialogs",
            url: "https://tailwind-admin.com/components/shadcn/dialogs",
          },
          {
            id: uniqueId(),
            name: "Drawer",
            url: "https://tailwind-admin.com/components/shadcn/drawer",
          },
          {
            id: uniqueId(),
            name: "Datepicker",
            url: "https://tailwind-admin.com/components/shadcn/datepicker",
          },
        ],
      },
      // {
      //   name: "Flowbite",
      //   id: uniqueId(),
      //   icon: "solar:snowflake-linear",
      //   children: [
      //     {
      //       id: uniqueId(),
      //       name: "Badge",
      //       url: "https://tailwind-admin.com/components/flowbite/badge",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Avatar",
      //       url: "https://tailwind-admin.com/components/flowbite/avatar",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "List Group",
      //       url: "https://tailwind-admin.com/components/flowbite/listgroup",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Popover",
      //       url: "https://tailwind-admin.com/components/flowbite/popover",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Toast",
      //       url: "https://tailwind-admin.com/components/flowbite/toast",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Tooltip",
      //       url: "https://tailwind-admin.com/components/flowbite/tooltip",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Alert",
      //       url: "https://tailwind-admin.com/components/flowbite/alert",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Modals",
      //       url: "https://tailwind-admin.com/components/flowbite/modals",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Progressbar",
      //       url: "https://tailwind-admin.com/components/flowbite/progressbar",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Spinner",
      //       url: "https://tailwind-admin.com/components/flowbite/spinner",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Breadcrumb",
      //       url: "https://tailwind-admin.com/components/flowbite/breadcrumb",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Pagination",
      //       url: "https://tailwind-admin.com/components/flowbite/pagination",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Tab",
      //       url: "https://tailwind-admin.com/components/flowbite/tab",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Dropdown",
      //       url: "https://tailwind-admin.com/components/flowbite/dropdown",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Sidebar",
      //       url: "https://tailwind-admin.com/components/flowbite/sidebar",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Tab",
      //       url: "https://tailwind-admin.com/components/flowbite/tab",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Dropdown",
      //       url: "https://tailwind-admin.com/components/flowbite/dropdown",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Sidebar",
      //       url: "https://tailwind-admin.com/components/flowbite/sidebar",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Navbar",
      //       url: "https://tailwind-admin.com/components/flowbite/navbar",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Megamenu",
      //       url: "https://tailwind-admin.com/components/flowbite/megamenu",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Footer",
      //       url: "https://tailwind-admin.com/components/flowbite/footer",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Accordian",
      //       url: "https://tailwind-admin.com/components/flowbite/accordian",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Tables",
      //       url: "https://tailwind-admin.com/components/flowbite/tables",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Card",
      //       url: "https://tailwind-admin.com/components/flowbite/card",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Banner",
      //       url: "https://tailwind-admin.com/components/flowbite/banner",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Drawer",
      //       url: "https://tailwind-admin.com/components/flowbite/drawer",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Carousel",
      //       url: "https://tailwind-admin.com/components/flowbite/carousel",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Datepicker",
      //       url: "https://tailwind-admin.com/components/flowbite/datepicker",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Timeline",
      //       url: "https://tailwind-admin.com/components/flowbite/timeline",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "KBD",
      //       url: "https://tailwind-admin.com/components/flowbite/kbd",
      //     },
      //   ],
      // },
      // {
      //   name: "Headless",
      //   id: uniqueId(),
      //   icon: "solar:pip-2-linear",
      //   children: [
      //     {
      //       id: uniqueId(),
      //       name: "Popover",
      //       url: "https://tailwind-admin.com/components/headlessui/popover",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Disclosure",
      //       url: "https://tailwind-admin.com/components/headlessui/disclosure",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Transition",
      //       url: "https://tailwind-admin.com/components/headlessui/transition",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Dialog",
      //       url: "https://tailwind-admin.com/components/headlessui/dialog",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Dropdown",
      //       url: "https://tailwind-admin.com/components/headlessui/dropdown",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Tabs",
      //       url: "https://tailwind-admin.com/components/headlessui/tabs",
      //     },
      //   ],
      // },
      {
        name: "Animated Comp",
        id: uniqueId(),
        icon: "solar:reel-linear",
        children: [
          {
            id: uniqueId(),
            name: "Button",
            url: "https://tailwind-admin.com/animated-components/buttons",
          },
          {
            id: uniqueId(),
            name: "Card",
            url: "https://tailwind-admin.com/animated-components/cards",
          },
          {
            id: uniqueId(),
            name: "Text",
            url: "https://tailwind-admin.com/animated-components/text",
          },
          {
            id: uniqueId(),
            name: "Tables",
            url: "https://tailwind-admin.com/animated-components/tables",
          },
          {
            id: uniqueId(),
            name: "Tooltip",
            url: "https://tailwind-admin.com/animated-components/tooltip",
          },
          {
            id: uniqueId(),
            name: "Lists",
            url: "https://tailwind-admin.com/animated-components/lists",
          },
          {
            id: uniqueId(),
            name: "Links",
            url: "https://tailwind-admin.com/animated-components/links",
          },
          {
            id: uniqueId(),
            name: "Slider",
            url: "https://tailwind-admin.com/animated-components/slider",
          },
          {
            id: uniqueId(),
            name: "Forms",
            url: "https://tailwind-admin.com/animated-components/forms",
          },
        ],
      },
    ],
  },
  {
    heading: "FORM ELEMENTS",
    children: [
      {
        name: "Shadcn Forms",
        id: uniqueId(),
        icon: "solar:banknote-2-linear",
        children: [
          {
            id: uniqueId(),
            name: "Button",
            url: "https://tailwind-admin.com/components/shadcn/buttons",
          },
          {
            id: uniqueId(),
            name: "Input",
            url: "https://tailwind-admin.com/components/shadcn/input",
          },
          {
            id: uniqueId(),
            name: "Select",
            url: "https://tailwind-admin.com/components/shadcn/select",
          },
          {
            id: uniqueId(),
            name: "Checkbox",
            url: "https://tailwind-admin.com/components/shadcn/checkbox",
          },
          {
            id: uniqueId(),
            name: "Radio",
            url: "https://tailwind-admin.com/components/shadcn/radio",
          },
          {
            id: uniqueId(),
            name: "Combobox",
            url: "https://tailwind-admin.com/components/shadcn/combobox",
          },
          {
            id: uniqueId(),
            name: "Command",
            url: "https://tailwind-admin.com/components/shadcn/command",
          },
        ],
      },
      // {
      //   name: "Flowbite Forms",
      //   id: uniqueId(),
      //   icon: "solar:notification-unread-lines-linear",
      //   children: [
      //     {
      //       id: uniqueId(),
      //       name: "Button",
      //       url: "https://tailwind-admin.com/components/flowbite/buttons",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Button Group",
      //       url: "https://tailwind-admin.com/components/flowbite/button-group",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Checkbox",
      //       url: "https://tailwind-admin.com/components/flowbite/checkbox",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Radio",
      //       url: "https://tailwind-admin.com/components/flowbite/radio",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Rating",
      //       url: "https://tailwind-admin.com/components/flowbite/rating",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Toggle Switch",
      //       url: "https://tailwind-admin.com/components/flowbite/toggle-switch",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Input",
      //       url: "https://tailwind-admin.com/components/flowbite/input",
      //     },
      //   ],
      // },
      // {
      //   name: "Headless Forms",
      //   id: uniqueId(),
      //   icon: "solar:code-file-linear",
      //   children: [
      //     {
      //       id: uniqueId(),
      //       name: "Button",
      //       url: "https://tailwind-admin.com/components/headlessui/buttons",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Input",
      //       url: "https://tailwind-admin.com/components/headlessui/input",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Textarea",
      //       url: "https://tailwind-admin.com/components/headlessui/textarea",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Checkbox",
      //       url: "https://tailwind-admin.com/components/headlessui/checkbox",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Radio Group",
      //       url: "https://tailwind-admin.com/components/headlessui/radiogroup",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "switch",
      //       url: "https://tailwind-admin.com/components/headlessui/switch",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Fieldset",
      //       url: "https://tailwind-admin.com/components/headlessui/fieldset",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Combobox",
      //       url: "https://tailwind-admin.com/components/headlessui/combobox",
      //     },
      //     {
      //       id: uniqueId(),
      //       name: "Select",
      //       url: "https://tailwind-admin.com/components/headlessui/select",
      //     },
      //   ],
      // },
      {
        name: "Form layouts",
        id: uniqueId(),
        icon: "solar:documents-linear",
        children: [
          {
            id: uniqueId(),
            name: "Forms Layouts",
            url: "/panel/forms/form-layouts",
          },
          {
            id: uniqueId(),
            name: "Forms Horizontal",
            url: "/panel/forms/form-horizontal",
          },
          {
            id: uniqueId(),
            name: "Forms Vertical",
            url: "/panel/forms/form-vertical",
          },
          {
            id: uniqueId(),
            name: "Form Validation",
            url: "/panel/forms/form-validation",
          },
          {
            id: uniqueId(),
            name: 'Form Examples',
            url: 'https://tailwind-admin.com/components/shadcn/generated-forms/form-examples',
          },
          {
            id: uniqueId(),
            name: 'Repeater Forms',
            url: 'https://tailwind-admin.com/components/shadcn/generated-forms/repeater-forms',
          },
          {
            id: uniqueId(),
            name: 'Form Wizard',
            url: 'https://tailwind-admin.com/components/shadcn/generated-forms/form-wizard',
          },
        ],
      },
      {
        name: "Form Addons",
        id: uniqueId(),
        icon: "solar:file-favourite-linear",
        children: [
          {
            id: uniqueId(),
            name: "Select2",
            url: "/panel/forms/form-select2",
          },
          {
            id: uniqueId(),
            name: "Autocomplete",
            url: "/panel/forms/form-autocomplete",
          },
          {
            id: uniqueId(),
            name: "Dropzone",
            url: "/panel/forms/form-dropzone",
          },
        ],
      },
    ],
  },
  {
    heading: "Widgets",
    children: [
      {
        name: "Cards",
        id: uniqueId(),
        icon: "solar:card-linear",
        children: [
          {
            id: uniqueId(),
            name: "Top Cards",
            url: "https://tailwind-admin.com/ui-blocks/card#topCards",
          },
          {
            id: uniqueId(),
            name: "Best Selling Product Card",
            url: "https://tailwind-admin.com/ui-blocks/card#bestsellingproduct",
          },
          {
            id: uniqueId(),
            name: "Payment Gatways Cards",
            url: "https://tailwind-admin.com/ui-blocks/card#paymentgateway",
          },
          {
            id: uniqueId(),
            name: "Blog Cards",
            url: "https://tailwind-admin.com/ui-blocks/card#blogcards",
          },
          {
            id: uniqueId(),
            name: "Products Cards",
            url: "https://tailwind-admin.com/ui-blocks/card#productscards",
          },
          {
            id: uniqueId(),
            name: "Music Cards",
            url: "https://tailwind-admin.com/ui-blocks/card#musiccards",
          },
          {
            id: uniqueId(),
            name: "Profile Cards",
            url: "https://tailwind-admin.com/ui-blocks/card#profilecards",
          },
          {
            id: uniqueId(),
            name: "User Cards",
            url: "https://tailwind-admin.com/ui-blocks/card#usercards",
          },
          {
            id: uniqueId(),
            name: "Social Cards",
            url: "https://tailwind-admin.com/ui-blocks/card#socialcards",
          },
          {
            id: uniqueId(),
            name: "Settings Cards",
            url: "https://tailwind-admin.com/ui-blocks/card#settingscard",
          },
          {
            id: uniqueId(),
            name: "Gift Cards",
            url: "https://tailwind-admin.com/ui-blocks/card#giftcards",
          },
          {
            id: uniqueId(),
            name: "Upcomming Activity Cards",
            url: "https://tailwind-admin.com/ui-blocks/card#upcommingactcard",
          },
          {
            id: uniqueId(),
            name: "Recent Transaction Card",
            url: "https://tailwind-admin.com/ui-blocks/card#recenttransactioncard",
          },
          {
            id: uniqueId(),
            name: "Recent Comment Card",
            url: "https://tailwind-admin.com/ui-blocks/card#recentcommentcard",
          },
          {
            id: uniqueId(),
            name: "Task List",
            url: "https://tailwind-admin.com/ui-blocks/card#tasklist",
          },
          {
            id: uniqueId(),
            name: "Recent Messages",
            url: "https://tailwind-admin.com/ui-blocks/card#recentmessages",
          },
          {
            id: uniqueId(),
            name: "User info Card",
            url: "https://tailwind-admin.com/ui-blocks/card#userinfocard",
          },
          {
            id: uniqueId(),
            name: "Social Card",
            url: "https://tailwind-admin.com/ui-blocks/card#socialcard",
          },
          {
            id: uniqueId(),
            name: "Feed Card",
            url: "https://tailwind-admin.com/ui-blocks/card#feedcard",
          },
          {
            id: uniqueId(),
            name: "Poll of Week Card",
            url: "https://tailwind-admin.com/ui-blocks/card#pollofweekcard",
          },
          {
            id: uniqueId(),
            name: "Result of Poll",
            url: "https://tailwind-admin.com/ui-blocks/card#resultofpoll",
          },
          {
            id: uniqueId(),
            name: "Social Post Card",
            url: "https://tailwind-admin.com/ui-blocks/card#socialpostcard",
          },
        ],
      },
      {
        name: "Banners",
        id: uniqueId(),
        icon: "solar:object-scan-linear",
        children: [
          {
            id: uniqueId(),
            name: "Greeting Banner",
            url: "https://tailwind-admin.com/ui-blocks/banner#greetingbanner",
          },
          {
            id: uniqueId(),
            name: "Download Banner",
            url: "https://tailwind-admin.com/ui-blocks/banner#downloadbanner",
          },
          {
            id: uniqueId(),
            name: "Empty Cart Banner",
            url: "https://tailwind-admin.com/ui-blocks/banner#emptybanner",
          },
          {
            id: uniqueId(),
            name: "Error Banner",
            url: "https://tailwind-admin.com/ui-blocks/banner#errorbanner",
          },
          {
            id: uniqueId(),
            name: "Notifications Banner",
            url: "https://tailwind-admin.com/ui-blocks/banner#notificationsbanner",
          },
          {
            id: uniqueId(),
            name: "Greeting Banner 2",
            url: "https://tailwind-admin.com/ui-blocks/banner#greetingbanner2",
          },
        ],
      },
      {
        name: "Charts",
        id: uniqueId(),
        icon: "solar:pie-chart-2-linear",
        children: [
          {
            id: uniqueId(),
            name: "Revenue Updates Chart",
            url: "https://tailwind-admin.com/ui-blocks/chart#revenueupdateschart",
          },
          {
            id: uniqueId(),
            name: "Yarly Breakup Chart",
            url: "https://tailwind-admin.com/ui-blocks/chart#yarlybreakupchart",
          },
          {
            id: uniqueId(),
            name: "Monthly Earning Chart",
            url: "https://tailwind-admin.com/ui-blocks/chart#monthlyearning",
          },
          {
            id: uniqueId(),
            name: "Yarly Sales Chart",
            url: "https://tailwind-admin.com/ui-blocks/chart#yearlysaleschart",
          },
          {
            id: uniqueId(),
            name: "Current Year Chart",
            url: "https://tailwind-admin.com/ui-blocks/chart#currentyear",
          },
          {
            id: uniqueId(),
            name: "Weekly Stats Chart",
            url: "https://tailwind-admin.com/ui-blocks/chart#weeklystatschart",
          },
          {
            id: uniqueId(),
            name: "Expance Chart",
            url: "https://tailwind-admin.com/ui-blocks/chart#expancechart",
          },
          {
            id: uniqueId(),
            name: "Customers Chart",
            url: "https://tailwind-admin.com/ui-blocks/chart#customerschart",
          },
          {
            id: uniqueId(),
            name: "Earned Chart",
            url: "https://tailwind-admin.com/ui-blocks/chart#revenuechart",
          },
          {
            id: uniqueId(),
            name: "Follower Chart",
            url: "https://tailwind-admin.com/ui-blocks/chart#followerchart",
          },
          {
            id: uniqueId(),
            name: "Visit Chart",
            url: "https://tailwind-admin.com/ui-blocks/chart#visitchart",
          },
          {
            id: uniqueId(),
            name: "Income Chart",
            url: "https://tailwind-admin.com/ui-blocks/chart#incomechart",
          },
          {
            id: uniqueId(),
            name: "Impressions Chart",
            url: "https://tailwind-admin.com/ui-blocks/chart#impressionschart",
          },
          {
            id: uniqueId(),
            name: "Sales Overviewchart",
            url: "https://tailwind-admin.com/ui-blocks/chart#salesoverviewchart",
          },
          {
            id: uniqueId(),
            name: "Total Earnings Chart",
            url: "https://tailwind-admin.com/ui-blocks/chart#totalearningschart",
          },
        ],
      },
    ],
  },
  {
    heading: "TABLES",
    children: [
      // {
      //   name: "Flowbite Tables",
      //   id: uniqueId(),
      //   icon: "solar:widget-add-linear",
      //   children: [
      //     {
      //       name: "Basic Tables",
      //       id: uniqueId(),
      //       url: "/panel/tables/basic",
      //     },
      //     {
      //       name: "Striped Rows Table",
      //       id: uniqueId(),
      //       url: "/panel/tables/striped-row",
      //     },
      //     {
      //       name: "Hover Table",
      //       id: uniqueId(),
      //       url: "/panel/tables/hover-table",
      //     },
      //     {
      //       name: "Checkbox Table",
      //       id: uniqueId(),
      //       url: "/panel/tables/checkbox-table",
      //     },
      //   ],
      // },
      {
        name: "Shadcn Tables",
        id: uniqueId(),
        icon: "solar:tablet-linear",
        children: [
          {
            name: "Basic Table",
            id: uniqueId(),
            url: "/panel/shadcn-tables/basic",
          },
        ],
      },
      {
        name: "React Tables",
        id: uniqueId(),
        icon: "solar:chart-square-linear",
        children: [
          {
            id: uniqueId(),
            name: "Basic",
            url: "/panel/react-tables/basic",
          },
          {
            id: uniqueId(),
            name: "Dense",
            url: "/panel/react-tables/dense",
          },
          {
            id: uniqueId(),
            name: "Sorting",
            url: "/panel/react-tables/sorting",
          },
          {
            id: uniqueId(),
            name: "Filtering",
            url: "/panel/react-tables/filtering",
          },
          {
            id: uniqueId(),
            name: "Pagination",
            url: "/panel/react-tables/pagination",
          },
          {
            id: uniqueId(),
            name: "Row Selection",
            url: "/panel/react-tables/row-selection",
          },
          {
            id: uniqueId(),
            name: "Column Visibility",
            url: "/panel/react-tables/columnvisibility",
          },
          {
            id: uniqueId(),
            name: "Editable",
            url: "/panel/react-tables/editable",
          },
          {
            id: uniqueId(),
            name: "Sticky",
            url: "/panel/react-tables/sticky",
          },
          {
            id: uniqueId(),
            name: "Drag & Drop",
            url: "/panel/react-tables/drag-drop",
          },
          {
            id: uniqueId(),
            name: "Empty",
            url: "/panel/react-tables/empty",
          },
          {
            id: uniqueId(),
            name: "Expanding",
            url: "/panel/react-tables/expanding",
          },
        ],
      },
    ],
  },
  {
    heading: "Charts",
    children: [
      {
        name: "ApexCharts",
        id: uniqueId(),
        icon: "solar:pie-chart-3-linear",
        children: [
          {
            id: uniqueId(),
            name: "Line Chart",
            url: "/panel/charts/apex-charts/line",
          },
          {
            id: uniqueId(),
            name: "Area Chart",
            url: "/panel/charts/apex-charts/area",
          },
          {
            id: uniqueId(),
            name: "Gradient Chart",
            url: "/panel/charts/apex-charts/gradient",
          },
          {
            id: uniqueId(),
            name: "Candlestick",
            url: "/panel/charts/apex-charts/candlestick",
          },
          {
            id: uniqueId(),
            name: "Column",
            url: "/panel/charts/apex-charts/column",
          },
          {
            id: uniqueId(),
            name: "Doughnut & Pie",
            url: "/panel/charts/apex-charts/doughnut",
          },
          {
            id: uniqueId(),
            name: "Radialbar & Radar",
            url: "/panel/charts/apex-charts/radialbar",
          },
        ],
      },
      {
        name: "Shadcn Charts",
        id: uniqueId(),
        icon: "solar:chart-2-linear",
        children: [
          {
            id: uniqueId(),
            name: "Line Chart",
            url: "/panel/charts/shadcn/line",
          },
          {
            id: uniqueId(),
            name: "Area Chart",
            url: "/panel/charts/shadcn/area",
          },
          // {
          //   id: uniqueId(),
          //   name: "Gradient Chart",
          //   url: "/panel/charts/apex-charts/gradient",
          // },
          {
            id: uniqueId(),
            name: "Radar",
            url: "/panel/charts/shadcn/radar",
          },
          {
            id: uniqueId(),
            name: "Bar",
            url: "/panel/charts/shadcn/bar",
          },
          {
            id: uniqueId(),
            name: "Doughnut & Pie",
            url: "/panel/charts/shadcn/pie",
          },
          {
            id: uniqueId(),
            name: "Radialbar & Radar",
            url: "/panel/charts/shadcn/radial",
          },
        ],
      },
    ],
  },
  {
    heading: "Pages",
    children: [
      {
        name: "Account Setting",
        icon: "solar:settings-minimalistic-linear",
        id: uniqueId(),
        url: "/panel/theme-pages/account-settings",
      },
      {
        name: "FAQ",
        icon: "solar:question-circle-linear",
        id: uniqueId(),
        url: "/panel/theme-pages/faq",
      },
      {
        name: "Pricing",
        icon: "solar:tag-price-linear",
        id: uniqueId(),
        url: "/panel/theme-pages/pricing",
      },
      {
        name: "Landingpage",
        icon: "solar:three-squares-linear",
        id: uniqueId(),
        url: "/panel/landingpage",
      },
      {
        name: "Roll Base Access",
        icon: "solar:accessibility-linear",
        id: uniqueId(),
        url: "/panel/theme-pages/casl",
      },
      {
        id: uniqueId(),
        name: "Integrations",
        icon: "solar:home-add-linear",
        url: "/panel/theme-pages/inetegration",
        badge: true,
        badgeType: 'filled',
        badgeContent: 'New',
      },
      {
        id: uniqueId(),
        name: "API Keys",
        icon: "solar:key-linear",
        url: "/panel/theme-pages/apikey",
        badge: true,
        badgeType: 'filled',
        badgeContent: 'New',
      },
    ],
  },
  {
    heading: "Icons",
    children: [
      {
        id: uniqueId(),
        name: "Iconify Icons",
        icon: "solar:structure-linear",
        url: "/panel/icons/iconify",
      },
    ],
  },
  {
    heading: "Auth",
    children: [
      {
        id: uniqueId(),
        name: "Error",
        icon: "solar:link-broken-minimalistic-linear",
        url: "/panel/auth/error",
      },
      {
        name: "Login",
        id: uniqueId(),
        icon: "solar:login-2-linear",
        children: [
          {
            id: uniqueId(),
            name: "Side Login",
            url: "/panel/auth/auth1/login",
          },
          {
            id: uniqueId(),
            name: "Boxed Login",
            url: "/panel/auth/auth2/login",
          },
        ],
      },
      {
        name: "Register",
        id: uniqueId(),
        icon: "solar:user-plus-rounded-linear",
        children: [
          {
            id: uniqueId(),
            name: "Side Register",
            url: "/panel/auth/auth1/register",
          },
          {
            id: uniqueId(),
            name: "Boxed Register",
            url: "/panel/auth/auth2/register",
          },
        ],
      },
      {
        name: "Forgot Password",
        id: uniqueId(),
        icon: "solar:password-linear",
        children: [
          {
            id: uniqueId(),
            name: "Side Forgot Pwd",
            url: "/panel/auth/auth1/forgot-password",
          },
          {
            id: uniqueId(),
            name: "Boxed Forgot Pwd",
            url: "/panel/auth/auth2/forgot-password",
          },
        ],
      },
      {
        name: "Two Steps",
        id: uniqueId(),
        icon: "solar:shield-keyhole-minimalistic-linear",
        children: [
          {
            id: uniqueId(),
            name: "Side Two Steps",
            url: "/panel/auth/auth1/two-steps",
          },
          {
            id: uniqueId(),
            name: "Boxed Two Steps",
            url: "/panel/auth/auth2/two-steps",
          },
        ],
      },
      {
        id: uniqueId(),
        name: "Maintenance",
        icon: "solar:settings-linear",
        url: "/panel/auth/maintenance",
      },
    ],
  },
];

export default SidebarContent;
