"use client";

import { useContext, useEffect } from "react";
import { CustomFooter } from "../components/layout/CustomFooter";
import { AnnouncementBar } from "../components/layout/header/AnnouncementBar";
import Header from "../components/layout/header/Header";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="frontend-page">
      <AnnouncementBar />
      <Header />
      <main>{children}</main>
      <CustomFooter />
    </div>
  );
}
