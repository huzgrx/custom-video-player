import {
  HomeIcon,
  ServerStackIcon,
  RectangleStackIcon,
} from "@heroicons/react/24/solid";
import { Dashboard } from "@/pages/home";

const icon = {
  className: "w-5 h-5 text-inherit",
};

export const routes = [
  {
    layout: "home",
    pages: [
      {
        icon: <HomeIcon {...icon} />,
        name: "ads",
        path: "/ads",
        element: <Dashboard />,
      },
    ],
  },
];

export default routes;
