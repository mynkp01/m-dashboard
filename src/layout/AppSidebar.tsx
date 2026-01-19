"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Allorder,
  BoxCubeIcon,
  ChevronDownIcon,
  Delivery,
  Discount,
  GridIcon,
  HorizontaLDots,
  Invoice,
  Item,
  Menu,
  Message,
  Outlet,
  PieChartIcon,
  PlugInIcon,
  QrScanner,
  Tax,
  UserData
} from "../assets/icons/index";
import { useSidebar } from "../context/SidebarContext";

type SubNavItem = {
  name: string;
  icon?: React.ReactNode;
  path?: string;
  pro?: boolean;
  new?: boolean;
  subItems?: { name: string; path: string; pro?: boolean; new?: boolean }[];
};

type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  roles?: string[];
  subItems?: SubNavItem[];
  isDefault?: boolean;
};

const navItems: NavItem[] = [
  {
    icon: <GridIcon />,
    name: "Dashboard",
     path: "/",
  },
  {
    icon: <Message />,
    name: "Chat",
    path: "/message",
  },
];

const OutletMenu: NavItem[] = [
  {
    icon: <Outlet />,
    name: "Manage Outlets",
    path:"/manageoutlets"
  },
  {
    icon: <Menu />,
    name: "Manage Menu",
    subItems: [
      { name: "Menu Category", path: "/menucategory", pro: false },
      { name: "Menu Items", path: "/menuitems", pro: false },
    ],
  },
  
];
const ordersItems: NavItem[] = [
  {
    icon: <PieChartIcon />,
    name: "Dine-In Orders",
    path: "/dineinorders"
  },
  {
    icon: <QrScanner />,
    name: "QR Orders",
    path: "/qrorders"
  },
  {
    icon: <PlugInIcon />,
    name: "Takeaway Orders",
    path: "/takeawayorders"
  },
  {
    icon: <Delivery />,
    name: "Delivery Orders",
    path: "/deliveryorders"
  },
  {
    icon: <PlugInIcon />,
    name: "Aggregator",
    path: "/aggregator"
  },
];
const reportsItems: NavItem[] = [
  {
    icon: <Outlet />,
    name: "Outlets Report",
    path: "/outletsreport"
  },
  {
    icon: <Item />,
    name: "Item Sell Report",
    path: "/itemsellreport"
  },
  {
    icon: <Allorder />,
    name: "All Orders Report",
    path: "/allordersreport"
  },
  {
    icon: <Tax />,
    name: "Tax Report",
    path: "/taxreport"
  },
];
const customerreportItems: NavItem[] = [
  {
    icon: <UserData />,
    name: "Customer Data",
    path: "/customerdata"
  },
  {
    icon: <BoxCubeIcon />,
    name: "Outlet Review",
    path: "/outletreview"
  },
  {
    icon: <Discount />,
    name: "Discount",
    path: "/discount"
  },
];
const settingItems: NavItem[] = [
  {
    icon: <Invoice />,
    name: "Invoice Setting",
    path: "/invoicesetting"
  },
  {
    icon: <BoxCubeIcon />,
    name: "Subscription Plan",
    path: "/subscriptionpaln"
  },
];


const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const pathname = usePathname();

  const renderMenuItems = (
    navItems: NavItem[],
    menuType: "main" | "orders" | "manageoutlets" | "reports" | "customerreport" | "setting"
  ) => (
    <ul className="flex flex-col gap-1">
      {navItems.map((nav, index) => (
        <li key={nav.name} className="w-full">
          {nav.subItems ? (
            <button
              onClick={() => handleSubmenuToggle(index, menuType)}
              className={`menu-item group hover:scale-[1.01] micro-bounce  ${
                openSubmenu?.type === menuType && openSubmenu?.index === index
                  ? "menu-item-active"
                  : "menu-item-inactive"
              } cursor-pointer ${
                !isExpanded && !isHovered
                  ? "lg:justify-center"
                  : "lg:justify-start"
              }`}
            >
              <span
                className={` ${
                  openSubmenu?.type === menuType && openSubmenu?.index === index
                    ? "menu-item-icon-active"
                    : "menu-item-icon-inactive"
                }`}
              >
                {nav.icon}
              </span>
              {(isExpanded || isHovered || isMobileOpen) && (
                <span className={`menu-item-text`}>{nav.name}</span>
              )}
              {(isExpanded || isHovered || isMobileOpen) && (
                <ChevronDownIcon
                  className={`ml-auto w-5 h-5 transition-transform duration-200  ${
                    openSubmenu?.type === menuType &&
                    openSubmenu?.index === index
                      ? "rotate-180 text-brand-500"
                      : ""
                  }`}
                />
              )}
            </button>
          ) : (
            nav.path && (
              <Link
                href={nav.path}
                className={`menu-item group hover:scale-[1.01] micro-bounce ${
                  isActive(nav.path) ? "menu-item-active" : "menu-item-inactive"
                }`}
              >
                <span
                  className={`${
                    isActive(nav.path)
                      ? "menu-item-icon-active"
                      : "menu-item-icon-inactive"
                  }`}
                >
                  {nav.icon}
                </span>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <span className={`menu-item-text`}>{nav.name}</span>
                )}
              </Link>
            )
          )}
          {nav.subItems && (isExpanded || isHovered || isMobileOpen) && (
            <div
              ref={(el) => {
                subMenuRefs.current[`${menuType}-${index}`] = el;
              }}
              className="overflow-hidden transition-all duration-300"
              style={{
                height:
                  openSubmenu?.type === menuType && openSubmenu?.index === index
                    ? `${subMenuHeight[`${menuType}-${index}`]}px`
                    : "0px",
              }}
            >
              <ul className="mt-2 space-y-1 ml-4">
                {nav.subItems.map((subItem) => (
                  <li key={subItem.name}>
                    {subItem.path && (
                      <Link
                        href={subItem.path}
                        className={`menu-dropdown-item hover:scale-[1.02] micro-bounce ${
                          isActive(subItem.path)
                            ? "menu-dropdown-item-active"
                            : "menu-dropdown-item-inactive"
                        }`}
                      >
                      {subItem.name}
                      <span className="flex items-center gap-1 ml-auto">
                        {subItem.new && (
                          <span
                            className={`ml-auto ${
                              isActive(subItem.path)
                                ? "menu-dropdown-badge-active"
                                : "menu-dropdown-badge-inactive"
                            } menu-dropdown-badge `}
                          >
                            new
                          </span>
                        )}
                        {subItem.pro && (
                          <span
                            className={`ml-auto ${
                              isActive(subItem.path)
                                ? "menu-dropdown-badge-active"
                                : "menu-dropdown-badge-inactive"
                            } menu-dropdown-badge `}
                          >
                            pro
                          </span>
                        )}
                      </span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </li>
      ))}
    </ul>
  );

  const [openSubmenu, setOpenSubmenu] = useState<{
    type: "main" | "orders" | "manageoutlets" | "reports" | "customerreport" | "setting";
    index: number;
  } | null>(null);
  const [subMenuHeight, setSubMenuHeight] = useState<Record<string, number>>(
    {}
  );
  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // const isActive = (path: string) => path === pathname;
   const isActive = useCallback(
  (path: string) => pathname === path || pathname.startsWith(path + "/"),
  [pathname]
);


  useEffect(() => {
    // Check if the current path matches any submenu item
    let submenuMatched = false;
    ["main", "orders", "manageoutlets", "reports", "customerreport", "setting"].forEach((menuType) => {
      const items = menuType === "main" ? navItems : ordersItems;
      items.forEach((nav, index) => {
        if (nav.subItems) {
          nav.subItems.forEach((subItem) => {
            if (subItem.path && isActive(subItem.path)) {
              setOpenSubmenu({
                type: menuType as "main" | "orders" | "manageoutlets" | "reports" | "customerreport" | "setting",
                index,
              });
              submenuMatched = true;
            }
          });
        }
      });
    });

    // If no submenu item matches, close the open submenu
    if (!submenuMatched) {
      setOpenSubmenu(null);
    }
  }, [pathname,isActive]);

  useEffect(() => {
    // Set the height of the submenu items when the submenu is opened
    if (openSubmenu !== null) {
      const key = `${openSubmenu.type}-${openSubmenu.index}`;
      if (subMenuRefs.current[key]) {
        setSubMenuHeight((prevHeights) => ({
          ...prevHeights,
          [key]: subMenuRefs.current[key]?.scrollHeight || 0,
        }));
      }
    }
  }, [openSubmenu]);

  const handleSubmenuToggle = (index: number, menuType: "main" | "orders" | "manageoutlets" | "reports" | "customerreport" | "setting") => {
    setOpenSubmenu((prevOpenSubmenu) => {
      if (
        prevOpenSubmenu &&
        prevOpenSubmenu.type === menuType &&
        prevOpenSubmenu.index === index
      ) {
        return null;
      }
      return { type: menuType, index };
    });
  };

  return (
    <aside
      className={`fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200 
        ${
          isExpanded || isMobileOpen
            ? "w-[290px]"
            : isHovered
            ? "w-[290px]"
            : "w-[90px]"
        }
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`py-8 flex  ${
          !isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
        }`}
      >
        <Link href="/">
          {isExpanded || isHovered || isMobileOpen ? (
            <>
              <Image
                className="dark:hidden"
                src="/tailadmin-nextjs/images/logo/logo.svg"
                alt="Logo"
                width={150}
                height={40}
              />
              <Image
                className="hidden dark:block"
                src="/tailadmin-nextjs/images/logo/logo-dark.svg"
                alt="Logo"
                width={150}
                height={40}
              />
            </>
          ) : (
            <Image
              src="/tailadmin-nextjs/images/logo/logo-icon.svg"
              alt="Logo"
              width={32}
              height={32}
            />
          )}
        </Link>
      </div>
      <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
        <nav className="mb-6">
          <div className="flex flex-col gap-3">
            <div>
              <h2
                className={`text-xs uppercase flex leading-[20px] text-gray-400 ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  ""
                ) : (
                  <HorizontaLDots />
                )}
              </h2>
              {renderMenuItems(navItems, "main")}
            </div>
            <div>
              <h2
                className={`mb-2 text-xs uppercase flex leading-[20px] text-gray-400 ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Manage Outlets"
                ) : (
                  <HorizontaLDots />
                )}
              </h2>
              {renderMenuItems(OutletMenu, "manageoutlets")}
            </div>
            <div>
              <h2
                className={`mb-2 text-xs uppercase flex leading-[20px] text-gray-400 ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Orders"
                ) : (
                  <HorizontaLDots />
                )}
              </h2>
              {renderMenuItems(ordersItems, "orders")}
            </div>
            <div>
              <h2
                className={`mb-2 text-xs uppercase flex leading-[20px] text-gray-400 ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Reports"
                ) : (
                  <HorizontaLDots />
                )}
              </h2>
              {renderMenuItems(reportsItems, "reports")}
            </div>
            <div>
              <h2
                className={`mb-2 text-xs uppercase flex leading-[20px] text-gray-400 ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Customer Report"
                ) : (
                  <HorizontaLDots />
                )}
              </h2>
              {renderMenuItems(customerreportItems, "customerreport")}
            </div>
            <div>
              <h2
                className={`mb-2 text-xs uppercase flex leading-[20px] text-gray-400 ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Setting"
                ) : (
                  <HorizontaLDots />
                )}
              </h2>
              {renderMenuItems(settingItems, "setting")}
            </div>
          </div>
        </nav>
        {/* {isExpanded || isHovered || isMobileOpen ? <SidebarWidget /> : null} */}
      </div>
    </aside>
  );
};

export default AppSidebar;
