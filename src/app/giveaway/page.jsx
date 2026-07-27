import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Image from "next/image";
import React from "react";

function page() {
  const giveaways = [
    {
      id: 1,
      name: "Giveaway 1",
      description: "Description 1",
      image: "https://picsum.photos/200/300",
      createdAt: "2022-01-01",
    },
    {
      id: 2,
      name: "Giveaway 2",
      description: "Description 2",
      image: "https://picsum.photos/200/300",
      createdAt: "2022-01-02",
    },
    {
      id: 3,
      name: "Giveaway 3",
      description: "Description 3",
      image: "https://picsum.photos/200/300",
      createdAt: "2022-01-03",
    },
  ];
  return (
    <div className="p-5">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Giveaway(s)</h1>
        <button className="bg-pink-500 hover:bg-pink-600 text-white py-2 px-4 rounded transition-colors">
          Add Giveaway
        </button>
      </div>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        {/* <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Image
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Name
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Description
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Created At
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {giveaways.map((giveaway) => (
              <tr key={giveaway.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="shrink-0 h-10 w-10">
                    <Image
                      className="h-10 w-10 rounded-full object-cover"
                      src={giveaway.image}
                      alt={giveaway.name}
                      width={40}
                      height={40}
                    />
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {giveaway.name}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-500 max-w-xs truncate">
                    {giveaway.description}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(giveaway.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-indigo-600 hover:text-indigo-900 mr-4">
                    Edit
                  </button>
                  <button className="text-red-600 hover:text-red-900">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table> */}
        <Table className="bg-black border border-white rounded-2xl ">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              {["Image", "Name", "Description", "Created At", "Actions"].map(
                (header) => (
                  <TableHead key={header} className="border">
                    {header}
                  </TableHead>
                )
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {giveaways.map((giveaway) => (
              <TableRow className="hover:bg-transparent" key={giveaway.id}>
                <TableCell className={"border"}>
                  <div className="shrink-0 h-10 w-10">
                    <Image
                      className="h-10 w-10 rounded-full object-cover"
                      src={giveaway.image}
                      alt={giveaway.name}
                      width={40}
                      height={40}
                    />
                  </div>
                </TableCell>
                <TableCell className={"border"}>{giveaway.name}</TableCell>
                <TableCell className={"border"}>
                  {giveaway.description}
                </TableCell>
                <TableCell className={"border"}>{giveaway.createdAt}</TableCell>
                <TableCell>
                  <Button className="text-indigo-600 hover:text-indigo-900 mr-4">
                    View
                  </Button>
                  <Button className="text-indigo-600 hover:text-indigo-900 mr-4">
                    Edit
                  </Button>
                  <Button className="text-red-600 hover:text-red-900">
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export default page;
