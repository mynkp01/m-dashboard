"use client"

import { DeleteIcon, EditIcon, MenuIcon, PdfIcon, XlsxIcon } from "@/assets";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import Badge from "@/components/ui/badge/Badge";
import Button from "@/components/ui/button/Button";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "@/components/ui/table";
import { ChevronsUpDown } from 'lucide-react';
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

interface MenuCategory {
  id: number;
  srno: number;
  category: {
    image: string;
    name: string;
    description: string;
  };
  outlet: string;
  itemsCount: number;
  status: "Active" | "Inactive";
  order: number;
}


const menuCategoryData: MenuCategory[] = [
  {
    id: 1,
    srno: 1,
    category: {
      image: "/tailadmin-nextjs/images/food/category-1.jpg",
      name: "Kachori & Snacks",
      description: "Fresh fried snacks",
    },
    outlet: "SG Highway Outlet",
    itemsCount: 12,
    status: "Active",
    order: 1,
  },
  {
    id: 2,
    srno: 2,
    category: {
      image: "/tailadmin-nextjs/images/food/category-2.jpg",
      name: "Beverages",
      description: "Tea, Coffee & Cold Drinks",
    },
    outlet: "Maninagar Outlet",
    itemsCount: 8,
    status: "Inactive",
    order: 2,
  },
];


export default function MenuCategory() {

  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div>
      <PageBreadcrumb pageTitle="Menu Category" />
      <div className="min-h-screen ">
        <div className="mx-auto w-full text-center">
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
            <div className="max-w-full overflow-x-auto">
              {/* Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-4 dark:border-white/[0.05]">
                {/* Search */}
                  <form className="relative max-w-xs">
                    <div className="relative">
                      <span className="absolute -translate-y-1/2 left-4 top-1/2 pointer-events-none">
                        <svg
                          className="fill-gray-500 dark:fill-gray-400"
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M3.04175 9.37363C3.04175 5.87693 5.87711 3.04199 9.37508 3.04199C12.8731 3.04199 15.7084 5.87693 15.7084 9.37363C15.7084 12.8703 12.8731 15.7053 9.37508 15.7053C5.87711 15.7053 3.04175 12.8703 3.04175 9.37363ZM9.37508 1.54199C5.04902 1.54199 1.54175 5.04817 1.54175 9.37363C1.54175 13.6991 5.04902 17.2053 9.37508 17.2053C11.2674 17.2053 13.003 16.5344 14.357 15.4176L17.177 18.238C17.4699 18.5309 17.9448 18.5309 18.2377 18.238C18.5306 17.9451 18.5306 17.4703 18.2377 17.1774L15.418 14.3573C16.5365 13.0033 17.2084 11.2669 17.2084 9.37363C17.2084 5.04817 13.7011 1.54199 9.37508 1.54199Z"
                            fill=""
                          />
                        </svg>
                      </span>
                      <input
                        ref={inputRef}
                        type="text"
                        placeholder="Search Outlet..."
                        className="dark:bg-dark-900 h-11 rounded-lg border border-gray-200 bg-transparent py-2.5 pl-12 pr-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-800 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                      />
                    </div>
                  </form>

                {/* Right Actions */}
                <div className="flex items-center gap-2">
                  <Link href={""}  className="border p-2 rounded-md border-brand-500 hover:scale-[1.02] micro-bounce text-brand-500 hover:shadow-lg">
                    <XlsxIcon />
                  </Link>
                  <Link  href={""}  className="border p-2 rounded-md border-red-600 text-red-600 hover:scale-[1.02] micro-bounce hover:shadow-lg">
                    <PdfIcon />
                  </Link>
                  <Button size="sm" variant="primary"  className="relative flex items-center overflow-hidden font-medium rounded-lg transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-none focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-brand-500 to-brand-700 text-white hover:from-brand-700 hover:to-brand-700 shadow-lg hover:shadow-xl px-4 py-2 text-sm button-modern hover:scale-[1.01] micro-bounce">
                    Add New Outlet
                  </Button>
                </div>
              </div>
              <div className="min-w-[1102px]">
                <Table>
                  {/* Table Header */}
                  <TableHeader className="border-b text-xs uppercase border-gray-100 dark:border-white/[0.05]">
                    <TableRow>
                      <TableCell className="font-semibold px-4 py-3 text-start dark:text-white/80">
                        <div className="flex gap-1 cursor-pointer">Sr.No<ChevronsUpDown className="size-3.5" /></div> 
                      </TableCell>
                      <TableCell className="font-semibold px-5 py-3 text-start dark:text-white/80">
                        <div className="flex gap-1 cursor-pointer">ID <ChevronsUpDown className="size-3.5" /></div>
                      </TableCell>
                      <TableCell className="font-semibold px-5 py-3 text-start dark:text-white/80">
                        <div className="flex gap-1 cursor-pointer">Category<ChevronsUpDown className="size-3.5" /></div>
                      </TableCell>
                      <TableCell className="font-semibold px-5 py-3 text-start dark:text-white/80">
                        <div className="flex gap-1 cursor-pointer">Outlet <ChevronsUpDown className="size-3.5" /></div>
                      </TableCell>
                      <TableCell className="font-semibold px-5 py-3 text-start dark:text-white/80">
                        <div className="flex gap-1 cursor-pointer">Items <ChevronsUpDown className="size-3.5" /></div>
                      </TableCell>
                      <TableCell className="font-semibold px-5 py-3 text-start dark:text-white/80">
                        <div className="flex gap-1 cursor-pointer">Status <ChevronsUpDown className="size-3.5" /></div>
                      </TableCell>
                      <TableCell className="font-semibold px-5 py-3 text-start dark:text-white/80">
                        <div className="flex gap-1 cursor-pointer">Order <ChevronsUpDown className="size-3.5" /></div>
                      </TableCell>
                      <TableCell  className="font-semibold px-5 py-3 text-center dark:text-white/80">
                        <div className="flex gap-1 cursor-pointer justify-center">Action <ChevronsUpDown className="size-3.5" /></div>
                      </TableCell>
                    </TableRow>
                  </TableHeader>
                  {/* Table Body */}
                  <TableBody className="divide-y text-xs divide-gray-100 dark:divide-white/[0.05]">
                    {menuCategoryData.map((category) => (
                      <TableRow key={category.id}>
                        
                        {/* Sr No */}
                        <TableCell className="px-4 py-3 font-medium text-gray-700 dark:text-gray-300">
                          {category.srno}
                        </TableCell>
                        <TableCell className="px-4 py-3 font-medium text-gray-700 dark:text-gray-300">
                          {category.id}
                        </TableCell>

                        {/* Category */}
                        <TableCell className="px-5 py-4 text-start">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 overflow-hidden rounded-lg">
                              <Image
                                src={category.category.image}
                                alt={category.category.name}
                                width={40}
                                height={40}
                              />
                            </div>
                            <div>
                              <span className="block font-medium text-gray-800 dark:text-white/90">
                                {category.category.name}
                              </span>
                              <span className="block text-xs text-gray-500 dark:text-gray-400">
                                {category.category.description}
                              </span>
                            </div>
                          </div>
                        </TableCell>

                        {/* Outlet */}
                        <TableCell className="px-4 py-3 text-gray-700 dark:text-gray-300">
                          {category.outlet}
                        </TableCell>

                        {/* Items Count */}
                        <TableCell className="px-4 py-3 font-medium text-gray-700 dark:text-gray-300">
                          {category.itemsCount}
                        </TableCell>

                        {/* Status */}
                        <TableCell className="px-4 py-3">
                          <Badge
                            size="sm"
                            color={category.status === "Active" ? "success" : "error"}
                          >
                            {category.status}
                          </Badge>
                        </TableCell>

                        {/* Display Order */}
                        <TableCell className="px-4 py-3 font-medium text-gray-700 dark:text-gray-300">
                          {category.order}
                        </TableCell>

                        {/* Actions */}
                        <TableCell className="px-4 py-3 text-center">
                          <div className="flex justify-center items-center gap-2">
                            <Link href={""} className="hover:shadow-lg border p-1 rounded-md border-brand-500 text-brand-500">
                              <MenuIcon className="size-4" />
                            </Link>
                            <Link href={""} className="hover:shadow-lg border p-1 rounded-md border-black">
                              <EditIcon className="size-4" />
                            </Link>
                            <Link href={""} className="hover:shadow-lg border p-1 rounded-md border-red-600 text-red-600">
                              <DeleteIcon className="size-4" />
                            </Link>
                          </div>
                        </TableCell>

                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
