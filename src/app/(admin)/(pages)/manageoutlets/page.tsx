"use client"

import { DeleteIcon, EditIcon, MenuIcon, PdfIcon, StoreIcon, XlsxIcon } from "@/assets";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import AnimatedButton from "@/components/ui/AnimatedButton";
import Badge from "@/components/ui/badge/Badge";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "@/components/ui/table";
import { ChevronsUpDown } from 'lucide-react';
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useRef } from "react";

interface Outlet {
  id: number;
  srno: number;
  outlet: {
    image: string;
    name: string;
    location: string;
  };
  manager: {
    name: string;
    phone: string;
    mail: string;
  };
  staff: {
    count: number;
    images: string[];
  };
  status: "Open" | "Closed" | "Maintenance";
  monthlyRevenue: string;
  date: string;
}

const outletData: Outlet[] = [
  {
    id: 20261,
    srno: 1,
    outlet: {
      image: "/tailadmin-nextjs/images/store/store-01.jpg",
      name: "SG Highway Outlet",
      location: "Ahmedabad",
    },
    manager: {
      name: "Ravi Patel",
      phone: "+91 98765 43210",
      mail: "xyz@mail.com",
    },
    staff: {
      count: 6,
      images: [
        "/tailadmin-nextjs/images/user/user-22.jpg",
        "/tailadmin-nextjs/images/user/user-23.jpg",
      ],
    },
    status: "Open",
    monthlyRevenue: "₹3.9L",
    date: "12/01/2026",
  },
  {
    id: 20262,
    srno: 2,
    outlet: {
      image: "/tailadmin-nextjs/images/store/store-02.jpg",
      name: "Maninagar Outlet",
      location: "Ahmedabad",
    },
    manager: {
      name: "Kunal Shah",
      phone: "+91 99887 66554",
      mail:"xyz@mail.com",
    },
    staff: {
      count: 4,
      images: ["/tailadmin-nextjs/images/user/user-24.jpg"],
    },
    status: "Closed",
    monthlyRevenue: "₹1.2L",
    date: "12/01/2026",
  },
];

export default function ManageOutlets() {
  const navigate = useRouter();
  const [searchParams] = useSearchParams();
  const action = searchParams?.get('action');
   const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div>
      <PageBreadcrumb pageTitle="Manage Outlets" />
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
                        className="dark:bg-dark-900 h-11 rounded-lg border border-gray-200 bg-transparent py-2.5 pl-12 pr-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-1 focus:ring-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                      />
                    </div>
                  </form>

                {/* Right Actions */}
                <div className="flex items-center gap-2">
                  <Link href={""}  className="border p-1 rounded-md border-brand-500 hover:scale-[1.03] micro-bounce text-brand-500 hover:shadow-lg">
                    <XlsxIcon />
                  </Link>
                  <Link  href={""}  className="border p-1 rounded-md border-red-600 text-red-600 hover:scale-[1.03] micro-bounce hover:shadow-lg">
                    <PdfIcon />
                  </Link>
                  {action !== 'view' && (
                <div className="col-span-2 flex justify-end">
                  <AnimatedButton onClick={() => navigate.push("/manageoutlets/form")} type="submit" variant="primary" size="md">
                    {action === 'edit' ? 'Update User' : 'Add New Outlet'}
                  </AnimatedButton>
                </div>
              )}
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
                        <div className="flex gap-1 cursor-pointer">Outlet Location<ChevronsUpDown className="size-3.5" /></div>
                      </TableCell>
                      <TableCell className="font-semibold px-5 py-3 text-start dark:text-white/80">
                        <div className="flex gap-1 cursor-pointer">Manager Name<ChevronsUpDown className="size-3.5" /></div>
                      </TableCell>
                      <TableCell className="font-semibold px-5 py-3 text-start dark:text-white/80">
                        <div className="flex gap-1 cursor-pointer">Staff <ChevronsUpDown className="size-3.5" /></div>
                      </TableCell>
                      <TableCell className="font-semibold px-5 py-3 text-start dark:text-white/80">
                        <div className="flex gap-1 cursor-pointer">Status <ChevronsUpDown className="size-3.5" /></div>
                      </TableCell>
                      <TableCell className="font-semibold px-5 py-3 text-start dark:text-white/80">
                        <div className="flex gap-1 cursor-pointer">Monthly Revenue <ChevronsUpDown className="size-3.5" /></div>
                      </TableCell>
                      <TableCell className="font-semibold px-5 py-3 text-start dark:text-white/80">
                        <div className="flex gap-1 cursor-pointer">Date <ChevronsUpDown className="size-3.5" /></div>
                      </TableCell>
                      <TableCell  className="font-semibold px-5 py-3 text-center dark:text-white/80">
                        <div className="flex gap-1 cursor-pointer justify-center">Action <ChevronsUpDown className="size-3.5" /></div>
                      </TableCell>
                    </TableRow>
                  </TableHeader>
                  {/* Table Body */}
                  <TableBody className="divide-y text-xs divide-gray-100 dark:divide-white/[0.05]">
                    {outletData.map((outlet) => (
                      <TableRow key={outlet.id}>
                        <TableCell className="px-4 py-3 font-medium text-gray-700 text-start dark:text-gray-300">
                          {outlet.srno}
                        </TableCell>
                        <TableCell className="px-4 py-3 font-medium text-gray-700 text-start dark:text-gray-300">
                          {outlet.id}
                        </TableCell>
                        
                        {/* Outlet Info */}
                        <TableCell className="px-5 py-4 text-start">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 overflow-hidden rounded-lg">
                              <Image
                                src={outlet.outlet.image}
                                alt={outlet.outlet.name}
                                width={40}
                                height={40}
                              />
                            </div>
                            <div>
                              <span className="block font-medium text-gray-800 dark:text-white/90">
                                {outlet.outlet.name}
                              </span>
                              <span className="block text-xs text-gray-500 dark:text-gray-400">
                                {outlet.outlet.location}
                              </span>
                            </div>
                          </div>
                        </TableCell>

                        {/* Manager */}
                        <TableCell className="px-4 py-3 text-start">
                          <div>
                            <span className="block font-medium text-gray-700 dark:text-gray-300">
                              {outlet.manager.name}
                            </span>
                            <span className="block text-xs text-gray-500">
                              {outlet.manager.mail}
                            </span>
                            <span className="block text-xs text-gray-500">
                              {outlet.manager.phone}
                            </span>
                          </div>
                        </TableCell>

                        {/* Staff */}
                        <TableCell className="px-4 py-3 text-start">
                          <div className="flex items-center gap-2">
                            <div className="flex -space-x-2">
                              {outlet.staff.images.map((img, i) => (
                                <div
                                  key={i}
                                  className="h-6 w-6 overflow-hidden rounded-full border-2 border-white dark:border-gray-900"
                                >
                                  <Image src={img} alt="" width={24} height={24} />
                                </div>
                              ))}
                            </div>
                            <span className="text-xs text-gray-500">
                              +{outlet.staff.count} staff
                            </span>
                          </div>
                        </TableCell>

                        {/* Status */}
                        <TableCell className="px-4 py-3 text-start">
                          <Badge
                            size="sm"
                            color={
                              outlet.status === "Open"
                                ? "success"
                                : outlet.status === "Closed"
                                ? "error"
                                : "warning"
                            }
                          >
                            {outlet.status}
                          </Badge>
                        </TableCell>

                        {/* Revenue */}
                        <TableCell className="px-4 py-3 font-medium text-gray-700 text-start dark:text-gray-300">
                          {outlet.monthlyRevenue}
                        </TableCell>
                        <TableCell className="px-4 py-3 font-medium text-gray-700 text-start dark:text-gray-300">
                          {outlet.date}
                        </TableCell>
                        {/* Actions */}
                        <TableCell className="px-4 py-3 text-center">
                          <div className="flex justify-center items-center gap-2">
                            <Link href={""} className="hover:shadow-lg border p-1 rounded-md border-brand-500 hover:scale-[1.03] micro-bounce text-brand-500"><StoreIcon className="size-4"/></Link>
                            <Link href={""} className="hover:shadow-lg border p-1 rounded-md border-yellow-500 hover:scale-[1.03] micro-bounce text-yellow-500"><MenuIcon className="size-4"/></Link>
                            <Link href={""} className="hover:shadow-lg border p-1 rounded-md border-black dark:border-white hover:scale-[1.03] micro-bounce"><EditIcon className="size-4 dark:text-white"/></Link>
                            <Link href={""} className="hover:shadow-lg border p-1 rounded-md border-red-600 text-red-600 hover:scale-[1.03] micro-bounce"><DeleteIcon className="size-4"/></Link>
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

