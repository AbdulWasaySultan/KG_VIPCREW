"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import React, { useState } from "react";
import AnnouncementViewModal from "@/components/Modals/AnnouncementViewModal";
import DeleteAlert from "@/components/Modals/DeleteAlert";

function page() {
  const demoAnnouncement = [
    {
      id: 1,
      announcement: "Announcement 1",
      createdAt: "2022-01-01",
      title: "Announcement 1",
      description: "Announcement 1",
      event: "Event 1",
    },
  ];
  const [announcements, setAnnouncements] = useState(demoAnnouncement);
  const [data, setData] = useState(null);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const handleDelete = () => {
    setOpenDelete(false);
    console.log(data);
    setAnnouncements(
      announcements.filter((announcement) => announcement.id !== data.id)
    );
  };
  return (
    <div>
      <div className="px-5 py-5 flex justify-between w-full">
        <h1 className="text-2xl font-bold">Announcement:</h1>
        <Button className="bg-blue-600">Add New</Button>
      </div>
      <div className="px-5 py-5 flex flex-row">
        {demoAnnouncement.map((announcement) => (
          <Card key={announcement.id} className="w-1/3">
            <CardHeader>
              <CardTitle>{announcement.title}</CardTitle>
              <CardDescription>{announcement.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p>{announcement.createdAt}</p>
              <p>{announcement.event}</p>
            </CardContent>
            <CardFooter className={"w-full flex justify-between"}>
              <Button
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() => {
                  setOpen(true);
                  setData(announcement);
                }}
              >
                View
              </Button>
              <Button
                className="bg-red-600 hover:bg-red-700"
                onClick={() => {
                  setOpenDelete(true);
                  setData(announcement);
                }}
              >
                Remove
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      <AnnouncementViewModal open={open} onOpenChange={setOpen} data={data} />
      <DeleteAlert
        open={openDelete}
        onOpenChange={setOpenDelete}
        subject="announcement"
        deleteFunc={handleDelete}
      />
    </div>
  );
}

export default page;
